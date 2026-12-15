package memoria

import (
	"context"
	"errors"
	"testing"

	"biblioteca/internal/biblioteca"
)

func TestNaoEncontrado(t *testing.T) {
	r := Novo()
	ctx := context.Background()
	erros := []error{
		func() error { _, err := r.BuscarLivro(ctx, 1); return err }(),
		func() error { _, err := r.BuscarLivroPorISBN(ctx, "9788572322270"); return err }(),
		func() error { _, err := r.BuscarLeitor(ctx, 1); return err }(),
		func() error { _, err := r.BuscarLeitorPorEmail(ctx, "a@b.com"); return err }(),
		func() error { _, err := r.BuscarEmprestimo(ctx, 1); return err }(),
		r.AtualizarLivro(ctx, biblioteca.Livro{ID: 1}),
		r.AtualizarEmprestimo(ctx, biblioteca.Emprestimo{ID: 1}),
		r.RemoverLivro(ctx, 1),
	}
	for i, err := range erros {
		if !errors.Is(err, biblioteca.ErrNaoEncontrado) {
			t.Errorf("operação %d: erro = %v, queria ErrNaoEncontrado", i, err)
		}
	}
}

// Quem recebe dados do repositório recebe CÓPIAS: mexer nelas não altera o que está guardado.
func TestDevolveCopias(t *testing.T) {
	r := Novo()
	ctx := context.Background()
	l, _ := r.InserirLivro(ctx, biblioteca.Livro{Titulo: "Original", Exemplares: 1})

	l.Titulo = "Alterado fora"
	lista, _ := r.ListarLivros(ctx)
	lista[0].Titulo = "Alterado na lista"

	guardado, _ := r.BuscarLivro(ctx, l.ID)
	if guardado.Titulo != "Original" {
		t.Errorf("título guardado = %q; o repositório deveria guardar uma cópia", guardado.Titulo)
	}
}

func TestIDsSequenciaisEFiltroPorLeitor(t *testing.T) {
	r := Novo()
	ctx := context.Background()
	for i := range 3 {
		e, _ := r.InserirEmprestimo(ctx, biblioteca.Emprestimo{LeitorID: i%2 + 1})
		if e.ID != i+1 {
			t.Errorf("ID = %d, queria %d", e.ID, i+1)
		}
	}
	doLeitor1, _ := r.ListarEmprestimos(ctx, 1)
	todos, _ := r.ListarEmprestimos(ctx, 0)
	if len(doLeitor1) != 2 || len(todos) != 3 {
		t.Errorf("leitor 1: %d, todos: %d; queria 2 e 3", len(doLeitor1), len(todos))
	}
}
