// Comando api: sobe a API HTTP da biblioteca.
//
//	go run ./cmd/api
//
// Configuração por variáveis de ambiente (o padrão em containers e na nuvem):
//
//	PORTA          porta HTTP (padrão 8080)
//	API_CHAVE      chave exigida no cabeçalho X-API-Key nas escritas (vazia = sem proteção)
//	LOG_FORMATO    "texto" (padrão) ou "json"
//	DADOS_EXEMPLO  "true" (padrão) carrega livros, leitores e empréstimos de exemplo
//
// Exemplo:  PORTA=9000 API_CHAVE=segredo LOG_FORMATO=json go run ./cmd/api
package main

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"syscall"
	"time"
	_ "time/tzdata" // embute o banco de fusos horários no binário (funciona até em container mínimo)

	"biblioteca/internal/api"
	"biblioteca/internal/biblioteca"
	"biblioteca/internal/memoria"
)

func main() {
	if err := executar(); err != nil {
		slog.Error("encerrando com erro", "erro", err)
		os.Exit(1)
	}
}

type config struct {
	porta        string
	chave        string
	logJSON      bool
	dadosExemplo bool
}

func valorOu(nome, padrao string) string {
	if v, ok := os.LookupEnv(nome); ok && v != "" {
		return v
	}
	return padrao
}

func lerConfig() (config, error) {
	c := config{porta: valorOu("PORTA", "8080"), chave: os.Getenv("API_CHAVE")}
	if _, err := strconv.Atoi(c.porta); err != nil {
		return c, fmt.Errorf("PORTA %q inválida", c.porta)
	}
	switch formato := valorOu("LOG_FORMATO", "texto"); formato {
	case "texto":
	case "json":
		c.logJSON = true
	default:
		return c, fmt.Errorf("LOG_FORMATO %q inválido (use texto ou json)", formato)
	}
	exemplo, err := strconv.ParseBool(valorOu("DADOS_EXEMPLO", "true"))
	if err != nil {
		return c, fmt.Errorf("DADOS_EXEMPLO: %w", err)
	}
	c.dadosExemplo = exemplo
	return c, nil
}

func executar() error {
	cfg, err := lerConfig()
	if err != nil {
		return err
	}

	var handler slog.Handler = slog.NewTextHandler(os.Stdout, nil)
	if cfg.logJSON {
		handler = slog.NewJSONHandler(os.Stdout, nil)
	}
	logger := slog.New(handler)
	slog.SetDefault(logger)

	fuso, err := time.LoadLocation("America/Sao_Paulo")
	if err != nil {
		return err
	}
	regras := biblioteca.ConfigPadrao()
	regras.Fuso = fuso
	repo := memoria.Novo()
	svc := biblioteca.NovoServico(repo, time.Now, regras)

	// O ctx é cancelado no Ctrl+C (SIGINT) ou quando o Docker/Kubernetes
	// pede para o processo parar (SIGTERM).
	ctx, parar := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer parar()

	if cfg.dadosExemplo {
		if err := carregarExemplos(ctx, repo, regras); err != nil {
			return fmt.Errorf("dados de exemplo: %w", err)
		}
		logger.Info("dados de exemplo carregados", "livros", 10, "leitores", 3, "emprestimos", 3)
	}
	if cfg.chave == "" {
		logger.Warn("API_CHAVE vazia: escritas sem proteção (use só em desenvolvimento)")
	}

	srv := &http.Server{
		Addr:              ":" + cfg.porta,
		Handler:           api.Novo(svc, logger, cfg.chave),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
		ErrorLog:          slog.NewLogLogger(handler, slog.LevelWarn), // erros internos do net/http no mesmo log
	}

	erroServidor := make(chan error, 1)
	go func() {
		logger.Info("servidor no ar", "endereco", "http://localhost:"+cfg.porta)
		erroServidor <- srv.ListenAndServe()
	}()

	select {
	case err := <-erroServidor: // ex.: a porta já está em uso
		if !errors.Is(err, http.ErrServerClosed) {
			return err
		}
		return nil
	case <-ctx.Done():
	}

	logger.Info("desligando: esperando as requisições em andamento")
	ctxDesligar, cancelar := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelar()
	if err := srv.Shutdown(ctxDesligar); err != nil {
		return fmt.Errorf("desligar: %w", err)
	}
	logger.Info("servidor desligado")
	return nil
}
