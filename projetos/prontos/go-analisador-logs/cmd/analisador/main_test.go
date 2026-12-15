package main

import (
	"bytes"
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

const linha = `203.0.113.7 - - [14/Oct/2026:08:00:03 -0300] "GET /api/produtos HTTP/1.1" 200 1534 0.035`

func pastaComLog(t *testing.T) string {
	t.Helper()
	dir := t.TempDir()
	conteudo := strings.Repeat(linha+"\n", 3)
	if err := os.WriteFile(filepath.Join(dir, "acesso.log"), []byte(conteudo), 0o644); err != nil {
		t.Fatal(err)
	}
	return dir
}

// rodar chama executar capturando stdout e stderr.
func rodar(args ...string) (codigo int, saida, erros string) {
	var out, errOut bytes.Buffer
	codigo = executar(context.Background(), args, &out, &errOut)
	return codigo, out.String(), errOut.String()
}

func TestUsoIncorreto(t *testing.T) {
	dir := pastaComLog(t)
	casos := []struct {
		nome     string
		args     []string
		contendo string
	}{
		{"sem argumentos", nil, "informe pelo menos um arquivo"},
		{"flag desconhecida", []string{"-cor", "azul", dir}, "flag provided but not defined"},
		{"formato inválido", []string{"-formato", "xml", dir}, `-formato "xml" inválido`},
		{"top zero", []string{"-top", "0", dir}, "-top deve ser"},
		{"duração inválida", []string{"-lento", "rapido", dir}, "invalid value"},
	}
	for _, tc := range casos {
		t.Run(tc.nome, func(t *testing.T) {
			codigo, _, erros := rodar(tc.args...)
			if codigo != 2 {
				t.Errorf("código = %d, queria 2", codigo)
			}
			if !strings.Contains(erros, tc.contendo) {
				t.Errorf("stderr não contém %q:\n%s", tc.contendo, erros)
			}
		})
	}
}

func TestAjuda(t *testing.T) {
	codigo, _, erros := rodar("-h")
	if codigo != 0 || !strings.Contains(erros, "uso: analisador") {
		t.Errorf("código = %d, stderr = %s", codigo, erros)
	}
}

func TestRelatorioTexto(t *testing.T) {
	codigo, saida, _ := rodar("-top", "1", pastaComLog(t))
	if codigo != 0 {
		t.Fatalf("código = %d", codigo)
	}
	if !strings.Contains(saida, "RELATÓRIO DE ACESSO") || !strings.Contains(saida, "TOP 1 ENDPOINTS") {
		t.Errorf("saída inesperada:\n%s", saida)
	}
}

func TestRelatorioJSONEhValido(t *testing.T) {
	codigo, saida, _ := rodar("-formato", "json", pastaComLog(t))
	if codigo != 0 {
		t.Fatalf("código = %d", codigo)
	}
	var r struct {
		Requisicoes int `json:"requisicoes"`
	}
	if err := json.Unmarshal([]byte(saida), &r); err != nil {
		t.Fatalf("stdout não é JSON válido: %v\n%s", err, saida)
	}
	if r.Requisicoes != 3 {
		t.Errorf("requisicoes = %d, queria 3", r.Requisicoes)
	}
}

func TestArquivoInexistente(t *testing.T) {
	codigo, _, erros := rodar(filepath.Join(t.TempDir(), "sumiu.log"))
	if codigo != 1 || !strings.Contains(erros, "no such file") {
		t.Errorf("código = %d, stderr = %s", codigo, erros)
	}
}

func TestPastaSemLogs(t *testing.T) {
	codigo, _, erros := rodar(t.TempDir())
	if codigo != 1 || !strings.Contains(erros, "nenhum arquivo de log") {
		t.Errorf("código = %d, stderr = %s", codigo, erros)
	}
}

func TestCtrlC(t *testing.T) {
	ctx, cancelar := context.WithCancel(context.Background())
	cancelar()
	var out, errOut bytes.Buffer
	if codigo := executar(ctx, []string{pastaComLog(t)}, &out, &errOut); codigo != 130 {
		t.Errorf("código = %d, queria 130", codigo)
	}
}
