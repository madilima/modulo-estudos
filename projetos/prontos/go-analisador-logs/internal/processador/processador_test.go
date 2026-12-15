package processador

import (
	"compress/gzip"
	"context"
	"errors"
	"io/fs"
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"testing"
	"time"
)

const (
	linhaNginx1 = `203.0.113.7 - - [14/Oct/2026:08:00:03 -0300] "GET /api/produtos HTTP/1.1" 200 1534 0.035`
	linhaNginx2 = `203.0.113.8 - - [14/Oct/2026:09:10:00 -0300] "POST /api/pedidos HTTP/1.1" 503 90 1.250`
	linhaJSON1  = `{"time":"2026-10-14T10:00:00-03:00","metodo":"GET","caminho":"/api/produtos/5","status":404,"bytes":50,"duracao_ms":12,"ip":"198.51.100.1"}`
	linhaJSON2  = `{"time":"2026-10-14T11:00:00-03:00","metodo":"GET","caminho":"/health","status":200,"bytes":15,"duracao_ms":1,"ip":"198.51.100.2"}`
)

// t.Helper() faz o erro apontar a linha de quem chamou, não a daqui.
func escrever(t *testing.T, caminho string, linhas ...string) {
	t.Helper()
	if err := os.MkdirAll(filepath.Dir(caminho), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(caminho, []byte(strings.Join(linhas, "\n")+"\n"), 0o644); err != nil {
		t.Fatal(err)
	}
}

func escreverGzip(t *testing.T, caminho string, linhas ...string) {
	t.Helper()
	f, err := os.Create(caminho)
	if err != nil {
		t.Fatal(err)
	}
	gz := gzip.NewWriter(f)
	gz.Write([]byte(strings.Join(linhas, "\n") + "\n"))
	if err := gz.Close(); err != nil {
		t.Fatal(err)
	}
	if err := f.Close(); err != nil {
		t.Fatal(err)
	}
}

// montarPasta cria uma pasta temporária (apagada no fim do teste) com logs.
func montarPasta(t *testing.T) string {
	t.Helper()
	dir := t.TempDir()
	escrever(t, filepath.Join(dir, "a.log"), linhaNginx1, "", "lixo no meio", linhaNginx2)
	escrever(t, filepath.Join(dir, "sub", "b.jsonl"), linhaJSON1, linhaJSON2)
	escreverGzip(t, filepath.Join(dir, "c.log.gz"), linhaNginx1, linhaNginx1)
	escrever(t, filepath.Join(dir, "anotacoes.md"), "não é log")
	return dir
}

func TestListarArquivos(t *testing.T) {
	dir := montarPasta(t)
	arquivos, err := ListarArquivos([]string{dir, filepath.Join(dir, "a.log")})
	if err != nil {
		t.Fatal(err)
	}
	want := []string{
		filepath.Join(dir, "a.log"),
		filepath.Join(dir, "c.log.gz"),
		filepath.Join(dir, "sub", "b.jsonl"),
	}
	if !reflect.DeepEqual(arquivos, want) {
		t.Errorf("ListarArquivos =\n%v\nqueria\n%v", arquivos, want)
	}

	if _, err := ListarArquivos([]string{filepath.Join(dir, "nao-existe")}); !errors.Is(err, fs.ErrNotExist) {
		t.Errorf("erro = %v, queria fs.ErrNotExist", err)
	}
}

func TestProcessar(t *testing.T) {
	dir := montarPasta(t)
	arquivos, _ := ListarArquivos([]string{dir})

	acc, err := Processar(context.Background(), arquivos, Opcoes{Workers: 2, LimiteLento: time.Second})
	if err != nil {
		t.Fatal(err)
	}
	r := acc.Resumir(10)
	if r.Requisicoes != 6 || r.LinhasInvalidas != 1 || r.Lentas != 1 {
		t.Errorf("requisições=%d inválidas=%d lentas=%d; queria 6, 1, 1", r.Requisicoes, r.LinhasInvalidas, r.Lentas)
	}
	if got := r.ExemplosInvalidas[0].Linha; got != 3 {
		t.Errorf("linha inválida = %d, queria 3 (a linha vazia conta na numeração)", got)
	}
	if len(r.Arquivos) != 3 || r.Arquivos[1].Formato != "nginx" || r.Arquivos[1].Validas != 2 {
		t.Errorf("arquivos = %+v", r.Arquivos)
	}
}

// O resultado não pode depender do número de workers (nem da ordem em que terminam).
func TestMesmoResultadoComQualquerNumeroDeWorkers(t *testing.T) {
	dir := montarPasta(t)
	arquivos, _ := ListarArquivos([]string{dir})

	var referencia any
	for _, n := range []int{1, 2, 3, 16} {
		acc, err := Processar(context.Background(), arquivos, Opcoes{Workers: n, LimiteLento: time.Second})
		if err != nil {
			t.Fatal(err)
		}
		r := acc.Resumir(10)
		if referencia == nil {
			referencia = r
			continue
		}
		if !reflect.DeepEqual(r, referencia) {
			t.Errorf("com %d workers o resumo mudou", n)
		}
	}
}

func TestArquivoComProblemaNaoParaOsOutros(t *testing.T) {
	dir := montarPasta(t)
	falso := filepath.Join(dir, "falso.log.gz")
	escrever(t, falso, linhaNginx1) // texto puro com nome de .gz

	arquivos := []string{filepath.Join(dir, "a.log"), filepath.Join(dir, "sumiu.log"), falso}
	acc, err := Processar(context.Background(), arquivos, Opcoes{Workers: 3})

	if !errors.Is(err, fs.ErrNotExist) {
		t.Errorf("erro = %v, queria conter fs.ErrNotExist", err)
	}
	if err == nil || !strings.Contains(err.Error(), "falso.log.gz: gzip:") {
		t.Errorf("erro = %v, queria mencionar o gzip inválido", err)
	}
	if acc.Total() != 2 {
		t.Errorf("total = %d, queria 2 (as linhas boas de a.log)", acc.Total())
	}
}

func TestCancelamento(t *testing.T) {
	dir := t.TempDir()
	grande := filepath.Join(dir, "grande.log")
	linhas := make([]string, 5_000)
	for i := range linhas {
		linhas[i] = linhaNginx1
	}
	escrever(t, grande, linhas...)

	ctx, cancelar := context.WithCancel(context.Background())
	cancelar() // já começa cancelado

	_, err := Processar(ctx, []string{grande, grande}, Opcoes{Workers: 2})
	if !errors.Is(err, context.Canceled) {
		t.Errorf("erro = %v, queria context.Canceled", err)
	}
}

func TestSemArquivos(t *testing.T) {
	acc, err := Processar(context.Background(), nil, Opcoes{Workers: 4})
	if err != nil || acc.Total() != 0 {
		t.Errorf("Processar(nil) = %d, %v", acc.Total(), err)
	}
}
