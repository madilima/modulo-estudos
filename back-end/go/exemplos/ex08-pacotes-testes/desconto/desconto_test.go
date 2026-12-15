// Testes "por dentro" (mesmo pacote): enxergam também o que é privado.
package desconto

import (
	"errors"
	"testing"
)

// Teste orientado a tabela (table-driven): o padrão mais comum em Go.
func TestAplicar(t *testing.T) {
	casos := []struct {
		nome         string
		valor        int64
		cupom        string
		wantFinal    int64
		wantDesconto int64
		wantErr      error
	}{
		{"10% de desconto", 10_000, "BEMVINDO10", 9_000, 1_000, nil},
		{"cupom em minúsculas e com espaços", 10_000, "  bemvindo10 ", 9_000, 1_000, nil},
		{"fixo acima do mínimo", 25_000, "MENOS50", 20_000, 5_000, nil},
		{"fixo exatamente no mínimo", 20_000, "MENOS50", 15_000, 5_000, nil},
		{"fixo abaixo do mínimo", 19_999, "MENOS50", 19_999, 0, ErrValorMinimo},
		{"percentual respeita o teto", 100_000, "BLACK30", 85_000, 15_000, nil},
		{"percentual abaixo do teto", 10_000, "BLACK30", 7_000, 3_000, nil},
		{"cupom inexistente", 10_000, "GRATIS", 10_000, 0, ErrCupomInexistente},
		{"valor zero", 0, "BEMVINDO10", 0, 0, ErrValorInvalido},
		{"valor negativo", -100, "BEMVINDO10", 0, 0, ErrValorInvalido},
	}

	for _, tc := range casos {
		t.Run(tc.nome, func(t *testing.T) {
			final, desconto, err := Aplicar(tc.valor, tc.cupom)

			if !errors.Is(err, tc.wantErr) {
				t.Fatalf("erro = %v, queria %v", err, tc.wantErr)
			}
			if final != tc.wantFinal || desconto != tc.wantDesconto {
				t.Errorf("Aplicar(%d, %q) = (%d, %d), queria (%d, %d)",
					tc.valor, tc.cupom, final, desconto, tc.wantFinal, tc.wantDesconto)
			}
		})
	}
}

// Testando uma função privada.
func TestNormalizar(t *testing.T) {
	if got := normalizar("  black30\n"); got != "BLACK30" {
		t.Errorf("normalizar = %q, queria %q", got, "BLACK30")
	}
}

func TestDescontoNuncaMaiorQueACompra(t *testing.T) {
	c := cupom{tipo: fixo, valor: 5_000}
	if got := calcular(c, 3_000); got != 3_000 {
		t.Errorf("calcular = %d, queria 3000 (limitado ao valor da compra)", got)
	}
}

// Benchmark: go test -bench=. ./ex08-pacotes-testes/...
func BenchmarkAplicar(b *testing.B) {
	for b.Loop() {
		Aplicar(123_456, "black30")
	}
}

// Fuzzing: o Go gera entradas aleatórias procurando quebrar a "regra de ouro".
// "go test" roda só as sementes (f.Add). Para fuzzing de verdade:
//
//	go test -fuzz=FuzzAplicar -fuzztime=10s ./ex08-pacotes-testes/desconto
func FuzzAplicar(f *testing.F) {
	f.Add(int64(10_000), "BEMVINDO10")
	f.Add(int64(1), "black30")
	f.Add(int64(20_000), "menos50")
	f.Fuzz(func(t *testing.T, valor int64, codigo string) {
		if valor > 1<<40 { // evita overflow em valor * percentual
			t.Skip()
		}
		final, desconto, err := Aplicar(valor, codigo)
		if err != nil {
			return
		}
		if desconto < 0 || desconto > valor || final != valor-desconto {
			t.Fatalf("Aplicar(%d, %q) = (%d, %d): regra quebrada", valor, codigo, final, desconto)
		}
	})
}
