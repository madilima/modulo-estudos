package api

import (
	"time"

	"biblioteca/internal/biblioteca"
)

// DTOs (Data Transfer Objects): o formato do JSON da API.
//
// São separados dos tipos do domínio de propósito: dá para mudar o JSON
// (renomear um campo, juntar dados calculados) sem mexer nas regras, e
// campos internos nunca vazam para fora por acidente.

type livroJSON struct {
	ID          int    `json:"id"`
	ISBN        string `json:"isbn"`
	Titulo      string `json:"titulo"`
	Autor       string `json:"autor"`
	Ano         int    `json:"ano"`
	Exemplares  int    `json:"exemplares"`
	Disponiveis int    `json:"disponiveis"`
}

func paraLivroJSON(l biblioteca.Livro) livroJSON {
	return livroJSON{
		ID: l.ID, ISBN: l.ISBN, Titulo: l.Titulo, Autor: l.Autor, Ano: l.Ano,
		Exemplares: l.Exemplares, Disponiveis: l.Disponiveis(),
	}
}

// entradaLivro é o corpo do POST e do PUT de /livros.
type entradaLivro struct {
	ISBN       string `json:"isbn"`
	Titulo     string `json:"titulo"`
	Autor      string `json:"autor"`
	Ano        int    `json:"ano"`
	Exemplares int    `json:"exemplares"`
}

func (e entradaLivro) dados() biblioteca.DadosLivro {
	return biblioteca.DadosLivro{ISBN: e.ISBN, Titulo: e.Titulo, Autor: e.Autor, Ano: e.Ano, Exemplares: e.Exemplares}
}

type leitorJSON struct {
	ID       int       `json:"id"`
	Nome     string    `json:"nome"`
	Email    string    `json:"email"`
	CriadoEm time.Time `json:"criado_em"`
}

func paraLeitorJSON(l biblioteca.Leitor) leitorJSON {
	return leitorJSON{ID: l.ID, Nome: l.Nome, Email: l.Email, CriadoEm: l.CriadoEm}
}

type entradaLeitor struct {
	Nome  string `json:"nome"`
	Email string `json:"email"`
}

// situacaoLeitorJSON "embute" o leitorJSON: os campos dele aparecem no
// mesmo nível do JSON ({"id":1,"nome":...,"pode_emprestar":true}).
type situacaoLeitorJSON struct {
	leitorJSON
	EmprestimosAtivos      []emprestimoJSON `json:"emprestimos_ativos"`
	Atrasados              int              `json:"atrasados"`
	PodeEmprestar          bool             `json:"pode_emprestar"`
	Motivo                 string           `json:"motivo,omitempty"`
	MultasCobradasCentavos int64            `json:"multas_cobradas_centavos"`
	MultaPendenteCentavos  int64            `json:"multa_pendente_centavos"`
}

type emprestimoJSON struct {
	ID            int       `json:"id"`
	LivroID       int       `json:"livro_id"`
	LeitorID      int       `json:"leitor_id"`
	RetiradoEm    time.Time `json:"retirado_em"`
	DevolverAte   string    `json:"devolver_ate"` // só a data: "2026-10-15"
	DevolvidoEm   time.Time `json:"devolvido_em,omitzero"`
	Renovacoes    int       `json:"renovacoes"`
	Situacao      string    `json:"situacao"`
	DiasAtraso    int       `json:"dias_atraso"`
	MultaCentavos int64     `json:"multa_centavos"`
}

func (a *API) paraEmprestimoJSON(e biblioteca.Emprestimo) emprestimoJSON {
	return emprestimoJSON{
		ID: e.ID, LivroID: e.LivroID, LeitorID: e.LeitorID,
		RetiradoEm:    e.RetiradoEm,
		DevolverAte:   e.DevolverAte.Format(time.DateOnly), // time.DateOnly = "2006-01-02"
		DevolvidoEm:   e.DevolvidoEm,
		Renovacoes:    e.Renovacoes,
		Situacao:      string(a.svc.SituacaoDe(e)),
		DiasAtraso:    a.svc.DiasDeAtraso(e),
		MultaCentavos: e.MultaCentavos,
	}
}

func (a *API) paraListaEmprestimosJSON(lista []biblioteca.Emprestimo) []emprestimoJSON {
	saida := make([]emprestimoJSON, 0, len(lista)) // [] no JSON, nunca null
	for _, e := range lista {
		saida = append(saida, a.paraEmprestimoJSON(e))
	}
	return saida
}

type entradaEmprestimo struct {
	LivroID  int `json:"livro_id"`
	LeitorID int `json:"leitor_id"`
}

// paginaJSON é genérica: serve para páginas de qualquer tipo.
type paginaJSON[T any] struct {
	Itens     []T `json:"itens"`
	Total     int `json:"total"`
	Pagina    int `json:"pagina"`
	PorPagina int `json:"por_pagina"`
}

// converterPagina transforma Pagina[D] (domínio) em paginaJSON[J] (API).
func converterPagina[D, J any](p biblioteca.Pagina[D], converter func(D) J) paginaJSON[J] {
	itens := make([]J, 0, len(p.Itens))
	for _, item := range p.Itens {
		itens = append(itens, converter(item))
	}
	return paginaJSON[J]{Itens: itens, Total: p.Total, Pagina: p.Pagina, PorPagina: p.PorPagina}
}
