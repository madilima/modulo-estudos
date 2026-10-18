// Package biblioteca é o coração da aplicação: os tipos do domínio
// (Livro, Leitor, Emprestimo), as regras de negócio (Servico) e a
// interface do repositório que o serviço precisa.
//
// Este pacote não sabe nada de HTTP nem de banco de dados. Por isso as
// regras podem ser testadas sozinhas, e trocar a memória por PostgreSQL
// (ou a API HTTP por gRPC) não mexe numa linha daqui.
package biblioteca

import "time"

// Livro é um título do acervo, com uma quantidade de exemplares físicos.
type Livro struct {
	ID          int
	ISBN        string // só dígitos (13)
	Titulo      string
	Autor       string
	Ano         int
	Exemplares  int // quantos a biblioteca tem
	Emprestados int // quantos estão com leitores agora
}

// Disponiveis é quantos exemplares estão na estante.
func (l Livro) Disponiveis() int { return l.Exemplares - l.Emprestados }

// Leitor é quem pega livros emprestados.
type Leitor struct {
	ID       int
	Nome     string
	Email    string
	CriadoEm time.Time
}

// Emprestimo é a retirada de um exemplar por um leitor.
type Emprestimo struct {
	ID            int
	LivroID       int
	LeitorID      int
	RetiradoEm    time.Time
	DevolverAte   time.Time // um DIA (meia-noite no fuso da biblioteca): vale até o fim dele
	DevolvidoEm   time.Time // zero = ainda não devolvido
	Renovacoes    int
	MultaCentavos int64
}

// Ativo diz se o livro ainda está com o leitor.
func (e Emprestimo) Ativo() bool { return e.DevolvidoEm.IsZero() }

// Situacao de um empréstimo, para filtros e respostas.
type Situacao string

const (
	SituacaoQualquer  Situacao = ""
	SituacaoAtivo     Situacao = "ativo" // no prazo ou atrasado
	SituacaoNoPrazo   Situacao = "no_prazo"
	SituacaoAtrasado  Situacao = "atrasado"
	SituacaoDevolvido Situacao = "devolvido"
)

// SituacaoLeitor resume o que um leitor pode ou não fazer agora.
type SituacaoLeitor struct {
	Leitor                 Leitor
	Ativos                 []Emprestimo
	Atrasados              int
	PodeEmprestar          bool
	Motivo                 string // por que não pode (vazio se pode)
	MultasCobradasCentavos int64  // soma das multas dos livros já devolvidos
	MultaPendenteCentavos  int64  // multa que os atrasados gerariam se devolvidos hoje
}

// Pagina é um pedaço de uma lista grande. É genérica: serve para qualquer T.
type Pagina[T any] struct {
	Itens     []T
	Total     int
	Pagina    int
	PorPagina int
}
