// Exemplo 5: arrays, slices, maps e os pacotes slices e maps.
//
// Rode com:  go run ./ex05-slices-maps
package main

import (
	"cmp"
	"fmt"
	"maps"
	"slices"
	"strings"
)

func main() {
	arrays()
	slicesBasico()
	armadilhaCompartilhamento()
	pacoteSlices()
	mapas()
	contarPalavras()
}

func arrays() {
	fmt.Println("=== 1. ARRAYS (tamanho fixo, faz parte do tipo) ===")

	var notas [3]float64 // [0 0 0]
	notas[0] = 8.5
	dias := [...]string{"seg", "ter", "qua"} // o compilador conta: [3]string

	copia := dias // array é VALOR: copia tudo
	copia[0] = "SEG"
	fmt.Println("notas:", notas, "| len:", len(notas))
	fmt.Println("dias:", dias, "| cópia alterada:", copia)
}

func slicesBasico() {
	fmt.Println("\n=== 2. SLICES (a \"lista\" do dia a dia) ===")

	frutas := []string{"maçã", "banana"} // literal
	frutas = append(frutas, "uva", "kiwi")
	fmt.Println("frutas:", frutas, "| len:", len(frutas))

	// make(tipo, len, cap): já reserva espaço
	ids := make([]int, 0, 5)
	fmt.Printf("make: %v len=%d cap=%d\n", ids, len(ids), cap(ids))

	// Ver o append crescendo a capacidade
	var s []int
	capAnterior := -1
	for i := range 10 {
		s = append(s, i)
		if cap(s) != capAnterior {
			fmt.Printf("  append %d -> len=%-2d cap=%d\n", i, len(s), cap(s))
			capAnterior = cap(s)
		}
	}

	// Fatiar: s[início:fim] (fim não incluído)
	fmt.Println("s[2:5] =", s[2:5], "| s[:3] =", s[:3], "| s[7:] =", s[7:])

	// Percorrer com índice e valor
	for i, f := range frutas {
		fmt.Printf("  %d: %s\n", i, f)
	}
}

func armadilhaCompartilhamento() {
	fmt.Println("\n=== 3. ⚠️ FATIAS COMPARTILHAM MEMÓRIA ===")

	original := []int{1, 2, 3, 4, 5}
	pedaco := original[1:3] // [2 3], mas aponta para o mesmo array
	pedaco[0] = 99
	fmt.Println("original depois de mudar o pedaço:", original)

	pedaco = append(pedaco, 100) // ainda cabe no array original: sobrescreve o 4!
	fmt.Println("original depois do append no pedaço:", original)

	// Solução: copie quando precisar de independência.
	independente := slices.Clone(original[1:3])
	independente[0] = -1
	fmt.Println("clone alterado:", independente, "| original intacto:", original)

	destino := make([]int, 2)
	n := copy(destino, original)
	fmt.Println("copy copiou", n, "elementos:", destino)
}

type Aluno struct {
	Nome  string
	Media float64
}

func pacoteSlices() {
	fmt.Println("\n=== 4. PACOTE slices ===")

	numeros := []int{42, 7, 19, 3, 25}
	fmt.Println("Contains 19 :", slices.Contains(numeros, 19))
	fmt.Println("Index 3     :", slices.Index(numeros, 3))
	fmt.Println("Max / Min   :", slices.Max(numeros), "/", slices.Min(numeros))

	ordenados := slices.Sorted(slices.Values(numeros)) // nova cópia ordenada
	fmt.Println("Sorted      :", ordenados, "| original:", numeros)
	slices.Sort(numeros) // ordena no lugar
	slices.Reverse(numeros)
	fmt.Println("Sort+Reverse:", numeros)
	numeros = slices.Delete(numeros, 1, 3) // remove índices 1 e 2
	fmt.Println("Delete(1,3) :", numeros)

	alunos := []Aluno{{"Ana", 8.7}, {"Bruno", 6.2}, {"Carla", 9.4}, {"Davi", 6.2}}
	// Ordena por média (maior primeiro) e, no empate, por nome.
	slices.SortFunc(alunos, func(a, b Aluno) int {
		return cmp.Or(
			cmp.Compare(b.Media, a.Media),
			strings.Compare(a.Nome, b.Nome),
		)
	})
	fmt.Println("ranking     :", alunos)

	i := slices.IndexFunc(alunos, func(a Aluno) bool { return a.Media < 7 })
	fmt.Println("1º abaixo de 7:", alunos[i].Nome)
}

func mapas() {
	fmt.Println("\n=== 5. MAPS ===")

	estoque := map[string]int{
		"caneta":  120,
		"caderno": 35,
	}
	estoque["borracha"] = 60 // insere
	estoque["caneta"] -= 20  // altera
	delete(estoque, "caderno")

	// "comma ok": diferencia "não existe" de "existe com valor zero"
	if qtd, ok := estoque["lápis"]; !ok {
		fmt.Printf("lápis não cadastrado (qtd devolvida: %d)\n", qtd)
	}

	// A ordem de um map é ALEATÓRIA. Para imprimir em ordem, ordene as chaves.
	for _, produto := range slices.Sorted(maps.Keys(estoque)) {
		fmt.Printf("  %-8s %3d\n", produto, estoque[produto])
	}
	fmt.Println("len:", len(estoque))

	// Map com slice como valor: agrupar
	porCategoria := map[string][]string{}
	itens := [][2]string{{"fruta", "maçã"}, {"legume", "cenoura"}, {"fruta", "uva"}}
	for _, item := range itens {
		cat, nome := item[0], item[1]
		porCategoria[cat] = append(porCategoria[cat], nome) // nil + append funciona
	}
	fmt.Println("agrupado:", porCategoria) // fmt imprime maps com as chaves ordenadas

	// ⚠️ Map nil: ler pode, escrever dá panic.
	var vazio map[string]int
	fmt.Println("ler de map nil:", vazio["x"])
}

func contarPalavras() {
	fmt.Println("\n=== 6. CASO: AS PALAVRAS MAIS FREQUENTES ===")

	texto := `Go é uma linguagem simples. Go compila rápido, Go roda rápido,
	e a biblioteca padrão de Go é completa. Simples e rápido: esse é o Go.`

	// map[string]struct{} é o "conjunto" (set) do Go: só importa a chave.
	ignorar := map[string]struct{}{"é": {}, "a": {}, "e": {}, "o": {}, "de": {}, "uma": {}, "esse": {}}

	contagem := map[string]int{}
	for palavra := range strings.FieldsSeq(strings.ToLower(texto)) { // iterador (Go 1.24+): sem criar slice
		palavra = strings.Trim(palavra, ".,:;!?")
		if _, existe := ignorar[palavra]; existe {
			continue
		}
		contagem[palavra]++ // chave nova começa no zero value (0)
	}

	type freq struct {
		palavra string
		vezes   int
	}
	var lista []freq
	for p, n := range contagem {
		lista = append(lista, freq{p, n})
	}
	slices.SortFunc(lista, func(a, b freq) int {
		return cmp.Or(cmp.Compare(b.vezes, a.vezes), strings.Compare(a.palavra, b.palavra))
	})

	for _, f := range lista[:4] {
		fmt.Printf("  %-10s %d %s\n", f.palavra, f.vezes, strings.Repeat("■", f.vezes))
	}
}
