// Exemplo 8: pacotes, visibilidade e testes.
//
// O programa usa o pacote "desconto" (pasta desconto/), que tem testes
// de tabela, benchmark, fuzzing e um Example.
//
// Rode com:     go run ./ex08-pacotes-testes
// Testes:       go test -v ./ex08-pacotes-testes/...
// Cobertura:    go test -cover ./ex08-pacotes-testes/...
// Benchmark:    go test -bench=. -run=^$ ./ex08-pacotes-testes/...
package main

import (
	"errors"
	"fmt"

	"exemplos/ex08-pacotes-testes/desconto" // caminho = módulo + pasta
)

func reais(centavos int64) string {
	return fmt.Sprintf("R$ %d,%02d", centavos/100, centavos%100)
}

func main() {
	compras := []struct {
		valor int64
		cupom string
	}{
		{15_990, "BEMVINDO10"},
		{32_000, "menos50"},
		{12_000, "MENOS50"},
		{89_900, "BLACK30"},
		{5_000, "FRETEGRATIS"},
	}

	for _, c := range compras {
		final, desc, err := desconto.Aplicar(c.valor, c.cupom)
		switch {
		case errors.Is(err, desconto.ErrCupomInexistente):
			fmt.Printf("%-12s %-11s -> cupom não existe, paga %s\n", reais(c.valor), c.cupom, reais(final))
		case errors.Is(err, desconto.ErrValorMinimo):
			fmt.Printf("%-12s %-11s -> não atingiu o mínimo, paga %s\n", reais(c.valor), c.cupom, reais(final))
		case err != nil:
			fmt.Println("erro:", err)
		default:
			fmt.Printf("%-12s %-11s -> desconto %s, paga %s\n", reais(c.valor), c.cupom, reais(desc), reais(final))
		}
	}

	// desconto.calcular(...)  -> não compila: calcular é privado (minúsculo)
	// desconto.cupons         -> idem
}
