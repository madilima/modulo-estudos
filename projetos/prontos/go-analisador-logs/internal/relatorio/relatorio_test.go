package relatorio

import (
	"bytes"
	"encoding/json"
	"errors"
	"strings"
	"testing"
	"time"

	"analisador/internal/estatisticas"
	"analisador/internal/registro"
)

func TestFormatacao(t *testing.T) {
	casos := []struct {
		nome, got, want string
	}{
		{"inteiro pequeno", Inteiro(7), "7"},
		{"inteiro mil", Inteiro(1000), "1.000"},
		{"inteiro milhão", Inteiro(1234567), "1.234.567"},
		{"inteiro negativo", Inteiro(-98765), "-98.765"},
		{"porcentagem", Porcentagem(0.1234), "12,3%"},
		{"porcentagem zero", Porcentagem(0), "0,0%"},
		{"ms fração", Ms(0.8), "0,8ms"},
		{"ms inteiro", Ms(35), "35ms"},
		{"ms grande", Ms(1520.4), "1,52s"},
		{"segundo redondo", Ms(1000), "1s"},
		{"segundo e meio", Ms(1500), "1,5s"},
		{"bytes", Bytes(512), "512 B"},
		{"kilobytes", Bytes(1536), "1,5 KB"},
		{"megabytes", Bytes(5 * 1024 * 1024), "5,0 MB"},
		{"barra cheia", Barra(10, 10, 5), "█████"},
		{"barra mínima", Barra(1, 1000, 5), "█"},
		{"barra zero", Barra(0, 10, 5), ""},
	}
	for _, tc := range casos {
		if tc.got != tc.want {
			t.Errorf("%s: got %q, queria %q", tc.nome, tc.got, tc.want)
		}
	}
}

func resumoDeTeste() estatisticas.Resumo {
	acc := estatisticas.Novo(time.Second)
	base := time.Date(2026, 10, 14, 8, 0, 0, 0, time.UTC)
	for i := range 10 {
		status := 200
		if i == 9 {
			status = 502
		}
		acc.Adicionar(registro.Registro{
			Momento: base.Add(time.Duration(i) * time.Minute), IP: "203.0.113.1",
			Metodo: "GET", Caminho: "/api/produtos", Status: status, Bytes: 1000,
			Duracao: time.Duration(10*(i+1)) * time.Millisecond,
		})
	}
	acc.AdicionarInvalida("acesso.log", 4, errors.New("linha fora do formato do Nginx"))
	acc.RegistrarArquivo(estatisticas.ResumoArquivo{Nome: "acesso.log", Formato: "nginx", Validas: 10, Invalidas: 1})
	return acc.Resumir(5)
}

func TestTexto(t *testing.T) {
	var buf bytes.Buffer // um io.Writer em memória
	if err := Texto(&buf, resumoDeTeste()); err != nil {
		t.Fatal(err)
	}
	saida := buf.String()
	for _, trecho := range []string{
		"Arquivos    : 1 (10 requisições, 1 linhas inválidas)",
		"Período     : 14/10/2026 08:00:00 a 14/10/2026 08:09:00",
		"Erros 5xx   : 10,0%",
		"2xx        9   90,0%  ██████████████████████████████",
		"p50 50ms",
		"GET /api/produtos",
		"acesso.log:4: linha fora do formato do Nginx",
		"08h     10  ██████████████████████████████  5xx: 1 (10,0%)",
	} {
		if !strings.Contains(saida, trecho) {
			t.Errorf("faltou %q na saída:\n%s", trecho, saida)
		}
	}
}

func TestTextoSemRequisicoes(t *testing.T) {
	var buf bytes.Buffer
	Texto(&buf, estatisticas.Novo(time.Second).Resumir(5))
	if !strings.Contains(buf.String(), "Nenhuma requisição válida") {
		t.Errorf("saída = %q", buf.String())
	}
}

// Um Writer que sempre falha, para testar o caminho de erro.
type writerQuebrado struct{}

func (writerQuebrado) Write([]byte) (int, error) { return 0, errors.New("disco cheio") }

func TestTextoDevolveErroDeEscrita(t *testing.T) {
	if err := Texto(writerQuebrado{}, resumoDeTeste()); err == nil || err.Error() != "disco cheio" {
		t.Errorf("erro = %v, queria \"disco cheio\"", err)
	}
}

func TestJSON(t *testing.T) {
	var buf bytes.Buffer
	if err := JSON(&buf, resumoDeTeste()); err != nil {
		t.Fatal(err)
	}
	var lido map[string]any
	if err := json.Unmarshal(buf.Bytes(), &lido); err != nil {
		t.Fatalf("JSON inválido: %v", err)
	}
	if lido["requisicoes"] != float64(10) || lido["taxa_erro_5xx"] != 0.1 {
		t.Errorf("requisicoes=%v taxa=%v", lido["requisicoes"], lido["taxa_erro_5xx"])
	}
	lat := lido["latencia_ms"].(map[string]any)
	if lat["p95"] != float64(100) {
		t.Errorf("p95 = %v", lat["p95"])
	}
}
