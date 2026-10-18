// Comando analisador: lê logs de acesso HTTP (Nginx ou JSON lines, com ou
// sem gzip) e mostra um relatório com status, latência, endpoints, IPs e
// tráfego por hora.
//
// Uso:
//
//	go run ./cmd/analisador [opções] arquivo-ou-pasta...
//
// Exemplos:
//
//	go run ./cmd/analisador dados
//	go run ./cmd/analisador -top 3 -lento 500ms dados/servidor-b
//	go run ./cmd/analisador -formato json dados > resumo.json
//
// Códigos de saída: 0 = ok; 1 = algum arquivo não pôde ser lido;
// 2 = uso incorreto; 130 = interrompido com Ctrl+C.
package main

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"os/signal"
	"runtime"
	"strings"
	"time"

	"analisador/internal/processador"
	"analisador/internal/relatorio"
)

func main() {
	// O ctx é cancelado no Ctrl+C: os workers param no meio do arquivo.
	ctx, parar := signal.NotifyContext(context.Background(), os.Interrupt)
	codigo := executar(ctx, os.Args[1:], os.Stdout, os.Stderr)
	parar()
	os.Exit(codigo) // os.Exit não roda os defers, por isso o parar() acima
}

// executar tem tudo o que o main faria, mas recebe os argumentos e onde
// escrever, e devolve o código de saída. Assim dá para testar.
func executar(ctx context.Context, args []string, saida, erros io.Writer) int {
	fs := flag.NewFlagSet("analisador", flag.ContinueOnError)
	fs.SetOutput(erros)
	top := fs.Int("top", 5, "tamanho dos rankings (endpoints, IPs e status)")
	formato := fs.String("formato", "texto", `formato da saída: "texto" ou "json"`)
	workers := fs.Int("workers", runtime.NumCPU(), "quantos arquivos processar ao mesmo tempo")
	lento := fs.Duration("lento", time.Second, "a partir de quanto tempo a requisição é lenta (ex.: 500ms, 2s)")
	fs.Usage = func() {
		fmt.Fprintln(erros, "uso: analisador [opções] arquivo-ou-pasta...")
		fmt.Fprintln(erros, "\nLê logs .log (Nginx) e .jsonl (JSON lines), também compactados com .gz.")
		fmt.Fprintln(erros, "\nopções:")
		fs.PrintDefaults()
	}

	if err := fs.Parse(args); err != nil {
		if errors.Is(err, flag.ErrHelp) { // -h ou -help
			return 0
		}
		return 2
	}

	var problemas []string
	if fs.NArg() == 0 {
		problemas = append(problemas, "informe pelo menos um arquivo ou pasta")
	}
	if *top < 1 {
		problemas = append(problemas, "-top deve ser pelo menos 1")
	}
	if *workers < 1 {
		problemas = append(problemas, "-workers deve ser pelo menos 1")
	}
	if *formato != "texto" && *formato != "json" {
		problemas = append(problemas, fmt.Sprintf("-formato %q inválido (use texto ou json)", *formato))
	}
	if len(problemas) > 0 {
		for _, p := range problemas {
			fmt.Fprintln(erros, "analisador:", p)
		}
		fs.Usage()
		return 2
	}

	arquivos, err := processador.ListarArquivos(fs.Args())
	if err != nil {
		fmt.Fprintln(erros, "analisador:", err)
		return 1
	}
	if len(arquivos) == 0 {
		fmt.Fprintln(erros, "analisador: nenhum arquivo de log encontrado")
		return 1
	}

	inicio := time.Now()
	acc, err := processador.Processar(ctx, arquivos, processador.Opcoes{Workers: *workers, LimiteLento: *lento})
	if errors.Is(err, context.Canceled) {
		fmt.Fprintln(erros, "\nanalisador: interrompido")
		return 130
	}
	codigo := 0
	if err != nil {
		// errors.Join separa os erros com \n: indentamos cada um.
		fmt.Fprintf(erros, "⚠️  alguns arquivos não foram lidos:\n  %s\n\n",
			strings.ReplaceAll(err.Error(), "\n", "\n  "))
		codigo = 1
	}

	resumo := acc.Resumir(*top)
	if *formato == "json" {
		err = relatorio.JSON(saida, resumo)
	} else {
		err = relatorio.Texto(saida, resumo)
	}
	if err != nil {
		fmt.Fprintln(erros, "analisador: escrever relatório:", err)
		return 1
	}

	// Vai para o stderr para não misturar com o JSON do stdout.
	fmt.Fprintf(erros, "\n%d arquivo(s) processado(s) em %v com até %d worker(s)\n",
		len(arquivos), time.Since(inicio).Round(time.Millisecond), min(*workers, len(arquivos)))
	return codigo
}
