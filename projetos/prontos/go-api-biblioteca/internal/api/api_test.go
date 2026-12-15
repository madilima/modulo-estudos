package api

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync"
	"testing"
	"time"

	"biblioteca/internal/biblioteca"
	"biblioteca/internal/memoria"
)

var fuso = time.FixedZone("BRT", -3*60*60)

// ---------- Infraestrutura dos testes ----------

type relogio struct {
	mu sync.Mutex
	t  time.Time
}

func (r *relogio) agora() time.Time { r.mu.Lock(); defer r.mu.Unlock(); return r.t }

func (r *relogio) avancarDias(n int) { r.mu.Lock(); defer r.mu.Unlock(); r.t = r.t.AddDate(0, 0, n) }

type ambiente struct {
	t       *testing.T
	handler http.Handler
	relogio *relogio
	logs    *bytes.Buffer
	chave   string // enviada em todas as requisições
}

func novoAmbiente(t *testing.T, chaveDoServidor string, repo biblioteca.Repositorio) *ambiente {
	t.Helper()
	if repo == nil {
		repo = memoria.Novo()
	}
	r := &relogio{t: time.Date(2026, 10, 1, 10, 0, 0, 0, fuso)}
	cfg := biblioteca.ConfigPadrao()
	cfg.Fuso = fuso
	svc := biblioteca.NovoServico(repo, r.agora, cfg)
	logs := &bytes.Buffer{}
	logger := slog.New(slog.NewTextHandler(logs, nil))
	return &ambiente{t: t, handler: Novo(svc, logger, chaveDoServidor), relogio: r, logs: logs, chave: chaveDoServidor}
}

// fazer executa uma requisição direto no handler (sem rede) com httptest.
// corpo pode ser uma string (enviada como está) ou qualquer valor (vira JSON).
func (a *ambiente) fazer(metodo, caminho string, corpo any) *httptest.ResponseRecorder {
	a.t.Helper()
	var leitor *bytes.Reader
	switch c := corpo.(type) {
	case nil:
		leitor = bytes.NewReader(nil)
	case string:
		leitor = bytes.NewReader([]byte(c))
	default:
		b, err := json.Marshal(c)
		if err != nil {
			a.t.Fatal(err)
		}
		leitor = bytes.NewReader(b)
	}
	req := httptest.NewRequest(metodo, caminho, leitor)
	if corpo != nil {
		req.Header.Set("Content-Type", "application/json")
	}
	if a.chave != "" {
		req.Header.Set("X-API-Key", a.chave)
	}
	rec := httptest.NewRecorder()
	a.handler.ServeHTTP(rec, req)
	return rec
}

// decodificar lê o JSON da resposta e confere o status.
func decodificar[T any](t *testing.T, rec *httptest.ResponseRecorder, status int) T {
	t.Helper()
	if rec.Code != status {
		t.Fatalf("status = %d, queria %d; corpo: %s", rec.Code, status, rec.Body.String())
	}
	var v T
	if err := json.Unmarshal(rec.Body.Bytes(), &v); err != nil {
		t.Fatalf("JSON inválido: %v\n%s", err, rec.Body.String())
	}
	return v
}

type respostaErro struct {
	Erro erroJSON `json:"erro"`
}

func esperarErro(t *testing.T, rec *httptest.ResponseRecorder, status int, codigo string) erroJSON {
	t.Helper()
	e := decodificar[respostaErro](t, rec, status).Erro
	if e.Codigo != codigo {
		t.Fatalf("codigo = %q, queria %q (%s)", e.Codigo, codigo, e.Mensagem)
	}
	return e
}

var domCasmurro = entradaLivro{ISBN: "978-85-7232-227-0", Titulo: "Dom Casmurro", Autor: "Machado de Assis", Ano: 1899, Exemplares: 1}

func (a *ambiente) criarLivro(e entradaLivro) livroJSON {
	a.t.Helper()
	return decodificar[livroJSON](a.t, a.fazer("POST", "/livros", e), http.StatusCreated)
}

func (a *ambiente) criarLeitor(nome string) leitorJSON {
	a.t.Helper()
	return decodificar[leitorJSON](a.t, a.fazer("POST", "/leitores", entradaLeitor{nome, strings.ToLower(nome) + "@exemplo.com"}), http.StatusCreated)
}

// ---------- Testes ----------

func TestSaude(t *testing.T) {
	a := novoAmbiente(t, "", nil)
	if got := decodificar[map[string]string](t, a.fazer("GET", "/saude", nil), 200); got["status"] != "ok" {
		t.Errorf("saúde = %v", got)
	}
}

func TestInicio(t *testing.T) {
	a := novoAmbiente(t, "", nil)
	inicio := decodificar[map[string]any](t, a.fazer("GET", "/", nil), 200)
	if inicio["api"] != "biblioteca" {
		t.Errorf("início = %v", inicio)
	}
	// O "{$}" casa SÓ com "/": o resto continua dando 404 e 405 certinhos.
	esperarErro(t, a.fazer("GET", "/qualquer", nil), http.StatusNotFound, "rota_inexistente")
	esperarErro(t, a.fazer("DELETE", "/", nil), http.StatusMethodNotAllowed, "metodo_nao_permitido")
}

func TestFluxoCompleto(t *testing.T) {
	a := novoAmbiente(t, "", nil)

	rec := a.fazer("POST", "/livros", domCasmurro)
	livro := decodificar[livroJSON](t, rec, http.StatusCreated)
	if rec.Header().Get("Location") != "/livros/1" || livro.ISBN != "9788572322270" || livro.Disponiveis != 1 {
		t.Fatalf("livro = %+v, Location = %q", livro, rec.Header().Get("Location"))
	}
	ana := a.criarLeitor("Ana")

	emp := decodificar[emprestimoJSON](t, a.fazer("POST", "/emprestimos", entradaEmprestimo{livro.ID, ana.ID}), http.StatusCreated)
	if emp.DevolverAte != "2026-10-15" || emp.Situacao != "no_prazo" {
		t.Errorf("empréstimo = %+v", emp)
	}
	if l := decodificar[livroJSON](t, a.fazer("GET", "/livros/1", nil), 200); l.Disponiveis != 0 {
		t.Errorf("disponíveis = %d, queria 0", l.Disponiveis)
	}

	sit := decodificar[situacaoLeitorJSON](t, a.fazer("GET", "/leitores/1", nil), 200)
	if !sit.PodeEmprestar || len(sit.EmprestimosAtivos) != 1 || sit.Nome != "Ana" {
		t.Errorf("situação = %+v", sit)
	}

	emp = decodificar[emprestimoJSON](t, a.fazer("POST", "/emprestimos/1/renovacao", nil), 200)
	if emp.DevolverAte != "2026-10-22" || emp.Renovacoes != 1 {
		t.Errorf("renovado = %+v", emp)
	}

	esperarErro(t, a.fazer("DELETE", "/livros/1", nil), http.StatusConflict, "livro_com_emprestimos")

	emp = decodificar[emprestimoJSON](t, a.fazer("POST", "/emprestimos/1/devolucao", nil), 200)
	if emp.Situacao != "devolvido" || emp.DevolvidoEm.IsZero() || emp.MultaCentavos != 0 {
		t.Errorf("devolvido = %+v", emp)
	}
	esperarErro(t, a.fazer("POST", "/emprestimos/1/devolucao", nil), http.StatusConflict, "emprestimo_encerrado")

	if rec := a.fazer("DELETE", "/livros/1", nil); rec.Code != http.StatusNoContent || rec.Body.Len() != 0 {
		t.Errorf("DELETE: status %d, corpo %q", rec.Code, rec.Body.String())
	}
	esperarErro(t, a.fazer("GET", "/livros/1", nil), http.StatusNotFound, "nao_encontrado")
}

func TestAtrasoBloqueiaEGeraMulta(t *testing.T) {
	a := novoAmbiente(t, "", nil)
	l1 := a.criarLivro(domCasmurro)
	l2 := a.criarLivro(entradaLivro{ISBN: "9788535900125", Titulo: "O Cortiço", Autor: "Aluísio Azevedo", Ano: 1890, Exemplares: 1})
	ana := a.criarLeitor("Ana")
	decodificar[emprestimoJSON](t, a.fazer("POST", "/emprestimos", entradaEmprestimo{l1.ID, ana.ID}), http.StatusCreated)

	a.relogio.avancarDias(20) // prazo era dia 15; hoje é dia 21: 6 dias de atraso

	atrasados := decodificar[[]emprestimoJSON](t, a.fazer("GET", "/emprestimos?situacao=atrasado", nil), 200)
	if len(atrasados) != 1 || atrasados[0].DiasAtraso != 6 {
		t.Fatalf("atrasados = %+v", atrasados)
	}
	sit := decodificar[situacaoLeitorJSON](t, a.fazer("GET", "/leitores/1", nil), 200)
	if sit.PodeEmprestar || sit.MultaPendenteCentavos != 1_200 || sit.Motivo == "" {
		t.Errorf("situação = %+v", sit)
	}

	esperarErro(t, a.fazer("POST", "/emprestimos", entradaEmprestimo{l2.ID, ana.ID}), http.StatusConflict, "leitor_com_atraso")
	esperarErro(t, a.fazer("POST", "/emprestimos/1/renovacao", nil), http.StatusConflict, "renovacao_atrasado")

	emp := decodificar[emprestimoJSON](t, a.fazer("POST", "/emprestimos/1/devolucao", nil), 200)
	if emp.MultaCentavos != 1_200 || emp.DiasAtraso != 6 {
		t.Errorf("devolução = %+v", emp)
	}
	vazio := decodificar[[]emprestimoJSON](t, a.fazer("GET", "/leitores/1/emprestimos?situacao=ativo", nil), 200)
	if vazio == nil || len(vazio) != 0 {
		t.Errorf("lista vazia deveria ser [] e não null: %v", vazio)
	}
}

func TestValidacaoDevolve422ComOsCampos(t *testing.T) {
	a := novoAmbiente(t, "", nil)
	e := esperarErro(t, a.fazer("POST", "/livros", entradaLivro{ISBN: "123", Ano: 3000}), http.StatusUnprocessableEntity, "dados_invalidos")
	for _, campo := range []string{"isbn", "titulo", "autor", "ano", "exemplares"} {
		if e.Campos[campo] == "" {
			t.Errorf("faltou o campo %q: %v", campo, e.Campos)
		}
	}

	e = esperarErro(t, a.fazer("POST", "/emprestimos", `{}`), http.StatusUnprocessableEntity, "dados_invalidos")
	if e.Campos["livro_id"] == "" || e.Campos["leitor_id"] == "" {
		t.Errorf("campos = %v", e.Campos)
	}

	e = esperarErro(t, a.fazer("GET", "/livros?pagina=abc&disponiveis=talvez", nil), http.StatusUnprocessableEntity, "dados_invalidos")
	if e.Campos["pagina"] == "" || e.Campos["disponiveis"] == "" {
		t.Errorf("campos = %v", e.Campos)
	}
	esperarErro(t, a.fazer("GET", "/emprestimos?situacao=perdido", nil), http.StatusUnprocessableEntity, "dados_invalidos")
}

func TestCorposInvalidos(t *testing.T) {
	casos := []struct {
		nome, corpo, contentType string
		status                   int
		trecho                   string
	}{
		{"vazio", "", "application/json", 400, "vazio"},
		{"malformado", `{"titulo": "x",}`, "application/json", 400, "malformado"},
		{"incompleto", `{"titulo": "x"`, "application/json", 400, "incompleto"},
		{"campo desconhecido", `{"titlo": "x"}`, "application/json", 400, "titlo"},
		{"tipo errado", `{"ano": "1899"}`, "application/json", 400, `"ano" deve ser do tipo int`},
		{"dois objetos", `{"titulo":"a"} {"titulo":"b"}`, "application/json", 400, "único objeto"},
		{"não é JSON", `titulo=x`, "application/x-www-form-urlencoded", 415, "application/json"},
		{"grande demais", `{"titulo":"` + strings.Repeat("a", 70_000) + `"}`, "application/json", 413, "64 KB"},
	}
	a := novoAmbiente(t, "", nil)
	for _, tc := range casos {
		t.Run(tc.nome, func(t *testing.T) {
			req := httptest.NewRequest("POST", "/livros", strings.NewReader(tc.corpo))
			req.Header.Set("Content-Type", tc.contentType)
			rec := httptest.NewRecorder()
			a.handler.ServeHTTP(rec, req)
			e := decodificar[respostaErro](t, rec, tc.status).Erro
			if !strings.Contains(e.Mensagem, tc.trecho) {
				t.Errorf("mensagem = %q, queria conter %q", e.Mensagem, tc.trecho)
			}
		})
	}
}

func TestRotasEIDs(t *testing.T) {
	a := novoAmbiente(t, "", nil)
	esperarErro(t, a.fazer("GET", "/livros/abc", nil), http.StatusBadRequest, "id_invalido")
	esperarErro(t, a.fazer("GET", "/livros/0", nil), http.StatusBadRequest, "id_invalido")
	esperarErro(t, a.fazer("GET", "/emprestimos/7", nil), http.StatusNotFound, "nao_encontrado")
	esperarErro(t, a.fazer("GET", "/nada/aqui", nil), http.StatusNotFound, "rota_inexistente")

	// Método errado numa rota que existe: 405, com o cabeçalho Allow e em JSON.
	rec := a.fazer("PATCH", "/livros", nil)
	if allow := rec.Header().Get("Allow"); allow != "GET, HEAD, POST" {
		t.Errorf("Allow = %q", allow)
	}
	e := esperarErro(t, rec, http.StatusMethodNotAllowed, "metodo_nao_permitido")
	if !strings.Contains(e.Mensagem, "GET, HEAD, POST") {
		t.Errorf("mensagem = %q", e.Mensagem)
	}
	esperarErro(t, a.fazer("DELETE", "/emprestimos/1/devolucao", nil), http.StatusMethodNotAllowed, "metodo_nao_permitido")

	// Caminho "sujo": o roteador redireciona para o caminho limpo com 307
	// (Temporary Redirect, que mantém o método; um 301 viraria GET no navegador).
	if rec := a.fazer("GET", "/livros//1", nil); rec.Code != http.StatusTemporaryRedirect || rec.Header().Get("Location") != "/livros/1" {
		t.Errorf("GET /livros//1: status %d, Location %q", rec.Code, rec.Header().Get("Location"))
	}
}

func TestBuscaEPaginacao(t *testing.T) {
	a := novoAmbiente(t, "", nil)
	a.criarLivro(domCasmurro)
	a.criarLivro(entradaLivro{ISBN: "9788508014835", Titulo: "Memórias Póstumas de Brás Cubas", Autor: "Machado de Assis", Ano: 1881, Exemplares: 1})
	a.criarLivro(entradaLivro{ISBN: "9788535900125", Titulo: "O Cortiço", Autor: "Aluísio Azevedo", Ano: 1890, Exemplares: 1})
	a.fazer("POST", "/emprestimos", entradaEmprestimo{1, a.criarLeitor("Ana").ID})

	p := decodificar[paginaJSON[livroJSON]](t, a.fazer("GET", "/livros?q=machado&disponiveis=true", nil), 200)
	if p.Total != 1 || p.Itens[0].ID != 2 {
		t.Errorf("busca = %+v", p)
	}
	p = decodificar[paginaJSON[livroJSON]](t, a.fazer("GET", "/livros?pagina=2&por_pagina=2", nil), 200)
	if p.Total != 3 || len(p.Itens) != 1 || p.Pagina != 2 || p.PorPagina != 2 {
		t.Errorf("página 2 = %+v", p)
	}
	p = decodificar[paginaJSON[livroJSON]](t, a.fazer("GET", "/livros?q=inexistente", nil), 200)
	if p.Itens == nil || p.Total != 0 {
		t.Errorf("sem resultados deveria ser itens: [] = %+v", p)
	}
}

func TestChaveDeAPI(t *testing.T) {
	a := novoAmbiente(t, "segredo", nil)

	a.chave = "" // cliente sem chave
	esperarErro(t, a.fazer("POST", "/livros", domCasmurro), http.StatusUnauthorized, "nao_autorizado")
	if rec := a.fazer("GET", "/livros", nil); rec.Code != 200 {
		t.Errorf("leitura sem chave: status %d, queria 200", rec.Code)
	}
	a.chave = "errada"
	esperarErro(t, a.fazer("POST", "/livros", domCasmurro), http.StatusUnauthorized, "nao_autorizado")
	a.chave = "segredo"
	a.criarLivro(domCasmurro)
}

func TestIDDaRequisicao(t *testing.T) {
	a := novoAmbiente(t, "", nil)

	rec := a.fazer("GET", "/livros/99", nil)
	id := rec.Header().Get("X-Request-ID")
	if len(id) != 16 {
		t.Fatalf("X-Request-ID = %q", id)
	}
	if e := esperarErro(t, rec, 404, "nao_encontrado"); e.IDRequisicao != id {
		t.Errorf("id no corpo = %q, no cabeçalho = %q", e.IDRequisicao, id)
	}
	if !strings.Contains(a.logs.String(), "id="+id) || !strings.Contains(a.logs.String(), `rota="GET /livros/{id}"`) {
		t.Errorf("log sem o id ou a rota:\n%s", a.logs.String())
	}

	req := httptest.NewRequest("GET", "/saude", nil)
	req.Header.Set("X-Request-ID", "vindo-do-proxy-123")
	rec = httptest.NewRecorder()
	a.handler.ServeHTTP(rec, req)
	if rec.Header().Get("X-Request-ID") != "vindo-do-proxy-123" {
		t.Errorf("o id que veio do cliente deveria ser reaproveitado")
	}
}

func TestPanicViraErro500(t *testing.T) {
	logs := &bytes.Buffer{}
	a := &API{log: slog.New(slog.NewTextHandler(logs, nil))}
	quebrado := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		var m map[string]int
		m["x"] = 1 // panic: escrever em map nil
	})
	h := idDaRequisicao(a.registrar(a.recuperar(quebrado)))

	rec := httptest.NewRecorder()
	h.ServeHTTP(rec, httptest.NewRequest("GET", "/qualquer", nil))

	esperarErro(t, rec, http.StatusInternalServerError, "erro_interno")
	if !strings.Contains(logs.String(), "assignment to entry in nil map") || !strings.Contains(logs.String(), "status=500") {
		t.Errorf("o panic e o status 500 deveriam estar no log:\n%s", logs.String())
	}
}

// repoQuebrado "herda" tudo do repositório em memória (embedding) e só
// troca o ListarLivros. É um jeito barato de criar um dublê de teste.
type repoQuebrado struct {
	*memoria.Repositorio
}

func (repoQuebrado) ListarLivros(context.Context) ([]biblioteca.Livro, error) {
	return nil, errors.New("conexão com o banco recusada (senha=hunter2)")
}

func TestErroInternoNaoVazaDetalhes(t *testing.T) {
	a := novoAmbiente(t, "", repoQuebrado{memoria.Novo()})
	e := esperarErro(t, a.fazer("GET", "/livros", nil), http.StatusInternalServerError, "erro_interno")
	if strings.Contains(e.Mensagem, "hunter2") {
		t.Errorf("a resposta vazou o erro interno: %q", e.Mensagem)
	}
	if !strings.Contains(a.logs.String(), "conexão com o banco recusada") {
		t.Errorf("o detalhe deveria estar no log:\n%s", a.logs.String())
	}
}
