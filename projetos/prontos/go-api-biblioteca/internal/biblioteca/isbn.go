package biblioteca

import "strings"

// NormalizarISBN tira hífens e espaços: "978-85-7232-227-0" -> "9788572322270".
func NormalizarISBN(s string) string {
	return strings.NewReplacer("-", "", " ", "").Replace(strings.TrimSpace(s))
}

// ISBNValido confere um ISBN-13 (já normalizado): 13 dígitos e dígito
// verificador certo. Pesos alternados 1 e 3; o total precisa ser múltiplo de 10.
func ISBNValido(isbn string) bool {
	if len(isbn) != 13 {
		return false
	}
	soma := 0
	for i, r := range isbn {
		if r < '0' || r > '9' {
			return false
		}
		d := int(r - '0')
		if i%2 == 1 {
			d *= 3
		}
		soma += d
	}
	return soma%10 == 0
}
