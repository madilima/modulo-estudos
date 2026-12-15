package biblioteca

import (
	"errors"
	"maps"
	"slices"
	"strings"
)

// ErrNaoEncontrado é devolvido (embrulhado com %w) quando um ID não existe.
var ErrNaoEncontrado = errors.New("não encontrado")

// ErroRegra é uma regra de negócio que impediu a operação.
// O Codigo é estável (para programas); a Mensagem é para pessoas.
type ErroRegra struct {
	Codigo   string
	Mensagem string
}

func (e *ErroRegra) Error() string { return e.Mensagem }

// As regras são ponteiros fixos: errors.Is(err, ErrLivroIndisponivel) funciona.
var (
	ErrLivroIndisponivel   = &ErroRegra{"livro_indisponivel", "não há exemplar disponível deste livro"}
	ErrLimiteEmprestimos   = &ErroRegra{"limite_emprestimos", "o leitor já está com o máximo de livros permitido"}
	ErrLeitorComAtraso     = &ErroRegra{"leitor_com_atraso", "o leitor tem empréstimo atrasado e precisa devolver antes"}
	ErrJaEstaComOLeitor    = &ErroRegra{"ja_emprestado", "o leitor já está com um exemplar deste livro"}
	ErrEmprestimoEncerrado = &ErroRegra{"emprestimo_encerrado", "este empréstimo já foi devolvido"}
	ErrLimiteRenovacoes    = &ErroRegra{"limite_renovacoes", "o empréstimo já foi renovado o máximo de vezes"}
	ErrRenovacaoAtrasado   = &ErroRegra{"renovacao_atrasado", "empréstimo atrasado não pode ser renovado"}
	ErrLivroComEmprestimos = &ErroRegra{"livro_com_emprestimos", "o livro tem exemplares emprestados"}
	ErrISBNDuplicado       = &ErroRegra{"isbn_duplicado", "já existe um livro com este ISBN"}
	ErrEmailDuplicado      = &ErroRegra{"email_duplicado", "já existe um leitor com este e-mail"}
)

// ErroValidacao junta todos os campos inválidos de uma vez, para quem
// preenche o formulário corrigir tudo de uma vez (e não um erro por vez).
type ErroValidacao struct {
	Campos map[string]string // campo -> problema
}

func (e *ErroValidacao) Error() string {
	var partes []string
	for _, campo := range slices.Sorted(maps.Keys(e.Campos)) {
		partes = append(partes, campo+": "+e.Campos[campo])
	}
	return "dados inválidos (" + strings.Join(partes, "; ") + ")"
}

// validador acumula problemas e devolve nil se não houver nenhum.
type validador struct {
	campos map[string]string
}

func (v *validador) checar(ok bool, campo, problema string) {
	if ok {
		return
	}
	if v.campos == nil {
		v.campos = map[string]string{}
	}
	if _, jaTem := v.campos[campo]; !jaTem { // guarda o primeiro problema de cada campo
		v.campos[campo] = problema
	}
}

func (v *validador) erro() error {
	if len(v.campos) == 0 {
		return nil // ATENÇÃO: nil "puro", não um *ErroValidacao nil (veja o cap. 12)
	}
	return &ErroValidacao{Campos: v.campos}
}
