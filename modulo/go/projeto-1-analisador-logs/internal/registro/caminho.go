package registro

import "strings"

// NormalizarCaminho tira a query string e troca segmentos variáveis por
// :id, para que "/api/produtos/17" e "/api/produtos/942" contem como a
// mesma rota. Sem isso, cada produto viraria um "endpoint" diferente.
//
//	/api/produtos/17?ref=home      -> /api/produtos/:id
//	/api/usuarios/8/pedidos        -> /api/usuarios/:id/pedidos
//	/api/pedidos/3f2a9c1e-77b0-... -> /api/pedidos/:id   (UUID)
func NormalizarCaminho(caminho string) string {
	caminho, _, _ = strings.Cut(caminho, "?")
	caminho, _, _ = strings.Cut(caminho, "#")
	if caminho == "" {
		return "/"
	}

	partes := strings.Split(caminho, "/")
	for i, p := range partes {
		if pareceID(p) {
			partes[i] = ":id"
		}
	}
	return strings.Join(partes, "/")
}

// pareceID reconhece números ("123") e UUIDs ("3f2a9c1e-77b0-4c5e-9a0e-0d1f5b2c6a7d").
func pareceID(segmento string) bool {
	if segmento == "" {
		return false
	}
	if somenteDigitos(segmento) {
		return true
	}
	return len(segmento) == 36 && strings.Count(segmento, "-") == 4 && somenteHex(strings.ReplaceAll(segmento, "-", ""))
}

func somenteDigitos(s string) bool {
	for _, r := range s {
		if r < '0' || r > '9' {
			return false
		}
	}
	return true
}

func somenteHex(s string) bool {
	for _, r := range s {
		if !(r >= '0' && r <= '9' || r >= 'a' && r <= 'f' || r >= 'A' && r <= 'F') {
			return false
		}
	}
	return true
}
