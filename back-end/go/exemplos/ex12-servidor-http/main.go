// Exemplo 12: servidor HTTP (API JSON) e cliente HTTP, só com a biblioteca padrão.
//
// Por padrão, o programa sobe o servidor numa porta livre, faz requisições
// a ele com um cliente HTTP, mostra as respostas e desliga com elegância.
//
//	go run ./ex12-servidor-http
//
// Para deixar o servidor no ar e testar com curl ou com o navegador:
//
//	go run ./ex12-servidor-http -servir
//	curl -i localhost:8080/tarefas
//	curl -i -X POST localhost:8080/tarefas -d '{"titulo":"Estudar Go"}'
package main

import (
	"context"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"os/signal"
	"slices"
	"strconv"
	"strings"
	"sync"
	"time"
)

type Tarefa struct {
	ID        int    `json:"id"`
	Titulo    string `json:"titulo"`
	Concluida bool   `json:"concluida"`
}

// Armazem guarda as tarefas em memória. O Mutex é obrigatório: o servidor
// atende cada requisição numa goroutine diferente.
type Armazem struct {
	mu        sync.Mutex
	tarefas   map[int]Tarefa
	proximoID int
}

func NovoArmazem() *Armazem {
	return &Armazem{tarefas: map[int]Tarefa{}, proximoID: 1}
}

// ---------- Respostas JSON ----------

func responderJSON(w http.ResponseWriter, status int, corpo any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status) // depois do WriteHeader, não dá mais para mudar cabeçalhos
	json.NewEncoder(w).Encode(corpo)
}

func responderErro(w http.ResponseWriter, status int, mensagem string) {
	responderJSON(w, status, map[string]string{"erro": mensagem})
}

// ---------- Handlers ----------

func (a *Armazem) listar(w http.ResponseWriter, r *http.Request) {
	a.mu.Lock()
	lista := make([]Tarefa, 0, len(a.tarefas)) // [] em vez de null no JSON
	for _, t := range a.tarefas {
		lista = append(lista, t)
	}
	a.mu.Unlock()

	slices.SortFunc(lista, func(x, y Tarefa) int { return x.ID - y.ID })
	responderJSON(w, http.StatusOK, lista)
}

func (a *Armazem) criar(w http.ResponseWriter, r *http.Request) {
	var entrada struct {
		Titulo string `json:"titulo"`
	}
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20) // no máximo 1 MB
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(&entrada); err != nil {
		responderErro(w, http.StatusBadRequest, "JSON inválido: "+err.Error())
		return
	}
	entrada.Titulo = strings.TrimSpace(entrada.Titulo)
	if entrada.Titulo == "" {
		responderErro(w, http.StatusBadRequest, "o título é obrigatório")
		return
	}

	a.mu.Lock()
	t := Tarefa{ID: a.proximoID, Titulo: entrada.Titulo}
	a.tarefas[t.ID] = t
	a.proximoID++
	a.mu.Unlock()

	w.Header().Set("Location", fmt.Sprintf("/tarefas/%d", t.ID))
	responderJSON(w, http.StatusCreated, t)
}

// idDaURL lê o {id} do caminho (Go 1.22+: r.PathValue).
func idDaURL(w http.ResponseWriter, r *http.Request) (int, bool) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil || id <= 0 {
		responderErro(w, http.StatusBadRequest, "id deve ser um número positivo")
		return 0, false
	}
	return id, true
}

func (a *Armazem) buscar(w http.ResponseWriter, r *http.Request) {
	id, ok := idDaURL(w, r)
	if !ok {
		return
	}
	a.mu.Lock()
	t, existe := a.tarefas[id]
	a.mu.Unlock()
	if !existe {
		responderErro(w, http.StatusNotFound, "tarefa não encontrada")
		return
	}
	responderJSON(w, http.StatusOK, t)
}

func (a *Armazem) concluir(w http.ResponseWriter, r *http.Request) {
	id, ok := idDaURL(w, r)
	if !ok {
		return
	}
	a.mu.Lock()
	defer a.mu.Unlock()
	t, existe := a.tarefas[id]
	if !existe {
		responderErro(w, http.StatusNotFound, "tarefa não encontrada")
		return
	}
	t.Concluida = true // t é uma cópia: precisa gravar de volta no map
	a.tarefas[id] = t
	responderJSON(w, http.StatusOK, t)
}

func (a *Armazem) remover(w http.ResponseWriter, r *http.Request) {
	id, ok := idDaURL(w, r)
	if !ok {
		return
	}
	a.mu.Lock()
	_, existe := a.tarefas[id]
	delete(a.tarefas, id)
	a.mu.Unlock()
	if !existe {
		responderErro(w, http.StatusNotFound, "tarefa não encontrada")
		return
	}
	w.WriteHeader(http.StatusNoContent) // 204: sucesso, sem corpo
}

// ---------- Middleware ----------

// gravadorStatus "espia" o status que o handler escreveu.
type gravadorStatus struct {
	http.ResponseWriter
	status int
}

func (g *gravadorStatus) WriteHeader(status int) {
	g.status = status
	g.ResponseWriter.WriteHeader(status)
}

// registrar é um middleware: recebe um handler e devolve outro que o "embrulha".
func registrar(proximo http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		g := &gravadorStatus{ResponseWriter: w, status: http.StatusOK}
		proximo.ServeHTTP(g, r)
		fmt.Printf("    [servidor] %s %s -> %d\n", r.Method, r.URL.Path, g.status)
	})
}

func novoRoteador(a *Armazem) http.Handler {
	mux := http.NewServeMux()
	// Go 1.22+: método e variáveis de caminho direto no padrão.
	mux.HandleFunc("GET /saude", func(w http.ResponseWriter, r *http.Request) {
		responderJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})
	mux.HandleFunc("GET /ola/{nome}", func(w http.ResponseWriter, r *http.Request) {
		responderJSON(w, http.StatusOK, map[string]string{"mensagem": "Olá, " + r.PathValue("nome") + "!"})
	})
	mux.HandleFunc("GET /tarefas", a.listar)
	mux.HandleFunc("POST /tarefas", a.criar)
	mux.HandleFunc("GET /tarefas/{id}", a.buscar)
	mux.HandleFunc("PATCH /tarefas/{id}/concluir", a.concluir)
	mux.HandleFunc("DELETE /tarefas/{id}", a.remover)
	return registrar(mux)
}

func novoServidor(a *Armazem) *http.Server {
	return &http.Server{
		Handler:           novoRoteador(a),
		ReadHeaderTimeout: 5 * time.Second, // sem timeouts, um cliente lento prende o servidor
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}
}

func main() {
	servir := flag.Bool("servir", false, "deixa o servidor no ar na porta 8080")
	flag.Parse()

	if *servir {
		servirAteCtrlC()
		return
	}
	demonstrar()
}

// servirAteCtrlC sobe o servidor e, no Ctrl+C, espera as requisições em andamento.
func servirAteCtrlC() {
	srv := novoServidor(NovoArmazem())
	srv.Addr = ":8080"

	ctx, parar := signal.NotifyContext(context.Background(), os.Interrupt)
	defer parar()

	go func() {
		fmt.Println("servidor em http://localhost:8080 (Ctrl+C para sair)")
		if err := srv.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			fmt.Println("erro:", err)
			os.Exit(1)
		}
	}()

	<-ctx.Done() // espera o Ctrl+C
	fmt.Println("\ndesligando...")
	ctxDesligar, cancelar := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancelar()
	if err := srv.Shutdown(ctxDesligar); err != nil {
		fmt.Println("erro ao desligar:", err)
	}
	fmt.Println("tchau!")
}

func demonstrar() {
	ouvinte, err := net.Listen("tcp", "127.0.0.1:0") // porta 0 = o sistema escolhe uma livre
	if err != nil {
		fmt.Println("erro:", err)
		return
	}
	srv := novoServidor(NovoArmazem())
	go srv.Serve(ouvinte)
	base := "http://" + ouvinte.Addr().String()
	fmt.Println("servidor de demonstração no ar")

	cliente := &http.Client{Timeout: 5 * time.Second} // nunca use cliente sem timeout
	chamar := func(metodo, caminho, corpo string) {
		var leitor io.Reader
		if corpo != "" {
			leitor = strings.NewReader(corpo)
		}
		req, err := http.NewRequestWithContext(context.Background(), metodo, base+caminho, leitor)
		if err != nil {
			fmt.Println("erro:", err)
			return
		}
		if corpo != "" {
			req.Header.Set("Content-Type", "application/json")
		}
		resp, err := cliente.Do(req)
		if err != nil {
			fmt.Println("erro:", err)
			return
		}
		defer resp.Body.Close() // sempre feche o corpo da resposta
		dados, _ := io.ReadAll(resp.Body)

		fmt.Println(strings.TrimSpace(metodo + " " + caminho + " " + corpo))
		extra := ""
		if loc := resp.Header.Get("Location"); loc != "" {
			extra = "  Location: " + loc
		}
		fmt.Printf("  <- %s%s  %s\n\n", resp.Status, extra, strings.TrimSpace(string(dados)))
	}

	fmt.Println()
	chamar("GET", "/saude", "")
	chamar("GET", "/ola/Gopher", "")
	chamar("POST", "/tarefas", `{"titulo":"Estudar Go"}`)
	chamar("POST", "/tarefas", `{"titulo":"Fazer o projeto 2"}`)
	chamar("POST", "/tarefas", `{"titulo":"   "}`)
	chamar("POST", "/tarefas", `{"nome":"campo errado"}`)
	chamar("PATCH", "/tarefas/1/concluir", "")
	chamar("GET", "/tarefas", "")
	chamar("GET", "/tarefas/99", "")
	chamar("GET", "/tarefas/abc", "")
	chamar("DELETE", "/tarefas/2", "")
	chamar("PUT", "/tarefas", "")
	chamar("GET", "/nao-existe", "")

	ctx, cancelar := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancelar()
	if err := srv.Shutdown(ctx); err != nil {
		fmt.Println("erro ao desligar:", err)
		return
	}
	fmt.Println("servidor desligado com Shutdown (espera as requisições em andamento)")
}
