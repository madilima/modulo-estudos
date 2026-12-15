// Exemplo 9: concorrência com goroutines, canais, select, sync e context.
//
// Rode com:  go run ./ex09-concorrencia
//
// Para ver o detector de corrida (race detector) encontrar um bug:
//
//	go run -race ./ex09-concorrencia -corrida
package main

import (
	"context"
	"flag"
	"fmt"
	"slices"
	"sync"
	"sync/atomic"
	"time"
)

func main() {
	corrida := flag.Bool("corrida", false, "roda só a demonstração de condição de corrida")
	flag.Parse()
	if *corrida {
		demonstrarCorrida()
		return
	}

	sequencialVsConcorrente()
	canais()
	produtorConsumidor()
	selecionar()
	protegerDados()
	poolDeWorkers()
	cancelarComContext()
}

// aproximado arredonda a duração para o texto não mudar a cada execução.
func aproximado(d time.Duration) time.Duration {
	return d.Round(50 * time.Millisecond)
}

// buscarPreco simula uma chamada a uma API externa que demora 100ms.
func buscarPreco(loja string) int {
	time.Sleep(100 * time.Millisecond)
	return len(loja) * 1_000 // um "preço" qualquer
}

func sequencialVsConcorrente() {
	fmt.Println("=== 1. GOROUTINES + WAITGROUP ===")
	lojas := []string{"Loja A", "Mercado B", "Shop C", "Atacado D"}

	inicio := time.Now()
	for _, l := range lojas {
		buscarPreco(l)
	}
	fmt.Println("sequencial :", aproximado(time.Since(inicio)))

	inicio = time.Now()
	precos := make([]int, len(lojas)) // cada goroutine escreve no SEU índice
	var wg sync.WaitGroup
	for i, l := range lojas {
		wg.Go(func() { // Go 1.25+: faz o Add(1) e o Done() por você
			precos[i] = buscarPreco(l)
		})
	}
	wg.Wait() // espera todas terminarem
	fmt.Println("concorrente:", aproximado(time.Since(inicio)), "| preços:", precos)
}

func canais() {
	fmt.Println("\n=== 2. CANAIS ===")

	// Sem buffer: quem envia espera alguém receber (ponto de encontro).
	mensagens := make(chan string)
	go func() { mensagens <- "pong" }()
	fmt.Println("recebido:", <-mensagens)

	// Com buffer: aceita até 3 envios sem ninguém receber.
	fila := make(chan int, 3)
	fila <- 10
	fila <- 20
	fmt.Println("buffer: len =", len(fila), "cap =", cap(fila))
	close(fila) // "não vou mandar mais nada"

	for v := range fila { // range lê até o canal fechar e esvaziar
		fmt.Println("lido da fila:", v)
	}
	v, ok := <-fila
	fmt.Println("canal fechado devolve zero value:", v, "ok =", ok)
}

func produtorConsumidor() {
	fmt.Println("\n=== 3. PRODUTOR / CONSUMIDOR ===")

	pedidos := make(chan int)
	go func() {
		defer close(pedidos) // quem ENVIA é quem fecha
		for id := 101; id <= 104; id++ {
			pedidos <- id
		}
	}()

	total := 0
	for id := range pedidos {
		fmt.Println("separando pedido", id)
		total++
	}
	fmt.Println("pedidos separados:", total)
}

func consultar(demora time.Duration) <-chan string { // canal só de leitura
	resposta := make(chan string, 1) // buffer 1: a goroutine não fica presa se ninguém ler
	go func() {
		time.Sleep(demora)
		resposta <- fmt.Sprintf("resposta em %v", demora)
	}()
	return resposta
}

func selecionar() {
	fmt.Println("\n=== 4. SELECT (TIMEOUT E NÃO BLOQUEAR) ===")

	for _, demora := range []time.Duration{30 * time.Millisecond, 300 * time.Millisecond} {
		select { // espera o PRIMEIRO caso que ficar pronto
		case r := <-consultar(demora):
			fmt.Println("ok:", r)
		case <-time.After(100 * time.Millisecond):
			fmt.Printf("timeout: a consulta de %v passou de 100ms\n", demora)
		}
	}

	avisos := make(chan string)
	select {
	case a := <-avisos:
		fmt.Println(a)
	default: // sem default, ficaria parado aqui para sempre
		fmt.Println("nenhum aviso agora, seguindo em frente")
	}
}

func protegerDados() {
	fmt.Println("\n=== 5. MUTEX E ATOMIC ===")

	var (
		mu       sync.Mutex
		contador int
		atomico  atomic.Int64
		wg       sync.WaitGroup
	)
	for range 1_000 {
		wg.Go(func() {
			mu.Lock()
			contador++ // só uma goroutine por vez aqui dentro
			mu.Unlock()

			atomico.Add(1) // operação indivisível, sem lock
		})
	}
	wg.Wait()
	fmt.Println("com Mutex :", contador)
	fmt.Println("com atomic:", atomico.Load())
}

func demonstrarCorrida() {
	contador := 0
	var wg sync.WaitGroup
	for range 100 {
		wg.Go(func() {
			for range 1_000 {
				contador++ // ❌ várias goroutines lendo e escrevendo ao mesmo tempo
			}
		})
	}
	wg.Wait()
	fmt.Println("esperado 100000, deu", contador, "(muda a cada execução)")
}

type resultado struct {
	pedido int
	frete  int
}

func calcularFrete(pedido int) int {
	time.Sleep(50 * time.Millisecond) // simula um trabalho de 50ms
	return 1_000 + pedido*37%500
}

func poolDeWorkers() {
	fmt.Println("\n=== 6. POOL DE WORKERS ===")

	const numWorkers = 3
	trabalhos := make(chan int)
	resultados := make(chan resultado)

	var wg sync.WaitGroup
	for range numWorkers {
		wg.Go(func() {
			for p := range trabalhos { // cada worker pega o próximo pedido livre
				resultados <- resultado{p, calcularFrete(p)}
			}
		})
	}

	// Quando todos os workers terminarem, fecha os resultados.
	go func() {
		wg.Wait()
		close(resultados)
	}()

	inicio := time.Now()
	go func() {
		defer close(trabalhos)
		for p := 1; p <= 8; p++ {
			trabalhos <- p
		}
	}()

	var todos []resultado
	for r := range resultados {
		todos = append(todos, r)
	}
	// Os resultados chegam fora de ordem: ordene para exibir.
	slices.SortFunc(todos, func(a, b resultado) int { return a.pedido - b.pedido })
	for _, r := range todos {
		fmt.Printf("  pedido %d: frete %d\n", r.pedido, r.frete)
	}
	fmt.Printf("8 pedidos de 50ms com %d workers: %v (sequencial seria 400ms)\n",
		numWorkers, aproximado(time.Since(inicio)))
}

// processarRelatorio faz 10 etapas de 40ms, mas desiste se o ctx for cancelado.
func processarRelatorio(ctx context.Context) (int, error) {
	for etapa := 1; etapa <= 10; etapa++ {
		select {
		case <-ctx.Done():
			return etapa - 1, ctx.Err()
		case <-time.After(40 * time.Millisecond):
		}
	}
	return 10, nil
}

func cancelarComContext() {
	fmt.Println("\n=== 7. CONTEXT: PRAZO E CANCELAMENTO ===")

	ctx, cancel := context.WithTimeout(context.Background(), 150*time.Millisecond)
	defer cancel() // sempre libere os recursos do context

	etapas, err := processarRelatorio(ctx)
	fmt.Printf("prazo de 150ms: concluiu %d de 10 etapas, erro: %v\n", etapas, err)

	ctx2, cancel2 := context.WithCancel(context.Background())
	cancel2() // cancelado antes mesmo de começar (ex.: o usuário fechou a página)
	etapas, err = processarRelatorio(ctx2)
	fmt.Printf("cancelado    : concluiu %d de 10 etapas, erro: %v\n", etapas, err)
}
