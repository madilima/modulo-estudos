// Package memoria guarda os dados da biblioteca em maps, na memória.
//
// Implementa biblioteca.Repositorio sem nem importar a interface por nome:
// em Go, basta ter os métodos. Os dados somem quando o programa termina;
// para persistir, crie um pacote postgres (ou sqlite) com os mesmos métodos.
package memoria

import (
	"context"
	"fmt"
	"maps"
	"slices"
	"sync"

	"biblioteca/internal/biblioteca"
)

// Repositorio é seguro para uso concorrente: o servidor HTTP atende
// cada requisição numa goroutine. RWMutex = muitas leituras ao mesmo
// tempo, mas escrita sozinha.
type Repositorio struct {
	mu          sync.RWMutex
	livros      map[int]biblioteca.Livro
	leitores    map[int]biblioteca.Leitor
	emprestimos map[int]biblioteca.Emprestimo
	ultimoID    struct{ livro, leitor, emprestimo int }
}

func Novo() *Repositorio {
	return &Repositorio{
		livros:      map[int]biblioteca.Livro{},
		leitores:    map[int]biblioteca.Leitor{},
		emprestimos: map[int]biblioteca.Emprestimo{},
	}
}

// Garante em tempo de compilação que *Repositorio implementa a interface.
var _ biblioteca.Repositorio = (*Repositorio)(nil)

func naoEncontrado(oQue string, id int) error {
	return fmt.Errorf("%s %d: %w", oQue, id, biblioteca.ErrNaoEncontrado)
}

// ---------- Livros ----------

func (r *Repositorio) InserirLivro(_ context.Context, l biblioteca.Livro) (biblioteca.Livro, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.ultimoID.livro++
	l.ID = r.ultimoID.livro
	r.livros[l.ID] = l // o map guarda uma CÓPIA da struct
	return l, nil
}

func (r *Repositorio) AtualizarLivro(_ context.Context, l biblioteca.Livro) error {
	r.mu.Lock()
	defer r.mu.Unlock()
	if _, ok := r.livros[l.ID]; !ok {
		return naoEncontrado("livro", l.ID)
	}
	r.livros[l.ID] = l
	return nil
}

func (r *Repositorio) BuscarLivro(_ context.Context, id int) (biblioteca.Livro, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	l, ok := r.livros[id]
	if !ok {
		return biblioteca.Livro{}, naoEncontrado("livro", id)
	}
	return l, nil
}

func (r *Repositorio) BuscarLivroPorISBN(_ context.Context, isbn string) (biblioteca.Livro, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	for _, l := range r.livros {
		if l.ISBN == isbn {
			return l, nil
		}
	}
	return biblioteca.Livro{}, fmt.Errorf("livro com ISBN %s: %w", isbn, biblioteca.ErrNaoEncontrado)
}

func (r *Repositorio) ListarLivros(_ context.Context) ([]biblioteca.Livro, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	return slices.Collect(maps.Values(r.livros)), nil // um slice NOVO: quem recebe pode mexer à vontade
}

func (r *Repositorio) RemoverLivro(_ context.Context, id int) error {
	r.mu.Lock()
	defer r.mu.Unlock()
	if _, ok := r.livros[id]; !ok {
		return naoEncontrado("livro", id)
	}
	delete(r.livros, id)
	return nil
}

// ---------- Leitores ----------

func (r *Repositorio) InserirLeitor(_ context.Context, l biblioteca.Leitor) (biblioteca.Leitor, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.ultimoID.leitor++
	l.ID = r.ultimoID.leitor
	r.leitores[l.ID] = l
	return l, nil
}

func (r *Repositorio) BuscarLeitor(_ context.Context, id int) (biblioteca.Leitor, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	l, ok := r.leitores[id]
	if !ok {
		return biblioteca.Leitor{}, naoEncontrado("leitor", id)
	}
	return l, nil
}

func (r *Repositorio) BuscarLeitorPorEmail(_ context.Context, email string) (biblioteca.Leitor, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	for _, l := range r.leitores {
		if l.Email == email {
			return l, nil
		}
	}
	return biblioteca.Leitor{}, fmt.Errorf("leitor com e-mail %s: %w", email, biblioteca.ErrNaoEncontrado)
}

// ---------- Empréstimos ----------

func (r *Repositorio) InserirEmprestimo(_ context.Context, e biblioteca.Emprestimo) (biblioteca.Emprestimo, error) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.ultimoID.emprestimo++
	e.ID = r.ultimoID.emprestimo
	r.emprestimos[e.ID] = e
	return e, nil
}

func (r *Repositorio) AtualizarEmprestimo(_ context.Context, e biblioteca.Emprestimo) error {
	r.mu.Lock()
	defer r.mu.Unlock()
	if _, ok := r.emprestimos[e.ID]; !ok {
		return naoEncontrado("empréstimo", e.ID)
	}
	r.emprestimos[e.ID] = e
	return nil
}

func (r *Repositorio) BuscarEmprestimo(_ context.Context, id int) (biblioteca.Emprestimo, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	e, ok := r.emprestimos[id]
	if !ok {
		return biblioteca.Emprestimo{}, naoEncontrado("empréstimo", id)
	}
	return e, nil
}

func (r *Repositorio) ListarEmprestimos(_ context.Context, leitorID int) ([]biblioteca.Emprestimo, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()
	var lista []biblioteca.Emprestimo
	for _, e := range r.emprestimos {
		if leitorID == 0 || e.LeitorID == leitorID {
			lista = append(lista, e)
		}
	}
	return lista, nil
}
