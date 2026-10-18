package registro

import (
	"errors"
	"strings"
	"testing"
	"time"
)

func TestNginxParse(t *testing.T) {
	linha := `203.0.113.7 - - [14/Oct/2026:08:00:03 -0300] "GET /api/produtos/42?ref=home HTTP/1.1" 200 1534 0.035`

	r, err := Nginx{}.Parse(linha)
	if err != nil {
		t.Fatalf("erro inesperado: %v", err)
	}

	momento := time.Date(2026, 10, 14, 8, 0, 3, 0, time.FixedZone("", -3*60*60))
	want := Registro{
		Momento: momento, IP: "203.0.113.7", Metodo: "GET", Caminho: "/api/produtos/:id",
		Status: 200, Bytes: 1534, Duracao: 35 * time.Millisecond,
	}
	if r.Endpoint() != "GET /api/produtos/:id" {
		t.Errorf("Endpoint = %q", r.Endpoint())
	}
	if !r.Momento.Equal(want.Momento) { // datas: compare com Equal, não com ==
		t.Errorf("Momento = %v, queria %v", r.Momento, want.Momento)
	}
	r.Momento, want.Momento = time.Time{}, time.Time{}
	if r != want {
		t.Errorf("Parse =\n %+v\nqueria\n %+v", r, want)
	}
}

func TestNginxBytesTraco(t *testing.T) {
	r, err := Nginx{}.Parse(`198.51.100.4 - - [14/Oct/2026:10:00:00 -0300] "GET /static/app.js HTTP/1.1" 304 - 0.001`)
	if err != nil {
		t.Fatal(err)
	}
	if r.Bytes != 0 || r.Status != 304 {
		t.Errorf("Bytes = %d, Status = %d", r.Bytes, r.Status)
	}
}

func TestNginxInvalidas(t *testing.T) {
	casos := map[string]struct {
		linha    string
		contendo string
	}{
		"texto qualquer":       {"Connection reset by peer", "fora do formato"},
		"linha cortada":        {`203.0.113.7 - - [14/Oct/2026:08:00:03 -0300] "GET /api/pro`, "fora do formato"},
		"status com letra":     {`203.0.113.7 - - [14/Oct/2026:08:00:03 -0300] "GET / HTTP/1.1" 2OO 10 0.010`, "status"},
		"status fora da faixa": {`203.0.113.7 - - [14/Oct/2026:08:00:03 -0300] "GET / HTTP/1.1" 999 10 0.010`, "fora da faixa"},
		"data inválida":        {`203.0.113.7 - - [31/Feb/2026:08:00:03 -0300] "GET / HTTP/1.1" 200 10 0.010`, "data"},
		"tempo inválido":       {`203.0.113.7 - - [14/Oct/2026:08:00:03 -0300] "GET / HTTP/1.1" 200 10 rapido`, "tempo"},
	}
	for nome, tc := range casos {
		t.Run(nome, func(t *testing.T) {
			_, err := Nginx{}.Parse(tc.linha)
			if err == nil || !strings.Contains(err.Error(), tc.contendo) {
				t.Errorf("erro = %v, queria algo contendo %q", err, tc.contendo)
			}
		})
	}
}

func TestJSONLParse(t *testing.T) {
	linha := `{"time":"2026-10-15T21:10:00.5-03:00","level":"ERROR","msg":"requisição","metodo":"POST",` +
		`"caminho":"/api/pedidos","status":503,"bytes":120,"duracao_ms":1520.4,"ip":"198.51.100.20"}`
	r, err := JSONL{}.Parse(linha)
	if err != nil {
		t.Fatal(err)
	}
	if r.Status != 503 || r.Metodo != "POST" || r.Caminho != "/api/pedidos" || r.IP != "198.51.100.20" {
		t.Errorf("registro errado: %+v", r)
	}
	if r.Duracao != 1520*time.Millisecond {
		t.Errorf("Duracao = %v, queria 1.52s", r.Duracao)
	}
	if r.Momento.Hour() != 21 {
		t.Errorf("hora = %d, queria 21 (no fuso do log)", r.Momento.Hour())
	}
}

func TestJSONLInvalidas(t *testing.T) {
	casos := []struct {
		nome, linha, contendo string
	}{
		{"cortada", `{"time":"2026-10-15T10:00:00-03:00","metodo":"GET"`, "JSON inválido"},
		{"sem status", `{"time":"2026-10-15T10:00:00-03:00","metodo":"GET","caminho":"/","duracao_ms":1}`, `"status" ausente`},
		{"sem duração", `{"time":"2026-10-15T10:00:00-03:00","metodo":"GET","caminho":"/","status":200}`, `"duracao_ms" ausente`},
		{"sem time", `{"metodo":"GET","caminho":"/","status":200,"duracao_ms":1}`, `"time" ausente`},
		{"status texto", `{"time":"2026-10-15T10:00:00-03:00","metodo":"GET","caminho":"/","status":"ok","duracao_ms":1}`, `"status" com tipo errado`},
		{"data inválida", `{"time":"ontem","metodo":"GET","caminho":"/","status":200,"duracao_ms":1}`, "data"},
		{"sem método", `{"time":"2026-10-15T10:00:00-03:00","caminho":"/","status":200,"duracao_ms":1}`, "método vazio"},
	}
	for _, tc := range casos {
		t.Run(tc.nome, func(t *testing.T) {
			_, err := JSONL{}.Parse(tc.linha)
			if err == nil || !strings.Contains(err.Error(), tc.contendo) {
				t.Errorf("erro = %v, queria algo contendo %q", err, tc.contendo)
			}
		})
	}
}

func TestNormalizarCaminho(t *testing.T) {
	casos := []struct{ entrada, want string }{
		{"/api/produtos", "/api/produtos"},
		{"/api/produtos/17", "/api/produtos/:id"},
		{"/api/produtos/17?ref=home", "/api/produtos/:id"},
		{"/api/usuarios/8/pedidos", "/api/usuarios/:id/pedidos"},
		{"/api/pedidos/3f2a9c1e-77b0-4c5e-9a0e-0d1f5b2c6a7d", "/api/pedidos/:id"},
		{"/api/busca?q=fone", "/api/busca"},
		{"/v2/itens", "/v2/itens"}, // "v2" não é id
		{"/", "/"},
		{"?x=1", "/"},
	}
	for _, tc := range casos {
		if got := NormalizarCaminho(tc.entrada); got != tc.want {
			t.Errorf("NormalizarCaminho(%q) = %q, queria %q", tc.entrada, got, tc.want)
		}
	}
}

func TestParserPara(t *testing.T) {
	casos := []struct {
		arquivo string
		want    string // nome do parser; "" = erro
	}{
		{"acesso.log", "nginx"},
		{"ACESSO.LOG", "nginx"},
		{"acesso-2026-10-14.log.gz", "nginx"},
		{"api.jsonl", "jsonl"},
		{"api.ndjson.gz", "jsonl"},
		{"planilha.csv", ""},
		{"sem-extensao", ""},
	}
	for _, tc := range casos {
		p, err := ParserPara(tc.arquivo)
		if tc.want == "" {
			if !errors.Is(err, ErrFormatoDesconhecido) {
				t.Errorf("ParserPara(%q): erro = %v, queria ErrFormatoDesconhecido", tc.arquivo, err)
			}
			continue
		}
		if err != nil || p.Nome() != tc.want {
			t.Errorf("ParserPara(%q) = %v, %v; queria %s", tc.arquivo, p, err, tc.want)
		}
	}
}
