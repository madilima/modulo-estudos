package biblioteca

import "context"

// Repositorio é o que o serviço precisa para guardar e buscar dados.
//
// Em Go, a interface fica com QUEM USA (aqui), não com quem implementa.
// O pacote memoria implementa sem nem citar esta interface; um futuro
// pacote postgres faria o mesmo.
//
// Todos os métodos recebem um context.Context: com um banco de verdade,
// é ele que cancela a consulta se o cliente HTTP desistir.
// Buscas por ID devolvem um erro que embrulha ErrNaoEncontrado.
type Repositorio interface {
	InserirLivro(ctx context.Context, l Livro) (Livro, error)
	AtualizarLivro(ctx context.Context, l Livro) error
	BuscarLivro(ctx context.Context, id int) (Livro, error)
	BuscarLivroPorISBN(ctx context.Context, isbn string) (Livro, error)
	ListarLivros(ctx context.Context) ([]Livro, error)
	RemoverLivro(ctx context.Context, id int) error

	InserirLeitor(ctx context.Context, l Leitor) (Leitor, error)
	BuscarLeitor(ctx context.Context, id int) (Leitor, error)
	BuscarLeitorPorEmail(ctx context.Context, email string) (Leitor, error)

	InserirEmprestimo(ctx context.Context, e Emprestimo) (Emprestimo, error)
	AtualizarEmprestimo(ctx context.Context, e Emprestimo) error
	BuscarEmprestimo(ctx context.Context, id int) (Emprestimo, error)
	// ListarEmprestimos filtra por leitor; leitorID 0 = de todos.
	ListarEmprestimos(ctx context.Context, leitorID int) ([]Emprestimo, error)
}
