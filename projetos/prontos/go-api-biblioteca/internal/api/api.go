// Package api expõe o serviço da biblioteca como uma API HTTP com JSON.
//
// Só usa a biblioteca padrão: net/http (com o roteador do Go 1.22+, que
// entende método e variáveis no caminho), encoding/json e log/slog.
package api

import (
	"context"
	"log/slog"
	"net/http"
	"strconv"

	"biblioteca/internal/biblioteca"
)

// API guarda as dependências dos handlers.
type API struct {
	svc   *biblioteca.Servico
	log   *slog.Logger
	chave string // chave exigida nas escritas; vazia = sem proteção
}

// Novo monta o http.Handler completo: rotas + middlewares.
func Novo(svc *biblioteca.Servico, log *slog.Logger, chave string) http.Handler {
	a := &API{svc: svc, log: log, chave: chave}

	mux := http.NewServeMux()
	mux.HandleFunc("GET /{$}", a.inicio) // {$}: só "/" exatamente (sem virar um "pega-tudo")
	mux.HandleFunc("GET /saude", a.saude)

	mux.HandleFunc("GET /livros", a.listarLivros)
	mux.HandleFunc("POST /livros", a.cadastrarLivro)
	mux.HandleFunc("GET /livros/{id}", a.buscarLivro)
	mux.HandleFunc("PUT /livros/{id}", a.atualizarLivro)
	mux.HandleFunc("DELETE /livros/{id}", a.removerLivro)

	mux.HandleFunc("POST /leitores", a.cadastrarLeitor)
	mux.HandleFunc("GET /leitores/{id}", a.situacaoLeitor)
	mux.HandleFunc("GET /leitores/{id}/emprestimos", a.emprestimosDoLeitor)

	mux.HandleFunc("GET /emprestimos", a.listarEmprestimos)
	mux.HandleFunc("POST /emprestimos", a.emprestar)
	mux.HandleFunc("GET /emprestimos/{id}", a.buscarEmprestimo)
	mux.HandleFunc("POST /emprestimos/{id}/devolucao", a.devolver)
	mux.HandleFunc("POST /emprestimos/{id}/renovacao", a.renovar)

	return idDaRequisicao(a.registrar(a.recuperar(a.exigirChave(a.errosDeRotaEmJSON(mux)))))
}

// errosDeRotaEmJSON: quando nenhuma rota casa, o ServeMux responde 404 ou
// 405 em TEXTO puro. Aqui perguntamos antes ao mux (mux.Handler) e, nesses
// dois casos, respondemos no formato de erro da API.
//
// ⚠️ Por que não registrar um "/" que pega tudo? Porque aí "PATCH /livros"
// casaria com o "/" e viraria 404, em vez do 405 correto.
func (a *API) errosDeRotaEmJSON(mux *http.ServeMux) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h, padrao := mux.Handler(r)
		if padrao != "" { // achou uma rota: segue normal
			mux.ServeHTTP(w, r)
			return
		}
		c := &capturador{cabecalho: http.Header{}}
		h.ServeHTTP(c, r) // descobre o que o mux faria, sem escrever nada ainda
		switch c.status {
		case http.StatusMethodNotAllowed:
			permitidos := c.cabecalho.Get("Allow")
			w.Header().Set("Allow", permitidos)
			a.responderErro(w, r, novoErroHTTP(http.StatusMethodNotAllowed, "metodo_nao_permitido",
				"o método "+r.Method+" não é aceito em "+r.URL.Path+" (use "+permitidos+")"))
		case http.StatusNotFound:
			a.responderErro(w, r, novoErroHTTP(http.StatusNotFound, "rota_inexistente",
				"rota não encontrada: "+r.Method+" "+r.URL.Path))
		default: // ex.: redirecionamento de um caminho "sujo" como //livros
			mux.ServeHTTP(w, r)
		}
	})
}

// capturador é um http.ResponseWriter que só guarda o status e os cabeçalhos.
type capturador struct {
	cabecalho http.Header
	status    int
}

func (c *capturador) Header() http.Header         { return c.cabecalho }
func (c *capturador) Write(b []byte) (int, error) { return len(b), nil }
func (c *capturador) WriteHeader(status int)      { c.status = status }

// inicio lista os pontos de entrada da API (útil ao abrir no navegador).
func (a *API) inicio(w http.ResponseWriter, r *http.Request) {
	responderJSON(w, http.StatusOK, map[string]any{
		"api": "biblioteca",
		"links": map[string]string{
			"livros":      "/livros",
			"emprestimos": "/emprestimos",
			"atrasados":   "/emprestimos?situacao=atrasado",
			"saude":       "/saude",
		},
	})
}

func (a *API) saude(w http.ResponseWriter, r *http.Request) {
	responderJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

// ---------- Livros ----------

func (a *API) listarLivros(w http.ResponseWriter, r *http.Request) {
	c := consulta{r: r}
	filtro := biblioteca.FiltroLivros{
		Busca:         r.URL.Query().Get("q"),
		SoDisponiveis: c.booleano("disponiveis"),
		Pagina:        c.inteiro("pagina"),
		PorPagina:     c.inteiro("por_pagina"),
	}
	if err := c.erro(); err != nil {
		a.responderErro(w, r, err)
		return
	}
	pagina, err := a.svc.ListarLivros(r.Context(), filtro)
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	responderJSON(w, http.StatusOK, converterPagina(pagina, paraLivroJSON))
}

func (a *API) cadastrarLivro(w http.ResponseWriter, r *http.Request) {
	var entrada entradaLivro
	if err := lerJSON(w, r, &entrada); err != nil {
		a.responderErro(w, r, err)
		return
	}
	livro, err := a.svc.CadastrarLivro(r.Context(), entrada.dados())
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	w.Header().Set("Location", "/livros/"+strconv.Itoa(livro.ID))
	responderJSON(w, http.StatusCreated, paraLivroJSON(livro))
}

func (a *API) buscarLivro(w http.ResponseWriter, r *http.Request) {
	id, err := inteiroDoCaminho(r, "id")
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	livro, err := a.svc.BuscarLivro(r.Context(), id)
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	responderJSON(w, http.StatusOK, paraLivroJSON(livro))
}

func (a *API) atualizarLivro(w http.ResponseWriter, r *http.Request) {
	id, err := inteiroDoCaminho(r, "id")
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	var entrada entradaLivro
	if err := lerJSON(w, r, &entrada); err != nil {
		a.responderErro(w, r, err)
		return
	}
	livro, err := a.svc.AtualizarLivro(r.Context(), id, entrada.dados())
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	responderJSON(w, http.StatusOK, paraLivroJSON(livro))
}

func (a *API) removerLivro(w http.ResponseWriter, r *http.Request) {
	id, err := inteiroDoCaminho(r, "id")
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	if err := a.svc.RemoverLivro(r.Context(), id); err != nil {
		a.responderErro(w, r, err)
		return
	}
	w.WriteHeader(http.StatusNoContent)
}

// ---------- Leitores ----------

func (a *API) cadastrarLeitor(w http.ResponseWriter, r *http.Request) {
	var entrada entradaLeitor
	if err := lerJSON(w, r, &entrada); err != nil {
		a.responderErro(w, r, err)
		return
	}
	leitor, err := a.svc.CadastrarLeitor(r.Context(), biblioteca.DadosLeitor{Nome: entrada.Nome, Email: entrada.Email})
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	w.Header().Set("Location", "/leitores/"+strconv.Itoa(leitor.ID))
	responderJSON(w, http.StatusCreated, paraLeitorJSON(leitor))
}

func (a *API) situacaoLeitor(w http.ResponseWriter, r *http.Request) {
	id, err := inteiroDoCaminho(r, "id")
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	sit, err := a.svc.Situacao(r.Context(), id)
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	responderJSON(w, http.StatusOK, situacaoLeitorJSON{
		leitorJSON:             paraLeitorJSON(sit.Leitor),
		EmprestimosAtivos:      a.paraListaEmprestimosJSON(sit.Ativos),
		Atrasados:              sit.Atrasados,
		PodeEmprestar:          sit.PodeEmprestar,
		Motivo:                 sit.Motivo,
		MultasCobradasCentavos: sit.MultasCobradasCentavos,
		MultaPendenteCentavos:  sit.MultaPendenteCentavos,
	})
}

func (a *API) emprestimosDoLeitor(w http.ResponseWriter, r *http.Request) {
	id, err := inteiroDoCaminho(r, "id")
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	a.responderEmprestimos(w, r, id)
}

// ---------- Empréstimos ----------

func (a *API) listarEmprestimos(w http.ResponseWriter, r *http.Request) {
	c := consulta{r: r}
	leitorID := c.inteiro("leitor_id")
	if err := c.erro(); err != nil {
		a.responderErro(w, r, err)
		return
	}
	a.responderEmprestimos(w, r, leitorID)
}

func (a *API) responderEmprestimos(w http.ResponseWriter, r *http.Request, leitorID int) {
	lista, err := a.svc.ListarEmprestimos(r.Context(), biblioteca.FiltroEmprestimos{
		LeitorID: leitorID,
		Situacao: biblioteca.Situacao(r.URL.Query().Get("situacao")),
	})
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	responderJSON(w, http.StatusOK, a.paraListaEmprestimosJSON(lista))
}

func (a *API) emprestar(w http.ResponseWriter, r *http.Request) {
	var entrada entradaEmprestimo
	if err := lerJSON(w, r, &entrada); err != nil {
		a.responderErro(w, r, err)
		return
	}
	c := consulta{r: r}
	if entrada.LivroID <= 0 {
		c.anotar("livro_id", "obrigatório")
	}
	if entrada.LeitorID <= 0 {
		c.anotar("leitor_id", "obrigatório")
	}
	if err := c.erro(); err != nil {
		a.responderErro(w, r, err)
		return
	}
	e, err := a.svc.Emprestar(r.Context(), entrada.LivroID, entrada.LeitorID)
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	w.Header().Set("Location", "/emprestimos/"+strconv.Itoa(e.ID))
	responderJSON(w, http.StatusCreated, a.paraEmprestimoJSON(e))
}

func (a *API) buscarEmprestimo(w http.ResponseWriter, r *http.Request) {
	a.comEmprestimo(w, r, a.svc.BuscarEmprestimo)
}

func (a *API) devolver(w http.ResponseWriter, r *http.Request) {
	a.comEmprestimo(w, r, a.svc.Devolver)
}

func (a *API) renovar(w http.ResponseWriter, r *http.Request) {
	a.comEmprestimo(w, r, a.svc.Renovar)
}

// comEmprestimo evita repetir o mesmo código nos três handlers acima:
// lê o {id}, chama a operação (uma função como valor!) e responde.
func (a *API) comEmprestimo(w http.ResponseWriter, r *http.Request,
	operacao func(ctx context.Context, id int) (biblioteca.Emprestimo, error)) {
	id, err := inteiroDoCaminho(r, "id")
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	e, err := operacao(r.Context(), id)
	if err != nil {
		a.responderErro(w, r, err)
		return
	}
	responderJSON(w, http.StatusOK, a.paraEmprestimoJSON(e))
}
