package api

import (
	"context"
	"crypto/rand"
	"crypto/subtle"
	"net"
	"net/http"
	"runtime/debug"
	"time"
)

// Um middleware recebe um http.Handler e devolve outro que o "embrulha":
// faz algo antes, chama o próximo e (talvez) faz algo depois.
//
//	idDaRequisicao( registrar( recuperar( exigirChave( rotas ) ) ) )
//	 └─ X-Request-ID   └─ log    └─ panic    └─ X-API-Key nas escritas
//	                              vira 500
//
// O recuperar fica DENTRO do registrar para que a requisição que deu
// panic também apareça no log, com status 500.

type chaveContexto struct{} // tipo próprio: nenhum outro pacote colide com esta chave

func idRequisicao(ctx context.Context) string {
	id, _ := ctx.Value(chaveContexto{}).(string)
	return id
}

// idDaRequisicao dá um ID a cada requisição (ou reaproveita o que veio do
// proxy/cliente no cabeçalho X-Request-ID), devolve no cabeçalho da resposta
// e guarda no context, para os logs e os erros mostrarem o mesmo ID.
func idDaRequisicao(proximo http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		id := r.Header.Get("X-Request-ID")
		if id == "" || len(id) > 64 {
			id = rand.Text()[:16]
		}
		w.Header().Set("X-Request-ID", id)
		ctx := context.WithValue(r.Context(), chaveContexto{}, id)
		proximo.ServeHTTP(w, r.WithContext(ctx))
	})
}

// gravador "espia" o status e o tamanho da resposta para o log.
type gravador struct {
	http.ResponseWriter
	status int
	bytes  int
}

func (g *gravador) WriteHeader(status int) {
	if g.status == 0 {
		g.status = status
	}
	g.ResponseWriter.WriteHeader(status)
}

func (g *gravador) Write(b []byte) (int, error) {
	if g.status == 0 {
		g.status = http.StatusOK // Write sem WriteHeader = 200
	}
	n, err := g.ResponseWriter.Write(b)
	g.bytes += n
	return n, err
}

// registrar escreve uma linha de log estruturado por requisição.
func (a *API) registrar(proximo http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		inicio := time.Now()
		g := &gravador{ResponseWriter: w}
		proximo.ServeHTTP(g, r)

		a.log.Log(r.Context(), nivelPara(g.status), "requisição",
			"id", idRequisicao(r.Context()),
			"metodo", r.Method,
			"caminho", r.URL.Path,
			"rota", r.Pattern, // Go 1.23+: o padrão que casou, ex.: "GET /livros/{id}"
			"status", g.status,
			"bytes", g.bytes,
			"duracao_ms", float64(time.Since(inicio).Microseconds())/1000,
			"ip", ipDoCliente(r),
		)
	})
}

// ipDoCliente tira a porta de "203.0.113.7:51234". Atrás de um proxy, o IP
// real viria no cabeçalho X-Forwarded-For (só confie nele se o proxy for seu).
func ipDoCliente(r *http.Request) string {
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return host
}

// recuperar transforma um panic num erro 500, em vez de derrubar a conexão.
func (a *API) recuperar(proximo http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		defer func() {
			v := recover()
			if v == nil {
				return
			}
			if v == http.ErrAbortHandler { // convenção do net/http: deixa passar
				panic(v)
			}
			a.log.ErrorContext(r.Context(), "panic", "valor", v, "id", idRequisicao(r.Context()), "pilha", string(debug.Stack()))
			a.responderErro(w, r, novoErroHTTP(http.StatusInternalServerError, "erro_interno", "erro interno; informe o id_requisicao ao suporte"))
		}()
		proximo.ServeHTTP(w, r)
	})
}

// exigirChave protege as ESCRITAS: POST, PUT, PATCH e DELETE precisam do
// cabeçalho X-API-Key. Leituras ficam abertas. Chave vazia = sem proteção.
func (a *API) exigirChave(proximo http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		leitura := r.Method == http.MethodGet || r.Method == http.MethodHead || r.Method == http.MethodOptions
		if a.chave == "" || leitura {
			proximo.ServeHTTP(w, r)
			return
		}
		// ConstantTimeCompare demora o mesmo tempo acertando ou errando: assim
		// ninguém descobre a chave medindo quanto a resposta demora.
		if subtle.ConstantTimeCompare([]byte(r.Header.Get("X-API-Key")), []byte(a.chave)) != 1 {
			a.responderErro(w, r, novoErroHTTP(http.StatusUnauthorized, "nao_autorizado", "envie a chave no cabeçalho X-API-Key"))
			return
		}
		proximo.ServeHTTP(w, r)
	})
}
