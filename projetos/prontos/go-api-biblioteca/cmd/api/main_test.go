package main

import (
	"context"
	"testing"

	"biblioteca/internal/biblioteca"
	"biblioteca/internal/memoria"
)

func TestLerConfig(t *testing.T) {
	// t.Setenv muda a variável só durante este teste (e restaura no fim).
	t.Setenv("PORTA", "9000")
	t.Setenv("API_CHAVE", "segredo")
	t.Setenv("LOG_FORMATO", "json")
	t.Setenv("DADOS_EXEMPLO", "false")

	c, err := lerConfig()
	if err != nil {
		t.Fatal(err)
	}
	if c.porta != "9000" || c.chave != "segredo" || !c.logJSON || c.dadosExemplo {
		t.Errorf("config = %+v", c)
	}
}

func TestLerConfigPadroes(t *testing.T) {
	for _, nome := range []string{"PORTA", "API_CHAVE", "LOG_FORMATO", "DADOS_EXEMPLO"} {
		t.Setenv(nome, "")
	}
	c, err := lerConfig()
	if err != nil {
		t.Fatal(err)
	}
	if c.porta != "8080" || c.chave != "" || c.logJSON || !c.dadosExemplo {
		t.Errorf("padrões = %+v", c)
	}
}

func TestLerConfigInvalida(t *testing.T) {
	casos := map[string]string{"PORTA": "oitenta", "LOG_FORMATO": "xml", "DADOS_EXEMPLO": "talvez"}
	for nome, valor := range casos {
		t.Run(nome, func(t *testing.T) {
			t.Setenv(nome, valor)
			if _, err := lerConfig(); err == nil {
				t.Errorf("%s=%s deveria dar erro", nome, valor)
			}
		})
	}
}

func TestDadosDeExemplo(t *testing.T) {
	repo := memoria.Novo()
	ctx := context.Background()
	if err := carregarExemplos(ctx, repo, biblioteca.ConfigPadrao()); err != nil {
		t.Fatal(err)
	}
	svc := biblioteca.NovoServico(repo, nil, biblioteca.ConfigPadrao())
	atrasados, _ := svc.ListarEmprestimos(ctx, biblioteca.FiltroEmprestimos{Situacao: biblioteca.SituacaoAtrasado})
	if len(atrasados) != 1 || atrasados[0].LeitorID != 2 {
		t.Errorf("deveria haver 1 empréstimo atrasado (do Bruno): %+v", atrasados)
	}
	livros, _ := svc.ListarLivros(ctx, biblioteca.FiltroLivros{})
	if livros.Total != 10 {
		t.Errorf("livros = %d, queria 10", livros.Total)
	}
}
