// Exemplo 10: generics (tipos parametrizados) e iteradores.
//
// Rode com:  go run ./ex10-generics
package main

import (
	"cmp"
	"fmt"
	"iter"
	"maps"
	"slices"
	"strings"
)

// ---------- Funções genéricas ----------

// Mapear transforma cada elemento de []T em U.
func Mapear[T, U any](itens []T, f func(T) U) []U {
	resultado := make([]U, 0, len(itens))
	for _, item := range itens {
		resultado = append(resultado, f(item))
	}
	return resultado
}

// Filtrar mantém só os elementos que passam no teste.
func Filtrar[T any](itens []T, manter func(T) bool) []T {
	var resultado []T
	for _, item := range itens {
		if manter(item) {
			resultado = append(resultado, item)
		}
	}
	return resultado
}

// Reduzir "acumula" os elementos num único valor.
func Reduzir[T, A any](itens []T, inicial A, f func(A, T) A) A {
	acc := inicial
	for _, item := range itens {
		acc = f(acc, item)
	}
	return acc
}

// ---------- Restrições (constraints) ----------

// Numero aceita qualquer tipo cujo tipo "por baixo" (~) seja um destes.
type Numero interface {
	~int | ~int64 | ~float64
}

func Somar[T Numero](valores ...T) T {
	var total T
	for _, v := range valores {
		total += v
	}
	return total
}

// cmp.Ordered = tipos que aceitam < e > (números e strings).
func MaiorPor[T any, K cmp.Ordered](itens []T, chave func(T) K) (T, bool) {
	var maior T
	if len(itens) == 0 {
		return maior, false
	}
	maior = itens[0]
	for _, item := range itens[1:] {
		if chave(item) > chave(maior) {
			maior = item
		}
	}
	return maior, true
}

// AgruparPor: K precisa ser comparable para ser chave de map.
func AgruparPor[T any, K comparable](itens []T, chave func(T) K) map[K][]T {
	grupos := make(map[K][]T)
	for _, item := range itens {
		k := chave(item)
		grupos[k] = append(grupos[k], item)
	}
	return grupos
}

// ---------- Tipo genérico ----------

// Pilha funciona com qualquer tipo de elemento.
type Pilha[T any] struct {
	itens []T
}

func (p *Pilha[T]) Empilhar(v T) { p.itens = append(p.itens, v) }

func (p *Pilha[T]) Desempilhar() (T, bool) {
	var zero T
	if len(p.itens) == 0 {
		return zero, false
	}
	topo := p.itens[len(p.itens)-1]
	p.itens = p.itens[:len(p.itens)-1]
	return topo, true
}

func (p *Pilha[T]) Tamanho() int { return len(p.itens) }

// Todos devolve um iterador: dá para usar a pilha num "for range".
func (p *Pilha[T]) Todos() iter.Seq[T] {
	return func(yield func(T) bool) {
		for _, v := range slices.Backward(p.itens) { // do topo para a base
			if !yield(v) {
				return // quem está no for deu break
			}
		}
	}
}

// ---------- Iterador "infinito" ----------

func Fibonacci() iter.Seq[int] {
	return func(yield func(int) bool) {
		a, b := 0, 1
		for {
			if !yield(a) {
				return
			}
			a, b = b, a+b
		}
	}
}

type Centavos int64 // ~int64: também serve para Somar

type Produto struct {
	Nome      string
	Categoria string
	Preco     Centavos
}

func main() {
	produtos := []Produto{
		{"Teclado", "periféricos", 18_990},
		{"Monitor", "vídeo", 99_900},
		{"Mouse", "periféricos", 7_990},
		{"Webcam", "vídeo", 24_900},
		{"Headset", "áudio", 15_990},
	}

	fmt.Println("=== 1. MAPEAR, FILTRAR, REDUZIR ===")
	nomes := Mapear(produtos, func(p Produto) string { return p.Nome })
	fmt.Println("nomes:", nomes)
	baratos := Filtrar(produtos, func(p Produto) bool { return p.Preco < 20_000 })
	fmt.Println("abaixo de R$ 200:", Mapear(baratos, func(p Produto) string { return p.Nome }))
	total := Reduzir(produtos, Centavos(0), func(acc Centavos, p Produto) Centavos { return acc + p.Preco })
	fmt.Println("total em centavos:", total)
	iniciais := Reduzir(nomes, "", func(acc, nome string) string { return acc + nome[:1] })
	fmt.Println("iniciais:", iniciais)

	fmt.Println("\n=== 2. RESTRIÇÕES ===")
	fmt.Println("Somar ints    :", Somar(1, 2, 3))
	fmt.Println("Somar floats  :", Somar(1.5, 2.25))
	fmt.Println("Somar Centavos:", Somar(Centavos(1_000), Centavos(250))) // funciona por causa do ~
	maisCaro, _ := MaiorPor(produtos, func(p Produto) Centavos { return p.Preco })
	fmt.Println("mais caro     :", maisCaro.Nome)
	maiorNome, _ := MaiorPor(nomes, func(n string) int { return len(n) })
	fmt.Println("nome mais longo:", maiorNome)
	fmt.Println("max nativo    :", max(3, 9, 4), max("abacate", "uva"))

	grupos := AgruparPor(produtos, func(p Produto) string { return p.Categoria })
	for _, cat := range slices.Sorted(maps.Keys(grupos)) {
		fmt.Printf("  %-12s %v\n", cat, Mapear(grupos[cat], func(p Produto) string { return p.Nome }))
	}

	fmt.Println("\n=== 3. TIPO GENÉRICO: Pilha[T] ===")
	var historico Pilha[string] // "desfazer" de um editor
	for _, acao := range []string{"digitar", "negrito", "colar"} {
		historico.Empilhar(acao)
	}
	for acao := range historico.Todos() {
		fmt.Println("  na pilha:", acao)
	}
	ultima, _ := historico.Desempilhar()
	fmt.Println("desfazer:", ultima, "| restam", historico.Tamanho())

	numeros := Pilha[int]{}
	numeros.Empilhar(42)
	n, ok := numeros.Desempilhar()
	_, vazia := numeros.Desempilhar()
	fmt.Println("Pilha[int]:", n, ok, "| desempilhar vazia ok =", vazia)

	fmt.Println("\n=== 4. ITERADORES (range sobre funções) ===")
	fmt.Print("Fibonacci até 100: ")
	for f := range Fibonacci() {
		if f > 100 {
			break // o iterador recebe false no yield e para
		}
		fmt.Print(f, " ")
	}
	fmt.Println()

	// Iteradores da biblioteca padrão
	precos := map[string]Centavos{"café": 1_890, "pão": 990, "leite": 649}
	fmt.Println("chaves ordenadas:", slices.Sorted(maps.Keys(precos)))
	for i, palavra := range slices.Backward([]string{"um", "dois", "três"}) {
		fmt.Print(i, "=", palavra, " ")
	}
	fmt.Println()
	for parte := range strings.SplitSeq("2026-10-18", "-") { // sem criar slice
		fmt.Print("[", parte, "] ")
	}
	fmt.Println()
	fmt.Println("Collect:", slices.Collect(historico.Todos()))
}
