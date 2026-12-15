# 9. Concorrência

Concorrência é o ponto mais forte do Go, e também o que mais exige cuidado. Este capítulo vai das goroutines ao `context`, passando pelos padrões que aparecem nos dois mini projetos.

## Concorrência x paralelismo

| | Concorrência | Paralelismo |
|---|---|---|
| O que é | **Estruturar** o programa como várias tarefas independentes | **Executar** várias tarefas literalmente ao mesmo tempo |
| Precisa de vários núcleos? | Não | Sim |
| Exemplo | Um garçom atendendo 10 mesas, alternando entre elas | 10 garçons, cada um numa mesa |

Go facilita escrever código **concorrente**; se a máquina tiver vários núcleos, o runtime o executa **em paralelo** automaticamente.

---

## Goroutines

Uma goroutine é uma função rodando de forma independente. Basta um `go` na frente da chamada:

```go
go enviarEmail(pedido) // dispara e segue em frente, sem esperar
```

| | Thread do sistema | Goroutine |
|---|---|---|
| Memória inicial | ~1 MB de pilha | ~2 KB (cresce se precisar) |
| Criar 100 mil | Inviável na maioria das máquinas | Normal |
| Quem agenda | O sistema operacional | O **runtime do Go**, que distribui milhares de goroutines em poucas threads |

> ⚠️ Quando o `main` termina, o programa termina, **com todas as goroutines**, terminadas ou não. Você precisa **esperar** por elas.

### Esperando com `sync.WaitGroup`

```go
lojas := []string{"Loja A", "Mercado B", "Shop C", "Atacado D"}
precos := make([]int, len(lojas)) // cada goroutine escreve no SEU índice

var wg sync.WaitGroup
for i, loja := range lojas {
	wg.Go(func() { // Go 1.25+: faz o Add(1) e o Done() por você
		precos[i] = buscarPreco(loja) // cada chamada demora 100ms
	})
}
wg.Wait() // bloqueia até todas terminarem
```

```
sequencial : 400ms
concorrente: 100ms | preços: [6000 9000 6000 9000]
```

Quatro chamadas de 100 ms levam 100 ms em vez de 400 ms. É o caso mais comum no dia a dia: chamar várias APIs, ler vários arquivos, consultar vários bancos **ao mesmo tempo**.

Antes do Go 1.25, o mesmo código era escrito assim (você vai ver muito):

```go
for i, loja := range lojas {
	wg.Add(1)
	go func() {
		defer wg.Done()
		precos[i] = buscarPreco(loja)
	}()
}
```

> 💡 Escrever em **posições diferentes** do mesmo slice, como acima, é seguro. Escrever na **mesma** variável, ou fazer `append` no mesmo slice, a partir de várias goroutines, **não** é (veja Mutex, mais abaixo).

---

## Canais

Um canal é um "cano" por onde goroutines **mandam valores umas para as outras**, com segurança:

```go
mensagens := make(chan string) // canal de strings, sem buffer

go func() { mensagens <- "pong" }() // envia
msg := <-mensagens                  // recebe (espera até chegar algo)
```

| Operação | Sintaxe |
|---|---|
| Criar sem buffer | `ch := make(chan int)` |
| Criar com buffer de 3 | `ch := make(chan int, 3)` |
| Enviar | `ch <- v` |
| Receber | `v := <-ch` |
| Receber e saber se o canal fechou | `v, ok := <-ch` (`ok == false`: fechado e vazio) |
| Fechar | `close(ch)` |
| Ler até fechar | `for v := range ch { }` |
| Tipo "só envia" / "só recebe" | `chan<- int` / `<-chan int` (em parâmetros, para documentar e proteger) |

### Com buffer x sem buffer

| | Sem buffer: `make(chan T)` | Com buffer: `make(chan T, n)` |
|---|---|---|
| Envio | **Espera** alguém receber (é um ponto de encontro) | Só espera se o buffer estiver **cheio** |
| Recebimento | Espera alguém enviar | Só espera se o buffer estiver **vazio** |
| Uso típico | Sincronizar duas goroutines | Fila; desacoplar quem produz de quem consome |

### Regras de ouro

1. **Quem envia é quem fecha.** Fechar avisa "não vem mais nada". Nunca feche do lado de quem recebe.
2. Enviar num canal **fechado** dá `panic`. Fechar duas vezes também.
3. Receber de um canal fechado **não trava**: devolve o zero value na hora (por isso o `ok`).
4. Fechar é **opcional**: só é preciso quando alguém está esperando o fim (um `range`).
5. Um canal `nil` trava para sempre, tanto no envio quanto no recebimento.

### Produtor / consumidor

```go
pedidos := make(chan int)

go func() {
	defer close(pedidos) // o produtor fecha quando acabar
	for id := 101; id <= 104; id++ {
		pedidos <- id
	}
}()

for id := range pedidos { // o consumidor lê até o canal fechar
	fmt.Println("separando pedido", id)
}
```

### Deadlock

Se todas as goroutines ficarem esperando umas pelas outras, o runtime percebe e para o programa:

```go
ch := make(chan int)
ch <- 1 // ninguém vai receber...
```

```
fatal error: all goroutines are asleep - deadlock!
```

---

## `select`: esperar vários canais ao mesmo tempo

`select` é um `switch` para canais: espera o **primeiro** caso que ficar pronto.

```go
select {
case r := <-consultar(demora):
	fmt.Println("ok:", r)
case <-time.After(100 * time.Millisecond):
	fmt.Println("timeout: passou de 100ms")
}
```

```go
select {
case a := <-avisos:
	fmt.Println(a)
default: // sem default, ficaria parado esperando
	fmt.Println("nenhum aviso agora, seguindo em frente")
}
```

| Padrão | Para quê |
|---|---|
| `case <-time.After(d)` | Timeout |
| `default` | Tentar sem esperar (envio/recebimento não bloqueante) |
| `case <-ctx.Done()` | Desistir quando o `context` for cancelado (veja abaixo) |
| `for { select { ... } }` | Um laço que reage a vários eventos (mensagens, ticks de um `time.Ticker`, cancelamento) |

> ⚠️ Repare no `consultar` do exemplo: ele cria o canal com **buffer 1**. Se o timeout vencer, ninguém lê a resposta; sem buffer, a goroutine ficaria presa para sempre no envio (um *vazamento de goroutine*).

---

## Mutex, atomic e o detector de corrida

Uma **condição de corrida** (*data race*) acontece quando duas goroutines acessam a mesma variável ao mesmo tempo e pelo menos uma escreve. O resultado é imprevisível:

```go
contador := 0
var wg sync.WaitGroup
for range 100 {
	wg.Go(func() {
		for range 1_000 {
			contador++ // ❌ ler, somar e gravar não é uma operação só
		}
	})
}
wg.Wait()
fmt.Println(contador)
```

```
esperado 100000, deu 54920 (muda a cada execução)
esperado 100000, deu 48768 (muda a cada execução)
esperado 100000, deu 47927 (muda a cada execução)
```

O Go tem um **detector de corrida** embutido. Rode (ou teste) com `-race`:

```bash
go run -race ./ex09-concorrencia -corrida
```

```
==================
WARNING: DATA RACE
Read at 0x00c00019c048 by goroutine 8:
  main.demonstrarCorrida.func1()
      .../ex09-concorrencia/main.go:170 +0x38

Previous write at 0x00c00019c048 by goroutine 7:
  main.demonstrarCorrida.func1()
      .../ex09-concorrencia/main.go:170 +0x48
...
Found 2 data race(s)
exit status 66
```

Ele mostra **a linha** e **as duas goroutines** envolvidas. Use `go test -race ./...` sempre em código com concorrência (os dois mini projetos rodam todos os testes assim).

### As correções

```go
var mu sync.Mutex
mu.Lock()
contador++ // só uma goroutine por vez entre Lock e Unlock
mu.Unlock()

var atomico atomic.Int64
atomico.Add(1) // operação indivisível, sem lock (só para números e ponteiros)
```

| Ferramenta | Quando usar |
|---|---|
| `sync.Mutex` | Proteger um trecho que lê **e** escreve dados compartilhados |
| `sync.RWMutex` | Muitas leituras e poucas escritas: `RLock` permite várias leituras ao mesmo tempo; `Lock` é exclusivo (o repositório do Projeto 2 usa) |
| `sync/atomic` (`atomic.Int64`, `atomic.Bool`...) | Um contador ou uma flag |
| `sync.Once` / `sync.OnceValue` | Fazer algo **uma vez só** (ex.: carregar uma configuração na primeira chamada) |
| Canais | Passar a **posse** de um dado de uma goroutine para outra |

> 💡 O lema do Go: *"Não comunique compartilhando memória; compartilhe memória comunicando."* Em vez de várias goroutines mexendo no mesmo map com locks, prefira que **cada uma tenha o seu** e mande o resultado por um canal. Mas não é dogma: um `Mutex` em volta de um map é a solução certa muitas vezes.

Coloque o `Mutex` **junto** dos dados que ele protege, dentro da struct, e use `defer mu.Unlock()` logo depois do `Lock()` para não esquecer de liberar em algum `return`:

```go
type Armazem struct {
	mu      sync.Mutex
	tarefas map[int]Tarefa
}

func (a *Armazem) Buscar(id int) (Tarefa, bool) {
	a.mu.Lock()
	defer a.mu.Unlock()
	t, ok := a.tarefas[id]
	return t, ok
}
```

> ⚠️ Uma struct com `Mutex` **não pode ser copiada** (a cópia teria outro lock). Use sempre por ponteiro. O `go vet` avisa quando você copia sem querer.

---

## Pool de workers

Quando há **muitas** tarefas (mil arquivos, dez mil pedidos), uma goroutine por tarefa pode sobrecarregar o banco, a rede ou a memória. O padrão é um número **fixo** de *workers* consumindo uma fila:

```
                      ┌──▶ worker 1 ──┐
trabalhos (canal) ────┼──▶ worker 2 ──┼────▶ resultados (canal) ───▶ quem junta
                      └──▶ worker 3 ──┘
   fan-out                                       fan-in
```

```go
const numWorkers = 3
trabalhos := make(chan int)
resultados := make(chan resultado)

// 1) Fan-out: N workers disputam os trabalhos.
var wg sync.WaitGroup
for range numWorkers {
	wg.Go(func() {
		for p := range trabalhos { // cada worker pega o próximo pedido livre
			resultados <- resultado{p, calcularFrete(p)}
		}
	})
}

// 2) Quando todos os workers terminarem, fecha os resultados.
go func() {
	wg.Wait()
	close(resultados)
}()

// 3) Alimenta a fila (numa goroutine, para não travar quem lê os resultados).
go func() {
	defer close(trabalhos)
	for p := 1; p <= 8; p++ {
		trabalhos <- p
	}
}()

// 4) Fan-in: junta os resultados (que chegam fora de ordem).
for r := range resultados {
	todos = append(todos, r)
}
```

```
8 pedidos de 50ms com 3 workers: 150ms (sequencial seria 400ms)
```

O **Projeto 1** usa exatamente essa estrutura para ler arquivos de log, com um detalhe importante: cada worker tem o **seu próprio** acumulador de estatísticas (nenhum lock), e só a goroutine do fan-in junta os parciais. Com 4 workers, ele processa 1 milhão de linhas cerca de 2,9× mais rápido que com 1.

> 💡 Para o caso "rode N tarefas, pare na primeira que der erro e cancele as outras", existe o pacote `golang.org/x/sync/errgroup` (com `g.SetLimit(n)` para limitar quantas rodam ao mesmo tempo). É muito usado em produção.

---

## Context: prazos e cancelamento

Um `context.Context` carrega um **sinal de cancelamento** (e, opcionalmente, um prazo) através das chamadas. Quando o usuário fecha a página, aperta Ctrl+C ou um timeout vence, todo o trabalho ligado àquele context deve parar.

```go
ctx, cancel := context.WithTimeout(context.Background(), 150*time.Millisecond)
defer cancel() // SEMPRE: libera os recursos do context

etapas, err := processarRelatorio(ctx)
```

```go
func processarRelatorio(ctx context.Context) (int, error) {
	for etapa := 1; etapa <= 10; etapa++ {
		select {
		case <-ctx.Done(): // cancelaram ou o prazo venceu
			return etapa - 1, ctx.Err()
		case <-time.After(40 * time.Millisecond): // uma etapa de trabalho
		}
	}
	return 10, nil
}
```

```
prazo de 150ms: concluiu 3 de 10 etapas, erro: context deadline exceeded
cancelado    : concluiu 0 de 10 etapas, erro: context canceled
```

| Função | Cria um context que é cancelado... |
|---|---|
| `context.Background()` | Nunca (é a raiz, usada no `main` e nos testes) |
| `context.WithCancel(pai)` | Quando você chama `cancel()` |
| `context.WithTimeout(pai, d)` | Depois de `d` (ou no `cancel()`) |
| `context.WithDeadline(pai, t)` | No horário `t` |
| `signal.NotifyContext(pai, os.Interrupt)` | No Ctrl+C (Projetos 1 e 2) |
| `r.Context()` (num handler HTTP) | Quando o cliente desconecta ou a requisição termina |
| `t.Context()` (num teste, Go 1.24+) | Quando o teste termina |

### As regras do `context`

1. É sempre o **primeiro parâmetro**, chamado `ctx`: `func Buscar(ctx context.Context, id int)`.
2. **Passe adiante**: o handler recebe `r.Context()` e entrega para o serviço, que entrega para o banco. Assim, um cliente que desiste cancela a consulta lá no fundo.
3. Cancelar o pai cancela **todos os filhos**.
4. Quem cria com `WithCancel`/`WithTimeout` chama o `cancel` (normalmente com `defer`).
5. `ctx.Err()` diz **por que** acabou: `context.Canceled` ou `context.DeadlineExceeded`.
6. `context.WithValue` existe para dados **da requisição** (como o ID de rastreamento do Projeto 2), não para passar parâmetros normais.

---

## Para não se perder

| Problema | Sintoma | Prevenção |
|---|---|---|
| Condição de corrida | Resultados que mudam a cada execução; `fatal error: concurrent map writes` | `go test -race`; Mutex; cada goroutine com seus dados |
| Deadlock | `all goroutines are asleep - deadlock!` | Saber quem envia, quem recebe e quem fecha cada canal |
| Vazamento de goroutine | O uso de memória só cresce | Toda goroutine precisa de um jeito de **terminar**: canal fechado, `ctx.Done()`, buffer para a resposta que ninguém vai ler |
| Goroutine sem limite | Banco ou API externa sobrecarregados | Pool de workers ou `errgroup.SetLimit` |
| `panic` numa goroutine | O programa inteiro cai | `recover` dentro da própria goroutine, se ela pode falhar |

> 💡 Para testar código que depende de tempo (timeouts, tickers) sem esperar de verdade, o Go 1.25 trouxe o pacote **`testing/synctest`**: dentro de uma "bolha", o relógio avança instantaneamente quando todas as goroutines estão esperando.

---

## Programa de exemplo

Arquivo: [exemplos/ex09-concorrencia/main.go](exemplos/ex09-concorrencia/main.go)

```bash
./rodar.sh ex09-concorrencia
```

```
=== 1. GOROUTINES + WAITGROUP ===
sequencial : 400ms
concorrente: 100ms | preços: [6000 9000 6000 9000]

=== 2. CANAIS ===
recebido: pong
buffer: len = 2 cap = 3
lido da fila: 10
lido da fila: 20
canal fechado devolve zero value: 0 ok = false

=== 3. PRODUTOR / CONSUMIDOR ===
separando pedido 101
separando pedido 102
separando pedido 103
separando pedido 104
pedidos separados: 4

=== 4. SELECT (TIMEOUT E NÃO BLOQUEAR) ===
ok: resposta em 30ms
timeout: a consulta de 300ms passou de 100ms
nenhum aviso agora, seguindo em frente

=== 5. MUTEX E ATOMIC ===
com Mutex : 1000
com atomic: 1000

=== 6. POOL DE WORKERS ===
  pedido 1: frete 1037
  pedido 2: frete 1074
  pedido 3: frete 1111
  pedido 4: frete 1148
  pedido 5: frete 1185
  pedido 6: frete 1222
  pedido 7: frete 1259
  pedido 8: frete 1296
8 pedidos de 50ms com 3 workers: 150ms (sequencial seria 400ms)

=== 7. CONTEXT: PRAZO E CANCELAMENTO ===
prazo de 150ms: concluiu 3 de 10 etapas, erro: context deadline exceeded
cancelado    : concluiu 0 de 10 etapas, erro: context canceled
```

Os tempos são arredondados para 50 ms no programa (`d.Round(50 * time.Millisecond)`), para a saída não mudar a cada execução. E a demonstração da corrida fica atrás da flag `-corrida`, para que a execução normal passe limpa no `-race`.

---

## Exercícios

1. O que acontece com as goroutines quando o `main` termina?
2. O que este código imprime? Ele termina?
   ```go
   ch := make(chan int, 2)
   ch <- 1
   ch <- 2
   ch <- 3
   fmt.Println(<-ch)
   ```
3. Escreva `buscarTodos(urls []string) []int` que simula buscar cada URL (`time.Sleep(100 * time.Millisecond)` e devolve `len(url)`) **em paralelo** e devolve os resultados **na mesma ordem** das URLs.
4. Por que o `append` abaixo é um bug? Corrija de dois jeitos.
   ```go
   var resultados []int
   var wg sync.WaitGroup
   for i := range 10 {
   	wg.Go(func() { resultados = append(resultados, i*i) })
   }
   wg.Wait()
   ```
5. Escreva uma função `comTimeout(d time.Duration, f func() int) (int, error)` que devolva erro se `f` demorar mais que `d`.
6. No pool de workers do `ex09`, por que o `close(resultados)` fica numa goroutine separada, depois do `wg.Wait()`? O que aconteceria se ele ficasse no `main`, logo antes do `for r := range resultados`?
7. Modifique `processarRelatorio` para receber o número de etapas e use `context.WithCancel` para cancelar depois que a etapa 5 terminar (de outra goroutine).

<details>
<summary>Ver respostas</summary>

1. Morrem junto: quando o `main` retorna, o programa termina sem esperar nenhuma goroutine. Por isso se usa `WaitGroup`, canais ou `errgroup` para esperar.
2. Não termina: o buffer tem 2 lugares, o terceiro envio (`ch <- 3`) espera alguém receber, e ninguém vai receber. Como não há outra goroutine, o runtime acusa `fatal error: all goroutines are asleep - deadlock!`.
3. ```go
   func buscarTodos(urls []string) []int {
   	resultados := make([]int, len(urls)) // um lugar para cada
   	var wg sync.WaitGroup
   	for i, u := range urls {
   		wg.Go(func() {
   			time.Sleep(100 * time.Millisecond)
   			resultados[i] = len(u) // índice próprio: sem corrida
   		})
   	}
   	wg.Wait()
   	return resultados
   }
   ```
4. Várias goroutines fazem `append` na **mesma** variável ao mesmo tempo: é uma condição de corrida (itens somem; o `-race` acusa). Correção 1: proteger com `sync.Mutex` (`mu.Lock(); resultados = append(...); mu.Unlock()`). Correção 2: criar `resultados := make([]int, 10)` e cada goroutine escrever em `resultados[i]`.
5. ```go
   func comTimeout(d time.Duration, f func() int) (int, error) {
   	ch := make(chan int, 1) // buffer: a goroutine não fica presa se o timeout vencer
   	go func() { ch <- f() }()
   	select {
   	case v := <-ch:
   		return v, nil
   	case <-time.After(d):
   		return 0, fmt.Errorf("passou de %v", d)
   	}
   }
   ```
6. Porque `resultados` só pode ser fechado depois que **todos** os workers pararam de enviar (senão, panic por enviar em canal fechado). Se o `wg.Wait()` + `close` ficassem no `main` antes do `range`, seria deadlock: os workers estariam travados tentando enviar resultados que ninguém lê, e o `main` estaria travado esperando os workers.
7. ```go
   ctx, cancel := context.WithCancel(context.Background())
   defer cancel()
   go func() {
   	time.Sleep(5*40*time.Millisecond + 20*time.Millisecond) // um pouco depois da 5ª etapa
   	cancel()
   }()
   etapas, err := processarRelatorio(ctx) // 5, context canceled
   ```

</details>

---

⬅️ Anterior: [8. Pacotes, módulos e testes](08-pacotes-modulos-testes.md) · ➡️ Próximo: [10. Generics, arquivos, JSON e datas](10-generics-arquivos-json.md)
