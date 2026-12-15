// Package processador lê os arquivos de log em paralelo, com um pool de
// workers, e devolve as estatísticas de todos eles juntas.
package processador

import (
	"bufio"
	"compress/gzip"
	"context"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"sync"
	"time"

	"analisador/internal/estatisticas"
	"analisador/internal/registro"
)

// Opcoes configura o processamento.
type Opcoes struct {
	Workers     int           // quantos arquivos ao mesmo tempo
	LimiteLento time.Duration // acima disso, a requisição conta como lenta
}

// ListarArquivos expande pastas em arquivos de log (com extensão suportada).
// Arquivos passados diretamente são mantidos mesmo com extensão estranha,
// para que o erro apareça na hora de ler.
func ListarArquivos(caminhos []string) ([]string, error) {
	var arquivos []string
	for _, c := range caminhos {
		info, err := os.Stat(c)
		if err != nil {
			return nil, err
		}
		if !info.IsDir() {
			arquivos = append(arquivos, c)
			continue
		}
		err = filepath.WalkDir(c, func(caminho string, d fs.DirEntry, err error) error {
			if err != nil {
				return err
			}
			if !d.IsDir() && registro.Suportado(caminho) {
				arquivos = append(arquivos, caminho)
			}
			return nil
		})
		if err != nil {
			return nil, err
		}
	}
	slices.Sort(arquivos)
	return slices.Compact(arquivos), nil // remove repetidos
}

type resultado struct {
	arquivo string
	acc     *estatisticas.Acumulador
	err     error
}

// Processar lê todos os arquivos e junta as estatísticas.
//
// Se um arquivo não puder ser lido, os outros continuam; o erro volta no
// final (todos os erros juntos com errors.Join). Se o ctx for cancelado
// (Ctrl+C), os workers param e o erro é o do context.
func Processar(ctx context.Context, arquivos []string, op Opcoes) (*estatisticas.Acumulador, error) {
	workers := max(1, min(op.Workers, len(arquivos)))

	trabalhos := make(chan string)
	resultados := make(chan resultado)

	// 1) FAN-OUT: N workers disputam os arquivos do canal "trabalhos".
	var wg sync.WaitGroup
	for range workers {
		wg.Go(func() {
			for arquivo := range trabalhos {
				acc, err := processarArquivo(ctx, arquivo, op.LimiteLento)
				resultados <- resultado{arquivo, acc, err}
			}
		})
	}

	// 2) Alimenta os workers e fecha o canal no fim (ou se cancelarem).
	go func() {
		defer close(trabalhos)
		for _, a := range arquivos {
			select {
			case trabalhos <- a:
			case <-ctx.Done():
				return
			}
		}
	}()

	// 3) Fecha "resultados" quando o último worker terminar.
	go func() {
		wg.Wait()
		close(resultados)
	}()

	// 4) FAN-IN: só esta goroutine mexe no total, então não precisa de lock.
	total := estatisticas.Novo(op.LimiteLento)
	var erros []error
	for r := range resultados {
		if r.err != nil {
			if !errors.Is(r.err, context.Canceled) {
				erros = append(erros, fmt.Errorf("%s: %w", r.arquivo, r.err))
			}
			continue
		}
		total.Juntar(r.acc)
	}

	if err := ctx.Err(); err != nil {
		return total, err
	}
	return total, errors.Join(erros...)
}

// abrir devolve um leitor do conteúdo do arquivo, descompactando se for .gz.
// Repare: quem lê não sabe (nem precisa saber) se o arquivo era compactado.
func abrir(caminho string) (io.ReadCloser, error) {
	f, err := os.Open(caminho)
	if err != nil {
		return nil, err
	}
	if !strings.HasSuffix(strings.ToLower(caminho), ".gz") {
		return f, nil
	}
	gz, err := gzip.NewReader(f)
	if err != nil {
		f.Close()
		return nil, fmt.Errorf("gzip: %w", err)
	}
	return leitorComFechamento{Reader: gz, fechar: func() error {
		return errors.Join(gz.Close(), f.Close())
	}}, nil
}

// leitorComFechamento junta um io.Reader com a função que fecha tudo.
type leitorComFechamento struct {
	io.Reader
	fechar func() error
}

func (l leitorComFechamento) Close() error { return l.fechar() }

func processarArquivo(ctx context.Context, caminho string, limiteLento time.Duration) (*estatisticas.Acumulador, error) {
	parser, err := registro.ParserPara(caminho)
	if err != nil {
		return nil, err
	}
	leitor, err := abrir(caminho)
	if err != nil {
		return nil, err
	}
	defer leitor.Close()

	acc := estatisticas.Novo(limiteLento)
	resumo := estatisticas.ResumoArquivo{Nome: caminho, Formato: parser.Nome()}

	scanner := bufio.NewScanner(leitor)
	scanner.Buffer(make([]byte, 64*1024), 1024*1024) // aceita linhas de até 1 MB
	numero := 0
	for scanner.Scan() {
		numero++
		if numero%1000 == 0 { // de tempos em tempos, vê se pediram para parar
			if err := ctx.Err(); err != nil {
				return nil, err
			}
		}
		linha := strings.TrimSpace(scanner.Text())
		if linha == "" {
			continue
		}
		r, err := parser.Parse(linha)
		if err != nil {
			acc.AdicionarInvalida(caminho, numero, err)
			resumo.Invalidas++
			continue
		}
		acc.Adicionar(r)
		resumo.Validas++
	}
	if err := scanner.Err(); err != nil {
		return nil, fmt.Errorf("linha %d: %w", numero+1, err)
	}
	acc.RegistrarArquivo(resumo)
	return acc, nil
}
