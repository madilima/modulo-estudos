# 11. Web e APIs com `net/http`

O pacote `net/http` da biblioteca padrão tem um servidor HTTP **de produção** (HTTP/1.1 e HTTP/2, TLS, keep-alive, timeouts) e um cliente HTTP. Muitas empresas fazem suas APIs só com ele, como o Projeto 2.

## O menor servidor possível

```go
package main

import (
	"fmt"
	"net/http"
)

func main() {
	http.HandleFunc("GET /ola/{nome}", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "Olá, %s!\n", r.PathValue("nome"))
	})
	http.ListenAndServe(":8080", nil)
}
```

```bash
curl localhost:8080/ola/Gopher
```

```
Olá, Gopher!
```

Cada requisição é atendida numa **goroutine própria**: o servidor atende milhares ao mesmo tempo sem você escrever nada de concorrência. A consequência é que **todo dado compartilhado entre handlers precisa de proteção** (um `sync.Mutex`, como no armazém do `ex12`).

### As duas peças: `ResponseWriter` e `Request`

| `r *http.Request` (o que chegou) | |
|---|---|
| `r.Method`, `r.URL.Path` | `"POST"`, `"/livros/7"` |
| `r.PathValue("id")` | Variável do caminho (Go 1.22+) |
| `r.URL.Query().Get("q")` | Parâmetro da query string (`?q=machado`) |
| `r.Header.Get("Content-Type")` | Um cabeçalho |
| `r.Body` | O corpo (um `io.ReadCloser`) |
| `r.Context()` | Cancelado quando o cliente desconecta |
| `r.Pattern` | (Go 1.23+) O padrão que casou, ex.: `"GET /livros/{id}"` |

| `w http.ResponseWriter` (a resposta) | |
|---|---|
| `w.Header().Set("Content-Type", "application/json")` | Define um cabeçalho (**antes** do `WriteHeader`) |
| `w.WriteHeader(201)` | Define o status (só vale a primeira vez) |
| `w.Write(b)` / `fmt.Fprintf(w, ...)` / `json.NewEncoder(w).Encode(v)` | Escreve o corpo (`ResponseWriter` é um `io.Writer`!) |

> ⚠️ A ordem importa: **cabeçalhos → status → corpo**. Depois do primeiro `Write`, o status (200, se você não definiu) e os cabeçalhos já foram enviados, e mudar não tem efeito.

---

## O roteador do Go 1.22+

Antes do Go 1.22, o `ServeMux` só entendia prefixos de caminho, e por isso quase todo projeto usava um roteador externo (gorilla/mux, chi, gin). Agora os padrões aceitam **método** e **variáveis**:

```go
mux := http.NewServeMux()
mux.HandleFunc("GET /livros", listar)
mux.HandleFunc("POST /livros", criar)
mux.HandleFunc("GET /livros/{id}", buscar)
mux.HandleFunc("DELETE /livros/{id}", remover)
mux.HandleFunc("POST /emprestimos/{id}/devolucao", devolver)
mux.HandleFunc("GET /arquivos/{caminho...}", servirArquivo) // {nome...} pega o resto do caminho
```

| Padrão | Casa com |
|---|---|
| `"GET /livros"` | Só `GET` (e `HEAD`) em `/livros` exatamente |
| `"/livros"` | Qualquer método em `/livros` |
| `"/livros/"` | `/livros/` **e tudo abaixo** dele (barra no fim = prefixo) |
| `"GET /livros/{id}"` | `/livros/7`, `/livros/abc` (o `{id}` é **texto**: converta e valide) |
| `"/livros/{$}"` | Só `/livros/` (o `{$}` impede o "tudo abaixo") |

Quando dois padrões casam, ganha o **mais específico**. E o roteador já responde sozinho:
- **405 Method Not Allowed** (com o cabeçalho `Allow`) para um método errado numa rota que existe;
- **404** para rotas que não existem;
- **307** redirecionando caminhos "sujos" (`/livros//1` → `/livros/1`).

> ⚠️ **Descoberto nos testes do Projeto 2:** registrar um `mux.HandleFunc("/", ...)` para responder 404 em JSON parece natural, mas o `"/"` casa com **qualquer** método e caminho. Aí `PATCH /livros` cai nele e vira **404**, quando o certo é **405**. A solução do projeto foi não registrar o `"/"` e converter as respostas 404/405 do próprio roteador para JSON (`errosDeRotaEmJSON`, em `api/api.go`).

---

## Respondendo JSON

Um par de funções auxiliares deixa os handlers curtos:

```go
func responderJSON(w http.ResponseWriter, status int, corpo any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(corpo)
}

func responderErro(w http.ResponseWriter, status int, mensagem string) {
	responderJSON(w, status, map[string]string{"erro": mensagem})
}
```

### Status HTTP que uma API REST usa

| Status | Quando |
|---|---|
| **200** OK | Leitura ou atualização bem-sucedida |
| **201** Created | Criou um recurso (devolva o cabeçalho `Location: /livros/7`) |
| **204** No Content | Sucesso sem corpo (ex.: `DELETE`) |
| **400** Bad Request | Requisição malformada: JSON inválido, parâmetro que não é número |
| **401** Unauthorized | Não autenticado (falta ou está errada a credencial) |
| **403** Forbidden | Autenticado, mas sem permissão |
| **404** Not Found | O recurso (ou a rota) não existe |
| **405** Method Not Allowed | Método errado para a rota |
| **409** Conflict | Uma regra de negócio impediu (ex.: livro indisponível) |
| **413** Content Too Large | Corpo grande demais |
| **415** Unsupported Media Type | `Content-Type` que a API não aceita |
| **422** Unprocessable Content | JSON válido, mas com campos inválidos |
| **429** Too Many Requests | Passou do limite de requisições |
| **500** Internal Server Error | Bug ou falha inesperada (sem detalhes para o cliente!) |
| **503** Service Unavailable | Fora do ar temporariamente |

---

## Lendo JSON com segurança

O corpo vem de **fora**: pode ser enorme, malformado, ter campos com erro de digitação ou tipos errados. O padrão do Projeto 2:

```go
func lerJSON(w http.ResponseWriter, r *http.Request, destino any) error {
	r.Body = http.MaxBytesReader(w, r.Body, 64<<10) // no máximo 64 KB
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields() // "titlo" em vez de "titulo" vira erro

	if err := dec.Decode(destino); err != nil {
		// traduz *json.SyntaxError, *json.UnmarshalTypeError,
		// *http.MaxBytesError e io.EOF em mensagens claras (veja api/respostas.go)
		return err
	}
	if dec.More() {
		return errors.New("envie um único objeto JSON")
	}
	return nil
}
```

| Proteção | Contra |
|---|---|
| `http.MaxBytesReader` | Alguém mandando 2 GB para derrubar o servidor por falta de memória |
| `DisallowUnknownFields` | Erros de digitação que passariam em silêncio |
| Conferir o `Content-Type` | Formulário HTML enviado sem querer (`application/x-www-form-urlencoded`) |
| `dec.More()` | Dois objetos JSON colados no mesmo corpo |
| Validar **depois** de decodificar | O JSON pode estar perfeito e os dados, errados (título vazio, ano 3000) |

---

## Middlewares

Um middleware é uma função que recebe um `http.Handler` e devolve **outro**, que faz algo antes e/ou depois de chamar o original:

```go
func registrar(proximo http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		inicio := time.Now()
		proximo.ServeHTTP(w, r) // chama o handler "de dentro"
		slog.Info("requisição", "metodo", r.Method, "caminho", r.URL.Path,
			"duracao", time.Since(inicio))
	})
}

handler := idDaRequisicao(registrar(recuperar(exigirChave(mux))))
http.ListenAndServe(":8080", handler)
```

Os middlewares formam camadas, como uma cebola: a requisição atravessa de fora para dentro, e a resposta, de dentro para fora. Os do Projeto 2:

| Middleware | Faz |
|---|---|
| `idDaRequisicao` | Gera um ID (ou reaproveita o `X-Request-ID` que veio do proxy), devolve no cabeçalho e guarda no `context` |
| `registrar` | Uma linha de **log estruturado** por requisição: método, caminho, rota, status, bytes, duração, IP |
| `recuperar` | Transforma um `panic` num **500** em JSON, registrando a pilha no log |
| `exigirChave` | Exige `X-API-Key` em `POST`/`PUT`/`DELETE`, comparando com `crypto/subtle.ConstantTimeCompare` |

> 💡 Para o `registrar` saber o **status**, ele embrulha o `ResponseWriter` numa struct que "espia" o `WriteHeader`. É o truque do `gravador` em `api/middleware.go` (e do `gravadorStatus` do `ex12`).

Outros middlewares comuns: CORS, compressão gzip, limite de requisições por IP, autenticação com JWT, métricas.

---

## Logs estruturados com `log/slog`

Em vez de texto livre, cada log é uma **mensagem + pares chave/valor**, que ferramentas como Loki, Datadog e CloudWatch conseguem filtrar:

```go
logger := slog.New(slog.NewJSONHandler(os.Stdout, nil)) // ou slog.NewTextHandler
logger.Info("requisição", "metodo", "GET", "status", 200, "duracao_ms", 0.8)
logger.Error("falha ao salvar", "erro", err, "pedido", id)
```

```json
{"time":"2026-10-18T16:33:08.54189-03:00","level":"WARN","msg":"requisição","id":"OKQW6J4WIRF4PSCS","metodo":"GET","caminho":"/livros/abc","rota":"GET /livros/{id}","status":400,"bytes":122,"duracao_ms":0.008,"ip":"::1"}
```

| Nível | Para |
|---|---|
| `Debug` | Detalhes para depurar (desligado por padrão) |
| `Info` | Eventos normais (requisição atendida, servidor no ar) |
| `Warn` | Algo estranho, mas tratado (4xx, configuração ausente com padrão) |
| `Error` | Falhas (5xx, erro inesperado) |

> 💡 Registre a **rota** (`r.Pattern`, ex.: `GET /livros/{id}`) e não só o caminho (`/livros/7`): num painel, isso agrupa todas as consultas de livro numa linha só. E o JSON desses logs é exatamente o formato que o analisador do Projeto 1 lê.

---

## Configurando o servidor de verdade

`http.ListenAndServe(":8080", h)` é ótimo para exemplos, mas não tem **timeouts**. Em produção:

```go
srv := &http.Server{
	Addr:              ":8080",
	Handler:           handler,
	ReadHeaderTimeout: 5 * time.Second,  // sem isso, um cliente lento prende a conexão (ataque Slowloris)
	ReadTimeout:       10 * time.Second,
	WriteTimeout:      15 * time.Second,
	IdleTimeout:       60 * time.Second, // conexões keep-alive ociosas
}
```

### Desligamento gracioso

Quando o Docker ou o Kubernetes vão parar o processo (num deploy, por exemplo), eles mandam `SIGTERM`. O servidor deve **parar de aceitar** conexões novas e **terminar** as que estão em andamento:

```go
ctx, parar := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
defer parar()

erroServidor := make(chan error, 1)
go func() { erroServidor <- srv.ListenAndServe() }()

select {
case err := <-erroServidor: // ex.: porta já em uso
	return err
case <-ctx.Done(): // Ctrl+C ou SIGTERM
}

ctxDesligar, cancelar := context.WithTimeout(context.Background(), 10*time.Second)
defer cancelar()
return srv.Shutdown(ctxDesligar) // espera as requisições em andamento (até 10s)
```

`ListenAndServe` devolve `http.ErrServerClosed` depois de um `Shutdown`: isso **não** é erro.

---

## Cliente HTTP

```go
cliente := &http.Client{Timeout: 5 * time.Second} // ⚠️ o http.DefaultClient NÃO tem timeout

req, err := http.NewRequestWithContext(ctx, "GET", "https://viacep.com.br/ws/01001000/json/", nil)
if err != nil {
	return err
}
resp, err := cliente.Do(req)
if err != nil {
	return err // falha de rede, timeout, DNS...
}
defer resp.Body.Close() // SEMPRE feche o corpo (senão a conexão não é reaproveitada)

if resp.StatusCode != http.StatusOK { // um 404 ou 500 NÃO é um err
	return fmt.Errorf("status inesperado: %s", resp.Status)
}
var endereco struct {
	Logradouro string `json:"logradouro"`
	Localidade string `json:"localidade"`
}
return json.NewDecoder(resp.Body).Decode(&endereco)
```

| Pegadinha | Correção |
|---|---|
| `http.Get(url)` usa um cliente **sem timeout**: uma API travada prende sua goroutine para sempre | Crie um `http.Client{Timeout: ...}` e reaproveite (ele é seguro para uso concorrente) |
| Esquecer `resp.Body.Close()` | `defer resp.Body.Close()` logo depois de conferir o erro |
| Achar que status 404/500 vem como `err` | O `err` é só para falhas de transporte; confira `resp.StatusCode` |
| Criar um `http.Client` novo a cada chamada | Crie um e reaproveite: ele mantém um pool de conexões |

---

## Testando handlers com `httptest`

Não precisa subir servidor nem abrir porta: o `httptest` cria a requisição e grava a resposta em memória.

```go
func TestBuscarLivroInexistente(t *testing.T) {
	handler := api.Novo(servico, logger, "")

	req := httptest.NewRequest("GET", "/livros/99", nil)
	rec := httptest.NewRecorder() // um ResponseWriter que guarda tudo

	handler.ServeHTTP(rec, req)

	if rec.Code != http.StatusNotFound {
		t.Errorf("status = %d, queria 404", rec.Code)
	}
	// rec.Body.String(), rec.Header().Get("Content-Type")...
}
```

Para testar com um servidor de verdade (inclusive o seu **cliente** HTTP contra uma API falsa), use `httptest.NewServer(handler)`: ele sobe numa porta livre e devolve a URL em `srv.URL`.

---

## Frameworks e bibliotecas

A biblioteca padrão resolve muita coisa, mas o ecossistema é grande:

| Biblioteca | Para quê |
|---|---|
| **chi** (`github.com/go-chi/chi/v5`) | Roteador leve, 100% compatível com `net/http`, com middlewares prontos |
| **Gin**, **Echo**, **Fiber** | Frameworks web mais "completos" (Gin é o mais popular; Fiber não é compatível com `net/http`) |
| **gRPC** (`google.golang.org/grpc`) | APIs binárias entre serviços, com contratos em Protocol Buffers |
| **pgx** + **sqlc** | PostgreSQL: driver rápido + gerador de código Go a partir das suas consultas SQL |
| **golang-jwt/jwt** | Tokens JWT |
| **oapi-codegen** | Gera servidor e cliente a partir de um contrato OpenAPI |

---

## Programa de exemplo

Arquivo: [exemplos/ex12-servidor-http/main.go](exemplos/ex12-servidor-http/main.go)

Uma API de tarefas em memória. Para o exemplo rodar sozinho (e no `./rodar.sh todos`), ele sobe o servidor numa porta livre, faz as requisições com um `http.Client`, mostra as respostas e desliga com `Shutdown`.

```bash
./rodar.sh ex12-servidor-http
```

```
servidor de demonstração no ar

    [servidor] GET /saude -> 200
GET /saude
  <- 200 OK  {"status":"ok"}

    [servidor] GET /ola/Gopher -> 200
GET /ola/Gopher
  <- 200 OK  {"mensagem":"Olá, Gopher!"}

    [servidor] POST /tarefas -> 201
POST /tarefas {"titulo":"Estudar Go"}
  <- 201 Created  Location: /tarefas/1  {"id":1,"titulo":"Estudar Go","concluida":false}

    [servidor] POST /tarefas -> 201
POST /tarefas {"titulo":"Fazer o projeto 2"}
  <- 201 Created  Location: /tarefas/2  {"id":2,"titulo":"Fazer o projeto 2","concluida":false}

    [servidor] POST /tarefas -> 400
POST /tarefas {"titulo":"   "}
  <- 400 Bad Request  {"erro":"o título é obrigatório"}

    [servidor] POST /tarefas -> 400
POST /tarefas {"nome":"campo errado"}
  <- 400 Bad Request  {"erro":"JSON inválido: json: unknown field \"nome\""}

    [servidor] PATCH /tarefas/1/concluir -> 200
PATCH /tarefas/1/concluir
  <- 200 OK  {"id":1,"titulo":"Estudar Go","concluida":true}

    [servidor] GET /tarefas -> 200
GET /tarefas
  <- 200 OK  [{"id":1,"titulo":"Estudar Go","concluida":true},{"id":2,"titulo":"Fazer o projeto 2","concluida":false}]

    [servidor] GET /tarefas/99 -> 404
GET /tarefas/99
  <- 404 Not Found  {"erro":"tarefa não encontrada"}

    [servidor] GET /tarefas/abc -> 400
GET /tarefas/abc
  <- 400 Bad Request  {"erro":"id deve ser um número positivo"}

    [servidor] DELETE /tarefas/2 -> 204
DELETE /tarefas/2
  <- 204 No Content

    [servidor] PUT /tarefas -> 405
PUT /tarefas
  <- 405 Method Not Allowed  Method Not Allowed

    [servidor] GET /nao-existe -> 404
GET /nao-existe
  <- 404 Not Found  404 page not found

servidor desligado com Shutdown (espera as requisições em andamento)
```

Repare nos dois últimos: o **405** e o **404** vieram do próprio roteador, em texto puro. No Projeto 2, eles são convertidos para o formato JSON da API.

Para testar com `curl` ou com o navegador, deixe o servidor no ar:

```bash
go run ./ex12-servidor-http -servir
```

```bash
curl -i -X POST localhost:8080/tarefas -d '{"titulo":"Estudar Go"}'
```

```
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8
Location: /tarefas/1
Date: Sun, 18 Oct 2026 19:11:15 GMT
Content-Length: 49

{"id":1,"titulo":"Estudar Go","concluida":false}
```

Aperte Ctrl+C e veja o desligamento gracioso (`desligando...` / `tchau!`).

---

## Exercícios

1. Qual a diferença entre os padrões `"/livros"`, `"/livros/"` e `"GET /livros/{id}"`?
2. Por que um handler que incrementa um contador global precisa de `sync.Mutex`?
3. No `ex12`, acrescente `GET /tarefas?concluida=true` para filtrar as tarefas.
4. Escreva um middleware `cronometrar` que acrescente o cabeçalho `X-Tempo-Resposta` com a duração. Qual o problema de colocar o cabeçalho **depois** de chamar `proximo.ServeHTTP`?
5. Escreva uma função que busque um CEP na API ViaCEP (`https://viacep.com.br/ws/{cep}/json/`) com timeout de 3 segundos e devolva cidade e UF.
6. Escreva um teste com `httptest.NewRecorder` para `POST /tarefas` com título vazio, conferindo o status 400.
7. Por que `http.ListenAndServe` devolve um erro mesmo quando você desliga o servidor de propósito com `Shutdown`? Como tratar?

<details>
<summary>Ver respostas</summary>

1. `"/livros"` casa só com `/livros`, qualquer método. `"/livros/"` (barra no fim) casa com `/livros/` e **tudo abaixo** (`/livros/7`, `/livros/a/b`), qualquer método. `"GET /livros/{id}"` casa com `GET`/`HEAD` em `/livros/<um segmento>`, e o segmento fica em `r.PathValue("id")`.
2. Porque cada requisição roda numa goroutine; duas requisições simultâneas incrementando o mesmo contador é uma condição de corrida. (Ou use `atomic.Int64`.)
3. ```go
   func (a *Armazem) listar(w http.ResponseWriter, r *http.Request) {
   	filtro := r.URL.Query().Get("concluida")
   	var somente *bool
   	if filtro != "" {
   		v, err := strconv.ParseBool(filtro)
   		if err != nil {
   			responderErro(w, http.StatusBadRequest, "concluida deve ser true ou false")
   			return
   		}
   		somente = &v
   	}
   	a.mu.Lock()
   	lista := make([]Tarefa, 0, len(a.tarefas))
   	for _, t := range a.tarefas {
   		if somente == nil || t.Concluida == *somente {
   			lista = append(lista, t)
   		}
   	}
   	a.mu.Unlock()
   	slices.SortFunc(lista, func(x, y Tarefa) int { return x.ID - y.ID })
   	responderJSON(w, http.StatusOK, lista)
   }
   ```
4. Depois do `ServeHTTP`, o handler já escreveu o status e o corpo, e os cabeçalhos **já foram enviados**: o novo cabeçalho é ignorado. É preciso embrulhar o `ResponseWriter` e acrescentar o cabeçalho dentro do `WriteHeader` (ou no primeiro `Write`), ou então usar um *trailer*. Para duração, o mais comum é só **logar** em vez de mandar no cabeçalho.
5. ```go
   var clienteCEP = &http.Client{Timeout: 3 * time.Second}

   func buscarCEP(ctx context.Context, cep string) (cidade, uf string, err error) {
   	req, err := http.NewRequestWithContext(ctx, "GET", "https://viacep.com.br/ws/"+cep+"/json/", nil)
   	if err != nil {
   		return "", "", err
   	}
   	resp, err := clienteCEP.Do(req)
   	if err != nil {
   		return "", "", fmt.Errorf("consultar CEP: %w", err)
   	}
   	defer resp.Body.Close()
   	if resp.StatusCode != http.StatusOK {
   		return "", "", fmt.Errorf("ViaCEP respondeu %s", resp.Status)
   	}
   	var r struct {
   		Localidade string `json:"localidade"`
   		UF         string `json:"uf"`
   		Erro       any    `json:"erro"` // a ViaCEP devolve {"erro": true} para CEP inexistente
   	}
   	if err := json.NewDecoder(resp.Body).Decode(&r); err != nil {
   		return "", "", err
   	}
   	if r.Erro != nil {
   		return "", "", errors.New("CEP não encontrado")
   	}
   	return r.Localidade, r.UF, nil
   }
   ```
6. ```go
   func TestCriarSemTitulo(t *testing.T) {
   	h := novoRoteador(NovoArmazem())
   	req := httptest.NewRequest("POST", "/tarefas", strings.NewReader(`{"titulo":""}`))
   	rec := httptest.NewRecorder()
   	h.ServeHTTP(rec, req)
   	if rec.Code != http.StatusBadRequest {
   		t.Errorf("status = %d, queria 400", rec.Code)
   	}
   }
   ```
7. Porque `ListenAndServe` só retorna quando o servidor para, e sempre com um erro; depois de `Shutdown`, esse erro é `http.ErrServerClosed`. Trate como "parada normal": `if err != nil && !errors.Is(err, http.ErrServerClosed) { /* erro de verdade */ }`.

</details>

---

⬅️ Anterior: [10. Generics, arquivos, JSON e datas](10-generics-arquivos-json.md) · ➡️ Próximo: [12. Coisas úteis](12-coisas-uteis.md)
