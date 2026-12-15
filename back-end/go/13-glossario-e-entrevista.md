# 13. Glossário, perguntas de entrevista e próximos passos

## Glossário

| Termo | Significado |
|---|---|
| **any** | Apelido de `interface{}`: a interface vazia, que todo tipo implementa |
| **Benchmark** | Função `BenchmarkX(b *testing.B)` que mede desempenho (`go test -bench`) |
| **Binário estático** | Executável que já contém tudo o que precisa; o que o `go build` gera |
| **Buffer (canal com)** | `make(chan T, n)`: aceita `n` envios sem ninguém receber |
| **Canal** (*channel*) | Meio de comunicação tipado entre goroutines (`chan T`) |
| **Closure** | Função anônima que "captura" variáveis de onde foi criada |
| **comma ok** | O padrão `v, ok := ...` em maps, type assertions e canais |
| **comparable** | Restrição de generics: tipos que aceitam `==` |
| **Composição** / **embedding** | Embutir um tipo em outro, promovendo seus campos e métodos (o substituto da herança) |
| **Constraint** | Restrição de um parâmetro de tipo (`any`, `comparable`, `cmp.Ordered`, uniões com `~`) |
| **context** | Valor que carrega cancelamento, prazo e dados da requisição através das chamadas |
| **Cross-compilation** | Compilar para outro sistema/processador com `GOOS`/`GOARCH` |
| **Data race** | Duas goroutines acessando a mesma memória ao mesmo tempo, pelo menos uma escrevendo |
| **Deadlock** | Todas as goroutines esperando umas pelas outras para sempre |
| **defer** | Agenda uma chamada para quando a função retornar |
| **DTO** | *Data Transfer Object*: struct que define o formato de entrada/saída (ex.: o JSON da API) |
| **Early return** | Tratar os erros primeiro e retornar, deixando o caminho feliz sem aninhamento |
| **Erro sentinela** | Valor de erro fixo, comparado com `errors.Is` (`io.EOF`, `ErrNaoEncontrado`) |
| **errors.Join** | Junta vários erros num só |
| **Example** | Função `ExampleX()` com `// Output:`: documentação que o `go test` confere |
| **Exportado** | Nome que começa com maiúscula: visível fora do pacote |
| **Fan-out / fan-in** | Distribuir trabalho entre várias goroutines / juntar os resultados num canal |
| **Fuzzing** | Teste com entradas geradas automaticamente (`FuzzX`, `go test -fuzz`) |
| **GC** (*garbage collector*) | Coletor de lixo: libera a memória que não é mais usada |
| **Generics** | Funções e tipos com parâmetros de tipo (`func F[T any]`) |
| **go.mod / go.sum** | Declaração do módulo e dependências / hashes que garantem as mesmas versões |
| **gofmt** | O formatador oficial |
| **Gopher** | O mascote; também quem programa em Go |
| **gopls** | O servidor de linguagem do Go, usado pelos editores |
| **Goroutine** | Função executando de forma concorrente, gerenciada pelo runtime do Go |
| **GOMAXPROCS** | Quantas threads executam código Go ao mesmo tempo (padrão: número de CPUs disponíveis) |
| **Graceful shutdown** | Desligar o servidor terminando as requisições em andamento (`srv.Shutdown`) |
| **Handler** | O que atende uma requisição HTTP (`http.Handler`, `http.HandlerFunc`) |
| **httptest** | Pacote para testar handlers e clientes HTTP sem rede real |
| **internal/** | Pasta cujos pacotes só o próprio módulo pode importar |
| **iota** | Contador automático dentro de um bloco `const` |
| **Iterador** | Função `iter.Seq[T]` que entrega valores a um `for range` (Go 1.23+) |
| **Interface** | Conjunto de métodos; implementada implicitamente |
| **Middleware** | Handler que embrulha outro, acrescentando comportamento (log, autenticação...) |
| **Módulo** | Coleção de pacotes com um `go.mod`; a unidade de versionamento |
| **Mutex** | Trava de exclusão mútua (`sync.Mutex`) |
| **nil** | Zero value de ponteiros, slices, maps, canais, funções e interfaces |
| **Pacote** | Uma pasta de arquivos `.go` com o mesmo `package` |
| **panic / recover** | Interrupção por erro grave / captura de um panic dentro de um `defer` |
| **Ponteiro** | Valor que guarda um endereço (`*T`; `&x` pega o endereço) |
| **Race detector** | Ferramenta que encontra data races (`-race`) |
| **Receptor** (*receiver*) | O "dono" de um método: `func (c *Conta) Sacar()` |
| **Rune** | Um caractere Unicode (`int32`) |
| **select** | Espera o primeiro de vários canais ficar pronto |
| **Shadowing** | Uma declaração interna que esconde outra de mesmo nome |
| **Slice** | Visão sobre um array: ponteiro + tamanho + capacidade |
| **slog** | O pacote de logs estruturados da biblioteca padrão (`log/slog`) |
| **Struct tag** | Metadado entre crases num campo (`json:"nome"`) |
| **Table-driven test** | Teste com uma lista de casos e um laço |
| **Toolchain** | A versão do Go; o comando `go` baixa a exigida pelo `go.mod` |
| **Type assertion** | `v, ok := i.(T)`: recuperar o tipo concreto de uma interface |
| **Type switch** | `switch v := i.(type)`: escolher pelo tipo concreto |
| **Variádica** | Função com `...T` no último parâmetro |
| **WaitGroup** | Espera um grupo de goroutines terminar (`sync.WaitGroup`) |
| **Worker pool** | Número fixo de goroutines consumindo uma fila de tarefas |
| **Zero value** | O valor inicial de cada tipo (`0`, `""`, `false`, `nil`) |

---

## Perguntas comuns em entrevista (com respostas)

Tente responder em voz alta antes de abrir a resposta.

<details>
<summary><b>1. Quais as principais características do Go? Por que escolher Go para um backend?</b></summary>

Compilada para binário nativo (deploy = copiar um arquivo), tipagem estática com inferência, garbage collector, concorrência com goroutines e canais, sintaxe pequena e formatação única (`gofmt`), biblioteca padrão forte (HTTP, JSON, crypto, testes) e ferramentas oficiais (`go test`, `go vet`, `-race`, `pprof`). Para backend: bom desempenho com pouca memória, muitas conexões simultâneas com facilidade, imagens Docker pequenas, compilação rápida e código fácil de manter por equipes grandes.

</details>

<details>
<summary><b>2. Qual a diferença entre goroutine e thread?</b></summary>

Uma thread é do sistema operacional: pilha de ~1 MB, criação e troca de contexto caras. Uma goroutine é do runtime do Go: começa com ~2 KB de pilha (cresce conforme a necessidade), é barata de criar (centenas de milhares são viáveis) e o *scheduler* do Go distribui as goroutines entre poucas threads (modelo M:N), trocando entre elas quando uma bloqueia em I/O, canal ou lock.

</details>

<details>
<summary><b>3. Canal com e sem buffer: qual a diferença?</b></summary>

Sem buffer (`make(chan T)`): o envio só termina quando alguém recebe; é um ponto de sincronização. Com buffer (`make(chan T, n)`): o envio só bloqueia quando o buffer está cheio, e o recebimento quando está vazio; desacopla produtor e consumidor. Buffer não é solução para deadlock: só adia o problema se o consumo for menor que a produção.

</details>

<details>
<summary><b>4. O que é uma data race? Como encontrar e evitar?</b></summary>

Duas goroutines acessando a mesma memória ao mesmo tempo, com pelo menos uma escrevendo, sem sincronização. O resultado é imprevisível e pode corromper dados. Encontra-se com o detector de corrida (`go test -race`, `go run -race`). Evita-se com `sync.Mutex`/`RWMutex`, operações `sync/atomic`, ou desenhando para que cada goroutine tenha seus dados e comunique por canais.

</details>

<details>
<summary><b>5. Como o Go trata erros? Qual a diferença entre <code>errors.Is</code> e <code>errors.As</code>?</b></summary>

Erros são valores do tipo `error` devolvidos como último retorno; quem chama confere `if err != nil`. Embrulha-se com `fmt.Errorf("contexto: %w", err)` para acrescentar contexto sem perder o original. `errors.Is(err, alvo)` procura um **valor** específico na cadeia (erros sentinela como `io.EOF`). `errors.As(err, &alvo)` procura um **tipo** e preenche a variável, para acessar dados do erro (no Go 1.26+, `errors.AsType[T](err)` faz o mesmo sem declarar a variável).

</details>

<details>
<summary><b>6. Quando usar <code>panic</code>?</b></summary>

Só para situações que indicam bug ou estado impossível: configuração obrigatória ausente na inicialização, `regexp.MustCompile` com padrão fixo, um invariante violado. Erros esperados (entrada inválida, arquivo ausente, timeout) devem ser `error`. `recover` (dentro de `defer`) é usado nas bordas, como em middlewares HTTP, para que um bug em uma requisição não derrube o servidor. Um panic numa goroutine sem `recover` derruba o programa inteiro.

</details>

<details>
<summary><b>7. Como funcionam as interfaces em Go? O que significa "implementação implícita"?</b></summary>

Uma interface é um conjunto de métodos. Qualquer tipo que tenha esses métodos a implementa, sem declarar `implements`. Isso permite definir interfaces no pacote de **quem usa** (inclusive para tipos de terceiros) e manter interfaces pequenas (`io.Reader`, `io.Writer`). Regra prática: "aceite interfaces, devolva structs".

</details>

<details>
<summary><b>8. Explique o que é um slice e o que acontece num <code>append</code>.</b></summary>

Um slice é um descritor com três campos: ponteiro para um array, tamanho (`len`) e capacidade (`cap`). `append` grava no array se houver capacidade; se não houver, aloca um array maior (cerca do dobro para slices pequenos), copia os elementos e devolve um slice novo. Por isso sempre se usa `s = append(s, x)`, e fatias de um mesmo slice podem compartilhar memória (um `append` numa fatia pode sobrescrever o original).

</details>

<details>
<summary><b>9. Receptor por valor ou por ponteiro: como escolher?</b></summary>

Ponteiro quando o método altera o receptor, quando a struct é grande (evita cópia) ou quando contém algo que não pode ser copiado (`sync.Mutex`). Valor quando é pequena, imutável e o método só lê. Por consistência, se um método do tipo precisa de ponteiro, todos usam ponteiro. Lembre: com receptor ponteiro, só `*T` implementa a interface.

</details>

<details>
<summary><b>10. Por que uma interface pode não ser <code>nil</code> mesmo guardando um ponteiro <code>nil</code>?</b></summary>

Uma interface é um par (tipo, valor). Ela só é `nil` quando os **dois** são nil. Guardar um `*MeuErro(nil)` numa variável `error` deixa o tipo preenchido, então `err != nil` é verdadeiro. Por isso funções devem devolver `nil` literal quando não há erro, e não uma variável de tipo concreto que está nil.

</details>

<details>
<summary><b>11. O que é <code>context.Context</code> e por que ele é o primeiro parâmetro?</b></summary>

Carrega sinal de cancelamento, prazo (*deadline*) e valores da requisição através das camadas. Quando o cliente HTTP desconecta, o prazo vence ou alguém chama `cancel()`, tudo que recebeu aquele contexto (consultas ao banco, chamadas HTTP, goroutines) deve parar, verificando `ctx.Done()`. Ser o primeiro parâmetro (`ctx`) é convenção, para que seja sempre passado adiante. Quem cria com `WithCancel`/`WithTimeout` deve chamar o `cancel`.

</details>

<details>
<summary><b>12. Como você faria um servidor desligar sem perder requisições?</b></summary>

Capturo `SIGINT`/`SIGTERM` com `signal.NotifyContext`, rodo `ListenAndServe` numa goroutine e, quando o contexto é cancelado, chamo `srv.Shutdown(ctx)` com um prazo (ex.: 10s). O `Shutdown` para de aceitar conexões novas e espera as requisições em andamento terminarem. `ListenAndServe` então devolve `http.ErrServerClosed`, que não é tratado como erro.

</details>

<details>
<summary><b>13. O que é um worker pool e quando usar?</b></summary>

Um número fixo de goroutines consumindo tarefas de um canal e enviando resultados para outro (fan-out/fan-in), com um `WaitGroup` para fechar o canal de resultados quando todos terminam. Usa-se quando há muitas tarefas e é preciso **limitar a concorrência**: não sobrecarregar banco, API externa, CPU ou memória. Alternativa pronta: `errgroup` com `SetLimit`.

</details>

<details>
<summary><b>14. O que acontece se você escrever num map de várias goroutines?</b></summary>

Maps não são seguros para uso concorrente. O runtime detecta escritas simultâneas e encerra o programa com `fatal error: concurrent map writes` (não é recuperável com `recover`). Solução: `sync.Mutex`/`RWMutex` em volta do map, `sync.Map` (para casos específicos, como caches com muitas leituras), ou um map por goroutine juntado no final.

</details>

<details>
<summary><b>15. Como se testa em Go? O que é um teste orientado a tabela?</b></summary>

Arquivos `_test.go` com funções `TestX(t *testing.T)`, rodados com `go test`. Teste de tabela: uma lista de structs com entradas e saídas esperadas e um laço que roda cada caso com `t.Run(nome, ...)`; acrescentar um caso é acrescentar uma linha. Além disso: benchmarks (`b.Loop()`), fuzzing (`FuzzX`), *Examples* que conferem a saída, `httptest` para HTTP, `t.TempDir`/`t.Setenv` para isolar o ambiente e `-race` e `-cover`.

</details>

<details>
<summary><b>16. O que são generics em Go e quando você evitaria usá-los?</b></summary>

Parâmetros de tipo em funções e tipos (`func Map[T, U any]`, `type Pilha[T any]`), com restrições como `comparable` e `cmp.Ordered`. Úteis para estruturas de dados e funções sobre coleções. Evito quando uma interface resolve (comportamento diferente por tipo), quando só existe um tipo concreto, ou quando o código fica mais difícil de ler. Métodos não podem ter parâmetros de tipo próprios.

</details>

<details>
<summary><b>17. Como você organizaria um serviço Go?</b></summary>

`cmd/<app>/main.go` fino (configuração, montagem das dependências, servidor), e o código em `internal/` dividido por responsabilidade: domínio (tipos e regras, sem saber de HTTP ou banco), adaptadores de armazenamento (implementando uma interface definida pelo domínio) e a camada HTTP (rotas, DTOs, tradução de erros para status). Dependências injetadas por construtores (`NovoServico(repo, relogio, cfg)`), o que facilita os testes. É a estrutura do Projeto 2.

</details>

<details>
<summary><b>18. Qual a diferença entre <code>make</code> e <code>new</code>?</b></summary>

`make` cria e **inicializa** slices, maps e canais (que precisam de estrutura interna), devolvendo o próprio valor: `make([]int, 0, 10)`, `make(map[string]int)`, `make(chan int, 5)`. `new(T)` aloca um `T` com zero value e devolve um **ponteiro** `*T`; na prática se usa mais `&T{...}`. No Go 1.26+, `new` também aceita uma expressão: `new(42)` é um `*int` apontando para 42.

</details>

<details>
<summary><b>19. Em que ordem executam vários <code>defer</code>? Quando os argumentos são avaliados?</b></summary>

Em ordem inversa (pilha: o último agendado roda primeiro), quando a função retorna, inclusive por panic. Os argumentos da chamada adiada são avaliados **no momento do `defer`**, não na execução: `x := 1; defer fmt.Println(x); x = 2` imprime 1. Um `defer` com closure lê o valor na hora de executar e pode alterar retornos nomeados.

</details>

<details>
<summary><b>20. Como você investigaria um serviço Go lento ou consumindo muita memória?</b></summary>

Primeiro métricas e logs (latência por rota, p95/p99, como no Projeto 1). Depois *profiling*: importar `net/http/pprof` (num servidor interno, não público) e usar `go tool pprof` para CPU, heap, goroutines e bloqueios; `go tool trace` para ver a linha do tempo. Suspeitos comuns: alocações em laço (pré-alocar com `make`), goroutines vazando (contagem só sobe), locks disputados, consultas ao banco sem índice, falta de timeouts. Benchmarks com `-benchmem` para comparar soluções.

</details>

---

## Próximos passos

### Pratique

1. Faça os **desafios** dos dois mini projetos: [Projeto 1](../../projetos/prontos/go-analisador-logs/README.md#desafios-para-evoluir-o-projeto) (formatos novos, histograma de latência, modo "tail") e [Projeto 2](../../projetos/prontos/go-api-biblioteca/README.md#desafios-para-evoluir-o-projeto) (PostgreSQL, reservas, Docker).
2. Reescreva em Go um projeto que você já fez em outra linguagem (a API do curso de JavaScript, um script Python de análise de dados).
3. Escreva uma CLI útil para o seu dia a dia com `flag` (ou Cobra): renomear arquivos em lote, consultar uma API, converter CSV em JSON.
4. Coloque a API do Projeto 2 num container (`Dockerfile` multi-stage) e num Kubernetes local (kind, minikube).

### Leia

| Recurso | O que é |
|---|---|
| [Tour of Go](https://go.dev/tour/) | O tutorial interativo oficial (tem versão em português) |
| [Effective Go](https://go.dev/doc/effective_go) | Como escrever Go "do jeito Go" |
| [Go by Example](https://gobyexample.com/) | Exemplos curtos de cada recurso |
| [Learn Go with Tests](https://quii.gitbook.io/learn-go-with-tests) | Aprenda Go escrevendo os testes primeiro (TDD) |
| [Documentação da biblioteca padrão](https://pkg.go.dev/std) | A referência que você vai abrir todo dia |
| [Go Code Review Comments](https://go.dev/wiki/CodeReviewComments) | O que revisores de código Go costumam apontar |
| [Notas das versões](https://go.dev/doc/devel/release) | O que mudou em cada versão |
| *The Go Programming Language*, Donovan e Kernighan | O livro clássico (anterior aos generics, mas a base continua igual) |
| *Let's Go*, Alex Edwards | Aplicações web com a biblioteca padrão, passo a passo |
| *100 Go Mistakes and How to Avoid Them*, Teiva Harsanyi | Os erros mais comuns, explicados |
| *Concurrency in Go*, Katherine Cox-Buday | Concorrência a fundo |

### Ferramentas para adotar já

- `golangci-lint` no editor e no CI.
- `go test -race ./...` em todo projeto com concorrência.
- `govulncheck ./...` antes de cada release.

---

⬅️ Anterior: [12. Coisas úteis](12-coisas-uteis.md) · 🏠 [Índice](README.md)
