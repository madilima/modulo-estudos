package main

import (
	"context"
	"time"

	"biblioteca/internal/biblioteca"
)

// carregarExemplos preenche o acervo para dar para testar a API na hora.
//
// O truque do relógio: um serviço criado com um relógio "20 dias atrás"
// cria empréstimos antigos no MESMO repositório. Assim, ao subir a API, já
// existe um empréstimo atrasado. É a injeção de dependência ajudando até fora
// dos testes. (Os ISBNs são fictícios, mas com dígito verificador válido.)
func carregarExemplos(ctx context.Context, repo biblioteca.Repositorio, regras biblioteca.Config) error {
	agora := time.Now()
	haDias := func(n int) func() time.Time {
		return func() time.Time { return agora.AddDate(0, 0, -n) }
	}
	passado := biblioteca.NovoServico(repo, haDias(20), regras)

	livros := []biblioteca.DadosLivro{
		{ISBN: "978-85-7232-227-0", Titulo: "Dom Casmurro", Autor: "Machado de Assis", Ano: 1899, Exemplares: 2},
		{ISBN: "978-85-08-01483-5", Titulo: "Memórias Póstumas de Brás Cubas", Autor: "Machado de Assis", Ano: 1881, Exemplares: 2},
		{ISBN: "978-85-359-0012-5", Titulo: "O Cortiço", Autor: "Aluísio Azevedo", Ano: 1890, Exemplares: 1},
		{ISBN: "978-85-7326-117-2", Titulo: "Iracema", Autor: "José de Alencar", Ano: 1865, Exemplares: 1},
		{ISBN: "978-85-8285-015-2", Titulo: "Triste Fim de Policarpo Quaresma", Autor: "Lima Barreto", Ano: 1915, Exemplares: 1},
		{ISBN: "978-85-209-0413-8", Titulo: "Macunaíma", Autor: "Mário de Andrade", Ano: 1928, Exemplares: 1},
		{ISBN: "978-85-01-03567-7", Titulo: "Vidas Secas", Autor: "Graciliano Ramos", Ano: 1938, Exemplares: 3},
		{ISBN: "978-85-325-1145-4", Titulo: "O Quinze", Autor: "Rachel de Queiroz", Ano: 1930, Exemplares: 1},
		{ISBN: "978-85-325-0896-6", Titulo: "A Hora da Estrela", Autor: "Clarice Lispector", Ano: 1977, Exemplares: 2},
		{ISBN: "978-85-209-1009-2", Titulo: "Grande Sertão: Veredas", Autor: "João Guimarães Rosa", Ano: 1956, Exemplares: 1},
	}
	for _, l := range livros {
		if _, err := passado.CadastrarLivro(ctx, l); err != nil {
			return err
		}
	}

	leitores := []biblioteca.DadosLeitor{
		{Nome: "Ana Lima", Email: "ana@exemplo.com"},
		{Nome: "Bruno Costa", Email: "bruno@exemplo.com"},
		{Nome: "Carla Dias", Email: "carla@exemplo.com"},
	}
	for _, l := range leitores {
		if _, err := passado.CadastrarLeitor(ctx, l); err != nil {
			return err
		}
	}

	// Bruno pegou Dom Casmurro há 20 dias (prazo de 14): está ATRASADO.
	if _, err := passado.Emprestar(ctx, 1, 2); err != nil {
		return err
	}
	// Ana pegou O Cortiço (o único exemplar) e Vidas Secas há 3 dias.
	recente := biblioteca.NovoServico(repo, haDias(3), regras)
	for _, livroID := range []int{3, 7} {
		if _, err := recente.Emprestar(ctx, livroID, 1); err != nil {
			return err
		}
	}
	return nil
}
