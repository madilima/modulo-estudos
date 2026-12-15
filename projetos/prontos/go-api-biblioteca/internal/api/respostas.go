package api

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log/slog"
	"mime"
	"net/http"
	"strconv"

	"biblioteca/internal/biblioteca"
)

// erroJSON é o formato de TODOS os erros da API:
//
//	{"erro": {"codigo": "livro_indisponivel", "mensagem": "...", "id_requisicao": "..."}}
type erroJSON struct {
	Codigo       string            `json:"codigo"`
	Mensagem     string            `json:"mensagem"`
	Campos       map[string]string `json:"campos,omitempty"`
	IDRequisicao string            `json:"id_requisicao,omitempty"`
}

// erroHTTP é um erro que já sabe qual status HTTP gerar.
type erroHTTP struct {
	status int
	corpo  erroJSON
}

func (e *erroHTTP) Error() string { return e.corpo.Mensagem }

func novoErroHTTP(status int, codigo, mensagem string) *erroHTTP {
	return &erroHTTP{status: status, corpo: erroJSON{Codigo: codigo, Mensagem: mensagem}}
}

func responderJSON(w http.ResponseWriter, status int, corpo any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	if corpo != nil {
		json.NewEncoder(w).Encode(corpo) // erro aqui = cliente desconectou; não há o que fazer
	}
}

// responderErro traduz qualquer erro na resposta HTTP certa.
// É o ÚNICO lugar que conhece a relação "erro do domínio -> status HTTP".
func (a *API) responderErro(w http.ResponseWriter, r *http.Request, err error) {
	var (
		eh    *erroHTTP
		ev    *biblioteca.ErroValidacao
		regra *biblioteca.ErroRegra
	)
	switch {
	case errors.As(err, &eh):
		// já vem pronto
	case errors.As(err, &ev):
		eh = &erroHTTP{http.StatusUnprocessableEntity, erroJSON{Codigo: "dados_invalidos", Mensagem: "há campos inválidos", Campos: ev.Campos}}
	case errors.Is(err, biblioteca.ErrNaoEncontrado):
		eh = novoErroHTTP(http.StatusNotFound, "nao_encontrado", err.Error())
	case errors.As(err, &regra):
		eh = novoErroHTTP(http.StatusConflict, regra.Codigo, regra.Mensagem)
	case errors.Is(err, context.Canceled):
		return // o cliente desistiu: ninguém vai ler a resposta
	default:
		// Erro inesperado: registra o detalhe no log, mas NÃO mostra ao cliente.
		a.log.ErrorContext(r.Context(), "erro interno", "erro", err, "id", idRequisicao(r.Context()))
		eh = novoErroHTTP(http.StatusInternalServerError, "erro_interno", "erro interno; informe o id_requisicao ao suporte")
	}
	corpo := eh.corpo
	corpo.IDRequisicao = idRequisicao(r.Context())
	responderJSON(w, eh.status, map[string]erroJSON{"erro": corpo})
}

// lerJSON lê o corpo da requisição com as proteções que uma API pública precisa.
func lerJSON(w http.ResponseWriter, r *http.Request, destino any) error {
	if ct := r.Header.Get("Content-Type"); ct != "" {
		tipo, _, _ := mime.ParseMediaType(ct)
		if tipo != "application/json" {
			return novoErroHTTP(http.StatusUnsupportedMediaType, "tipo_nao_suportado",
				"envie o corpo como application/json")
		}
	}
	r.Body = http.MaxBytesReader(w, r.Body, 64<<10) // 64 KB é muito para um livro
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields() // pega erros de digitação: "titlo" em vez de "titulo"

	if err := dec.Decode(destino); err != nil {
		var (
			sintaxe *json.SyntaxError
			tipo    *json.UnmarshalTypeError
			grande  *http.MaxBytesError
		)
		switch {
		case errors.Is(err, io.EOF):
			return novoErroHTTP(http.StatusBadRequest, "json_invalido", "o corpo está vazio")
		case errors.As(err, &sintaxe):
			return novoErroHTTP(http.StatusBadRequest, "json_invalido", fmt.Sprintf("JSON malformado (posição %d)", sintaxe.Offset))
		case errors.Is(err, io.ErrUnexpectedEOF):
			return novoErroHTTP(http.StatusBadRequest, "json_invalido", "JSON incompleto")
		case errors.As(err, &tipo):
			return novoErroHTTP(http.StatusBadRequest, "json_invalido", fmt.Sprintf("o campo %q deve ser do tipo %s", tipo.Field, tipo.Type))
		case errors.As(err, &grande):
			return novoErroHTTP(http.StatusRequestEntityTooLarge, "corpo_grande_demais", "o corpo passou de 64 KB")
		default: // campo desconhecido e outros
			return novoErroHTTP(http.StatusBadRequest, "json_invalido", err.Error())
		}
	}
	if dec.More() {
		return novoErroHTTP(http.StatusBadRequest, "json_invalido", "envie um único objeto JSON")
	}
	return nil
}

// inteiroDoCaminho lê {nome} da URL (Go 1.22+) como inteiro positivo.
func inteiroDoCaminho(r *http.Request, nome string) (int, error) {
	n, err := strconv.Atoi(r.PathValue(nome))
	if err != nil || n <= 0 {
		return 0, novoErroHTTP(http.StatusBadRequest, "id_invalido", nome+" deve ser um número inteiro positivo")
	}
	return n, nil
}

// consulta ajuda a ler parâmetros da query string acumulando os erros.
type consulta struct {
	r     *http.Request
	erros map[string]string
}

func (c *consulta) inteiro(nome string) int {
	v := c.r.URL.Query().Get(nome)
	if v == "" {
		return 0
	}
	n, err := strconv.Atoi(v)
	if err != nil || n < 0 {
		c.anotar(nome, "deve ser um número inteiro positivo")
	}
	return n
}

func (c *consulta) booleano(nome string) bool {
	v := c.r.URL.Query().Get(nome)
	if v == "" {
		return false
	}
	b, err := strconv.ParseBool(v)
	if err != nil {
		c.anotar(nome, "use true ou false")
	}
	return b
}

func (c *consulta) anotar(campo, problema string) {
	if c.erros == nil {
		c.erros = map[string]string{}
	}
	c.erros[campo] = problema
}

func (c *consulta) erro() error {
	if len(c.erros) == 0 {
		return nil
	}
	return &biblioteca.ErroValidacao{Campos: c.erros}
}

// nivelPara escolhe o nível do log pelo status: 5xx é erro do servidor.
func nivelPara(status int) slog.Level {
	switch {
	case status >= 500:
		return slog.LevelError
	case status >= 400:
		return slog.LevelWarn
	default:
		return slog.LevelInfo
	}
}
