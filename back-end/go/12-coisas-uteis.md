# 12. 🧰 Coisas úteis

Um capítulo para **consultar**: colas, o jeito antigo × o moderno, as pegadinhas mais comuns (várias apareceram de verdade enquanto este material era escrito), receitas prontas, erros de compilação traduzidos, ferramentas e bibliotecas.

## Cola da sintaxe

```go
// Variáveis e constantes
x := 10                      // declara + infere (só em funções)
var y int                    // zero value
const Max = 100
a, b := b, a                 // troca

// Tipos compostos
s := []int{1, 2, 3}          // slice
s = append(s, 4)
m := map[string]int{"a": 1}  // map
v, ok := m["a"]              // comma ok
type P struct{ X, Y int }    // struct
p := &P{X: 1}                // ponteiro para struct

// Controle
if v, err := f(); err != nil { }
for i := range 10 { }
for i, v := range s { }
for k, v := range m { }
switch { case x > 0: ... default: ... }

// Funções
func f(a, b int) (int, error) { return a + b, nil }
func g(xs ...int) { }        // variádica
func (p *P) Mover(dx int) { p.X += dx } // método

// Interfaces
type Forma interface{ Area() float64 }
if c, ok := forma.(Circulo); ok { }      // type assertion
switch v := forma.(type) { case Circulo: ... }

// Erros
err := fmt.Errorf("contexto: %w", errOriginal)
errors.Is(err, ErrSentinela)
ev, ok := errors.AsType[*MeuErro](err)   // Go 1.26+

// Concorrência
go f()
ch := make(chan int, 10)
ch <- 1; v := <-ch; close(ch)
var wg sync.WaitGroup; wg.Go(func() { }); wg.Wait()
select { case v := <-ch: ... case <-time.After(time.Second): ... }
ctx, cancel := context.WithTimeout(ctx, 5*time.Second); defer cancel()

// Generics
func Map[T, U any](s []T, f func(T) U) []U { ... }
type Pilha[T any] struct{ itens []T }

// defer
defer arquivo.Close()
```

## Cola do comando `go`

| Tarefa | Comando |
|---|---|
| Criar projeto | `go mod init github.com/voce/projeto` |
| Rodar | `go run .` ou `go run ./cmd/api` |
| Compilar | `go build -o app ./cmd/api` |
| Compilar para Linux | `GOOS=linux GOARCH=amd64 go build -o app ./cmd/api` |
| Binário menor | `go build -ldflags="-s -w" -o app .` (sem tabela de símbolos e debug) |
| Formatar | `go fmt ./...` |
| Problemas prováveis | `go vet ./...` |
| Testar tudo | `go test ./...` |
| Testar com corrida e cobertura | `go test -race -cover ./...` |
| Um teste só | `go test -run 'TestAplicar/teto' ./...` |
| Benchmark | `go test -bench . -benchmem ./...` |
| Arrumar dependências | `go mod tidy` |
| Atualizar dependências | `go get -u ./... && go mod tidy` |
| Documentação | `go doc strings.Cut` |
| Vulnerabilidades conhecidas nas dependências | `go install golang.org/x/vuln/cmd/govulncheck@latest && govulncheck ./...` |
| Modernizar código antigo | `go fix -diff ./...` para ver, `go fix ./...` para aplicar (Go 1.26+: `interface{}` → `any`, `errors.As` → `errors.AsType`, `for i := 0; i < n; i++` → `range n`, `if/else` → `min`/`max`...). A lista completa: `go tool fix help` |

---

## Antigo x moderno

Você vai encontrar muito código escrito do jeito antigo. Os dois funcionam; prefira o moderno em código novo.

| Antigo | Moderno | Desde |
|---|---|---|
| `interface{}` | `any` | Go 1.18 |
| `ioutil.ReadFile`, `ioutil.ReadAll` | `os.ReadFile`, `io.ReadAll` | Go 1.16 |
| `sort.Slice(s, func(i, j int) bool {...})` | `slices.SortFunc(s, func(a, b T) int {...})` | Go 1.21 |
| Laço manual para "contains", "index", "max" | `slices.Contains`, `slices.Index`, `slices.Max` | Go 1.21 |
| `if a > b { m = a } else { m = b }` | `m = max(a, b)` | Go 1.21 |
| `log.Printf(...)` | `slog.Info("msg", "chave", valor)` | Go 1.21 |
| `for i := 0; i < n; i++` | `for i := range n` | Go 1.22 |
| `v := v` dentro do laço (antes de criar closure ou goroutine) | Desnecessário: cada volta tem sua variável | Go 1.22 |
| `gorilla/mux` ou `chi` só para ter `{id}` e método na rota | `mux.HandleFunc("GET /livros/{id}", ...)` + `r.PathValue("id")` | Go 1.22 |
| `rand.Seed(time.Now().UnixNano())` | Nada: `math/rand/v2` já começa com semente aleatória | Go 1.22 |
| Iterar map e ordenar as chaves na mão | `for _, k := range slices.Sorted(maps.Keys(m))` | Go 1.23 |
| `for i := 0; i < b.N; i++` nos benchmarks | `for b.Loop()` | Go 1.24 |
| `strings.Split` só para percorrer | `strings.SplitSeq` (sem criar slice) | Go 1.24 |
| `omitempty` que não funciona com `time.Time` | `omitzero` | Go 1.24 |
| `wg.Add(1); go func() { defer wg.Done(); ... }()` | `wg.Go(func() { ... })` | Go 1.25 |
| `var alvo *MeuErro; if errors.As(err, &alvo)` | `if alvo, ok := errors.AsType[*MeuErro](err); ok` | Go 1.26 |
| `p := new(int); *p = 42` | `p := new(42)` | Go 1.26 |
| `GOPATH` e `~/go/src/github.com/...` | `go mod init` em qualquer pasta | Go 1.11 |

> 💡 O `go fix -diff ./...` encontra boa parte dessa tabela sozinho. Rodado nos exemplos deste material, ele sugeriu três mudanças: `strings.Fields` → `strings.FieldsSeq` no `ex05`, um laço de trás para frente → `slices.Backward` no `ex10` (as duas aplicadas) e `errors.As` → `errors.AsType` no `ex07` (mantido de propósito, porque o exemplo mostra as duas formas). Nos dois mini projetos, nenhuma.

---

## Pegadinhas que todo mundo cai

### 1. Interface com ponteiro `nil` dentro não é `nil`

```go
func validar() error {
	var e *ErroValidacao // nil
	return e             // ❌ a interface tem TIPO (*ErroValidacao), então não é nil
}
fmt.Println(validar() == nil) // false
```

✅ Devolva `nil` literal quando não houver erro: `if len(campos) == 0 { return nil }`.

### 2. `:=` criando um `err` novo sem querer

```go
var err error
if condicao {
	resultado, err := calcular() // ❌ NOVO err (e novo resultado), só dentro do if
	_ = resultado
}
return err // sempre nil
```

✅ Declare antes e use `=`: `resultado, err = calcular()`. O analisador `shadow` (que dá para ligar no `golangci-lint`) acusa.

### 3. Variável com o nome de um pacote

```go
import "exemplos/ex08-pacotes-testes/desconto"

final, desconto, err := desconto.Aplicar(25_000, "menos50") // agora "desconto" é um int64...
_, _, err = desconto.Aplicar(10_000, "MENOS50") // ❌ desconto.Aplicar undefined (type int64 has no field or method Aplicar)
```

Aconteceu escrevendo o `ex08`. ✅ Não use nomes de pacotes importados (`url`, `time`, `json`, `errors`...) como nomes de variáveis.

### 4. Escrever em map `nil`

```go
var cache map[string]int
cache["x"] = 1 // ❌ panic: assignment to entry in nil map
```

✅ `cache := map[string]int{}` ou `make(map[string]int)`. Em structs, inicialize no construtor.

### 5. Map acessado por várias goroutines

```
fatal error: concurrent map writes
```

Não é um `panic` que dá para recuperar: o programa morre. ✅ `sync.Mutex`/`sync.RWMutex` em volta, ou um map por goroutine.

### 6. `append` num pedaço de slice sobrescrevendo o original

```go
original := []int{1, 2, 3, 4, 5}
pedaco := original[1:3]
pedaco = append(pedaco, 100) // ❌ sobrescreve original[3]
```

✅ `slices.Clone` quando precisar de independência. Veja o [capítulo 5](05-arrays-slices-maps.md).

### 7. O `range` entrega uma cópia

```go
for _, p := range produtos {
	p.Preco *= 2 // ❌ altera a cópia; o slice fica igual
}
for i := range produtos {
	produtos[i].Preco *= 2 // ✅ altera o item do slice
}
```

O mesmo vale para maps de structs: leia, altere e **grave de volta** (`m[k] = v`).

### 8. `defer` no laço

```go
for _, nome := range arquivos {
	f, _ := os.Open(nome)
	defer f.Close() // ❌ só fecha quando a FUNÇÃO terminar: todos ficam abertos
}
```

✅ Mova o corpo do laço para uma função (`processarArquivo(nome)`) com o `defer` dentro dela.

### 9. Goroutine que nunca termina (vazamento)

```go
func consultar() string {
	ch := make(chan string) // ❌ sem buffer
	go func() { ch <- chamarAPI() }()
	select {
	case r := <-ch:
		return r
	case <-time.After(time.Second):
		return "" // a goroutine fica presa para sempre tentando enviar
	}
}
```

✅ `make(chan string, 1)`, ou passe um `context` e a goroutine desiste com `ctx.Done()`.

### 10. Formato de data

```go
t.Format("dd/mm/yyyy") // ❌ imprime "dd/mm/yyyy" literalmente
t.Format("02/01/2006") // ✅ "18/10/2026"
t.Format("02/01/2006 15:04") // ✅ e 15:04 para hora:minuto (e não "HH:mm")
```

### 11. Comparar datas com `==`

✅ Use `t1.Equal(t2)`. O `==` compara também o fuso e a leitura do relógio monotônico.

### 12. Strings: bytes não são letras

```go
len("ação")       // 6, não 4
"ação"[1]         // um byte (195), não 'ç'
"vídeo" < "áudio" // true: compara bytes, e 'á' vem depois de 'v'
```

✅ `utf8.RuneCountInString`, `[]rune(s)`, `for _, r := range s`; para ordenar como num dicionário, `golang.org/x/text/collate`. Apareceu no `ex10`: "áudio" ficou depois de "vídeo".

### 13. Campo minúsculo some do JSON

```go
type Usuario struct {
	nome string `json:"nome"` // ❌ não exportado: o encoding/json ignora (sem erro!)
}
```

✅ Campos do JSON precisam começar com maiúscula; o nome no JSON vem da tag.

### 14. Dinheiro em `float64`

`0.1 + 0.2 = 0.30000000000000004`. ✅ Centavos em `int64`.

### 15. Divisão inteira

```go
media := soma / quantidade // com dois int: 7 / 2 = 3
media := float64(soma) / float64(quantidade) // ✅ 3.5
```

### 16. `string(numero)`

```go
string(65)        // "A" (o caractere de código 65), não "65"
strconv.Itoa(65)  // ✅ "65"
```

O `go vet` avisa: `conversion from int to string yields a string of one rune`.

### 17. Cliente HTTP sem timeout e corpo sem `Close`

✅ `&http.Client{Timeout: 5 * time.Second}` e `defer resp.Body.Close()`. Status 404/500 **não** vem como `err`: confira `resp.StatusCode`.

### 18. Copiar uma struct que tem `Mutex`

```go
func (a Armazem) Total() int { // ❌ receptor por valor copia o Mutex
	a.mu.Lock()
	defer a.mu.Unlock()
	return len(a.itens)
}
```

✅ Receptor ponteiro. O `go vet` acusa: `passes lock by value`.

### 19. Rota `"/"` pega-tudo engolindo o 405

Descoberto nos testes do Projeto 2: com `mux.HandleFunc("/", responder404)`, uma requisição `PATCH /livros` (rota que existe, método errado) cai no `"/"` e vira **404** em vez de **405**. ✅ Não registre o `"/"`; veja `errosDeRotaEmJSON` no [Projeto 2](../../projetos/prontos/go-api-biblioteca/internal/api/api.go).

### 20. Função "tipo Printf" com formato que não é constante

No Projeto 1, a função `e.linha(formato string, args ...any)` repassa para `fmt.Sprintf`. O `go vet` percebeu que ela é um "wrapper de Printf" e acusou uma chamada `e.linha(strings.Repeat("=", 72))`:

```
non-constant format string in call to (*escritor).linha
```

Se o texto tivesse um `%`, ele seria interpretado como verbo. ✅ `e.linha("%s", strings.Repeat("=", 72))`. O mesmo vale para `fmt.Printf(mensagem)` e `fmt.Errorf(mensagem)`: use `fmt.Print(mensagem)` ou `errors.New(mensagem)`.

### 21. Esquecer o `Flush` do `bufio.Writer`

O final do arquivo fica no buffer e nunca é gravado. ✅ `defer w.Flush()` (e confira o erro dele em arquivos importantes).

### 22. `os.Exit` não roda os `defer`

```go
func main() {
	defer limpar() // ❌ nunca roda
	os.Exit(1)
}
```

✅ Faça o `main` chamar uma função que **devolve** o código e só então `os.Exit(executar())`, como o `cmd/analisador` do Projeto 1. (`log.Fatal` também chama `os.Exit`.)

---

## Receitas

### Variável de ambiente com valor padrão

```go
func valorOu(nome, padrao string) string {
	if v, ok := os.LookupEnv(nome); ok && v != "" {
		return v
	}
	return padrao
}

porta := valorOu("PORTA", "8080")
```

### Muitas opções: struct de configuração

Go não tem parâmetros opcionais. Para funções com várias opções, passe uma struct (o zero value de cada campo vira o padrão):

```go
type Opcoes struct {
	Workers     int           // 0 = número de CPUs
	LimiteLento time.Duration // 0 = 1 segundo
}

func Processar(ctx context.Context, arquivos []string, op Opcoes) (*Resultado, error) {
	if op.Workers == 0 {
		op.Workers = runtime.NumCPU()
	}
	// ...
}

Processar(ctx, arquivos, Opcoes{Workers: 4})
```

Bibliotecas públicas às vezes usam o padrão *functional options* (`servidor.Novo(servidor.ComPorta(8080), servidor.ComTimeout(5*time.Second))`), mais flexível e mais verboso.

### Injetar o relógio (e outras dependências)

```go
type Servico struct {
	agora func() time.Time
}

func NovoServico(agora func() time.Time) *Servico {
	if agora == nil {
		agora = time.Now
	}
	return &Servico{agora: agora}
}

// produção:  NovoServico(time.Now)
// teste:     NovoServico(func() time.Time { return time.Date(2026, 10, 1, 10, 0, 0, 0, time.UTC) })
```

O Projeto 2 testa "20 dias de atraso" em milissegundos assim. A mesma ideia vale para repositórios (interface), clientes HTTP (`*http.Client`), geradores de ID.

### `main` testável

```go
func main() {
	os.Exit(executar(os.Args[1:], os.Stdout, os.Stderr))
}

// Tudo o que o main faria, mas recebendo os argumentos e onde escrever.
func executar(args []string, saida, erros io.Writer) int {
	fs := flag.NewFlagSet("app", flag.ContinueOnError)
	fs.SetOutput(erros)
	// ... flags, validação, trabalho ...
	return 0
}
```

Nos testes, chame `executar` com um `bytes.Buffer` e confira a saída e o código. É o que o `cmd/analisador` do Projeto 1 faz.

### Tentar de novo com espera crescente (*retry com backoff*)

```go
func comRetentativas(ctx context.Context, tentativas int, f func() error) error {
	espera := 200 * time.Millisecond
	var err error
	for i := range tentativas {
		if err = f(); err == nil {
			return nil
		}
		if i == tentativas-1 {
			break
		}
		select {
		case <-time.After(espera):
			espera *= 2 // 200ms, 400ms, 800ms...
		case <-ctx.Done():
			return errors.Join(err, ctx.Err())
		}
	}
	return fmt.Errorf("desisti depois de %d tentativas: %w", tentativas, err)
}
```

### Fazer algo a cada intervalo

```go
ticker := time.NewTicker(30 * time.Second)
defer ticker.Stop()
for {
	select {
	case <-ticker.C:
		verificarFila()
	case <-ctx.Done():
		return
	}
}
```

### Medir quanto algo demorou

```go
inicio := time.Now()
processar()
slog.Info("processado", "duracao", time.Since(inicio))
```

### Números aleatórios: reproduzíveis ou seguros

```go
// Reproduzível (mesma semente = mesma sequência): simulações, dados de teste.
rnd := rand.New(rand.NewPCG(42, 0)) // math/rand/v2
rnd.IntN(100)

// Para segredo (token, senha temporária, ID de sessão): SEMPRE crypto/rand.
token := rand.Text() // crypto/rand, Go 1.24+: 26 caracteres aleatórios em base32
```

O gerador de logs do Projeto 1 usa a primeira forma (por isso `./executar.sh gerar` gera sempre os mesmos arquivos); o ID de requisição do Projeto 2, a segunda.

### Rodar um comando externo

```go
saida, err := exec.CommandContext(ctx, "git", "log", "--oneline", "-5").Output()
if err != nil {
	return fmt.Errorf("git log: %w", err)
}
fmt.Println(string(saida))
```

> ⚠️ Passe os argumentos separados, **nunca** monte uma string para um shell (`exec.Command("sh", "-c", "git log " + entradaDoUsuario)` é injeção de comando esperando para acontecer).

### Embutir arquivos no binário

```go
import "embed"

//go:embed templates/*.html
var templates embed.FS

//go:embed versao.txt
var versao string
```

### Conjunto (*set*)

```go
vistos := map[string]struct{}{}
vistos["a"] = struct{}{}
_, ja := vistos["a"]
```

---

## Erros de compilação traduzidos

| Mensagem | O que significa | Correção |
|---|---|---|
| `declared and not used: x` | Variável local sem uso | Use, remova ou troque por `_` |
| `"os" imported and not used` | Import sem uso | Remova (o editor faz sozinho ao salvar) |
| `missing return` | Algum caminho da função não tem `return` | Acrescente o `return` no fim |
| `cannot use x (variable of type int) as string value` | Tipo errado | Converta (`strconv.Itoa(x)`) |
| `invalid operation: a * b (mismatched types int and float64)` | Operação entre tipos diferentes | `float64(a) * b` |
| `undefined: X` | Nome não existe (ou é minúsculo de outro pacote) | Confira o nome e se ele é exportado |
| `x.metodo undefined (type T has no field or method metodo)` | Método/campo inexistente, ou minúsculo de outro pacote, ou variável escondendo um pacote | Confira a grafia e a pegadinha 3 |
| `syntax error: unexpected newline in composite literal; possibly missing comma or }` | Numa lista em várias linhas, faltou a vírgula depois do último item | Ponha a vírgula: `"b": 2,` antes da linha do `}` (é obrigatória quando o `}` está na linha de baixo) |
| `X does not implement Y (method M has pointer receiver)` | Só `*X` implementa a interface | Use `&X{}` |
| `import cycle not allowed` | Pacote A importa B que importa A | Mova o que é comum para um terceiro pacote, ou use uma interface |
| `cannot convert 9.99 (untyped float constant) to type int` | Constante que perderia informação na conversão | Use uma variável, ou `math.Round` |
| `non-constant format string in call to fmt.Printf` (vet) | Formato vindo de uma variável | `fmt.Printf("%s", texto)` |
| `assignment to entry in nil map` (em execução) | Map não inicializado | `make(map[K]V)` |
| `index out of range [5] with length 3` (em execução) | Índice além do tamanho | Confira `len` antes |
| `invalid memory address or nil pointer dereference` (em execução) | Usou um ponteiro `nil` | Confira o `err` antes de usar o resultado; inicialize |
| `all goroutines are asleep - deadlock!` (em execução) | Todas as goroutines esperando umas pelas outras | Revise quem envia, recebe e fecha cada canal |

---

## Ferramentas

| Ferramenta | Para quê |
|---|---|
| **gopls** | O "cérebro" do editor (autocompletar, renomear, ir para a definição). A extensão do VS Code instala |
| **golangci-lint** | Roda dezenas de linters de uma vez (`errcheck`, `staticcheck`, `govet`, `gosec`...). Padrão no CI das empresas |
| **staticcheck** | O linter mais respeitado, também incluso no golangci-lint |
| **govulncheck** | Procura vulnerabilidades conhecidas **no código que você realmente chama** das dependências |
| **dlv** (Delve) | Depurador: pontos de parada, inspecionar variáveis, goroutines. O VS Code usa por baixo |
| **pprof** (`go tool pprof`) | *Profiler* de CPU e memória: descobre onde o programa gasta tempo |
| `go tool trace` | Linha do tempo das goroutines, GC e bloqueios |
| **air** | Recompila e reinicia o servidor ao salvar (desenvolvimento) |
| **GoReleaser** | Gera binários para vários sistemas, pacotes e releases no GitHub |

## Bibliotecas populares

| Área | Bibliotecas |
|---|---|
| Web | `net/http` (padrão), chi, Gin, Echo |
| Banco de dados | `database/sql` (padrão), pgx (PostgreSQL), sqlc (gera Go a partir de SQL), GORM (ORM), goose / golang-migrate (migrações) |
| Configuração | `os.Getenv` (padrão), envconfig, Viper |
| CLI | `flag` (padrão), Cobra (usada por kubectl, gh, Hugo) |
| Logs | `log/slog` (padrão), zap, zerolog |
| Testes | `testing` (padrão), testify, go-cmp, testcontainers-go (bancos de verdade em Docker nos testes) |
| Mensageria | segmentio/kafka-go, nats.go, amqp091-go (RabbitMQ) |
| Observabilidade | OpenTelemetry, client_golang (Prometheus) |
| Concorrência | `golang.org/x/sync/errgroup`, `golang.org/x/time/rate` |
| Texto | `golang.org/x/text` (normalização Unicode, ordenação por idioma, formatação de números) |

> 💡 Os pacotes `golang.org/x/...` são mantidos pela equipe do Go, com regras de compatibilidade mais leves que a biblioteca padrão. São a primeira opção antes de bibliotecas de terceiros.

---

⬅️ Anterior: [11. Web e APIs com net/http](11-web-e-apis.md) · ➡️ Próximo: [13. Glossário, entrevista e próximos passos](13-glossario-e-entrevista.md)
