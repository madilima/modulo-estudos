package biblioteca

import "testing"

func TestISBN(t *testing.T) {
	casos := []struct {
		entrada string
		valido  bool
	}{
		{"978-85-7232-227-0", true},
		{"978 85 7232 227 0", true},
		{"9788535900125", true},
		{"9788535900126", false},  // dígito verificador errado
		{"978853590012", false},   // 12 dígitos
		{"97885359001250", false}, // 14 dígitos
		{"978853590012X", false},  // letra
		{"", false},
	}
	for _, tc := range casos {
		if got := ISBNValido(NormalizarISBN(tc.entrada)); got != tc.valido {
			t.Errorf("ISBNValido(%q) = %t, queria %t", tc.entrada, got, tc.valido)
		}
	}
}

func TestPaginar(t *testing.T) {
	itens := []int{1, 2, 3, 4, 5}
	casos := []struct {
		pagina, porPagina int
		want              []int
		wantPorPagina     int
	}{
		{1, 2, []int{1, 2}, 2},
		{3, 2, []int{5}, 2},
		{4, 2, []int{}, 2},     // depois do fim: vazio, sem panic
		{0, 2, []int{1, 2}, 2}, // página 0 vira 1
		{1, 0, []int{1, 2, 3, 4, 5}, 20},
		{1, 500, []int{1, 2, 3, 4, 5}, 100},
	}
	for _, tc := range casos {
		p := Paginar(itens, tc.pagina, tc.porPagina)
		if len(p.Itens) != len(tc.want) || p.Total != 5 || p.PorPagina != tc.wantPorPagina {
			t.Errorf("Paginar(%d, %d) = %+v", tc.pagina, tc.porPagina, p)
			continue
		}
		for i := range p.Itens {
			if p.Itens[i] != tc.want[i] {
				t.Errorf("Paginar(%d, %d) = %v, queria %v", tc.pagina, tc.porPagina, p.Itens, tc.want)
				break
			}
		}
	}
}

func TestMensagemDoErroDeValidacao(t *testing.T) {
	err := &ErroValidacao{Campos: map[string]string{"titulo": "obrigatório", "ano": "inválido"}}
	if got, want := err.Error(), "dados inválidos (ano: inválido; titulo: obrigatório)"; got != want {
		t.Errorf("Error() = %q, queria %q (campos em ordem alfabética)", got, want)
	}
}
