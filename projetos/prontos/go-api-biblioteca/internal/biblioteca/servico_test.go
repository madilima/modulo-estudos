// Pacote biblioteca_test (de fora): precisamos importar o memoria, que
// importa o biblioteca. Um teste "de dentro" (package biblioteca) que
// importasse o memoria seria um ciclo de importação, e o Go não deixa.
package biblioteca_test

import (
	"context"
	"errors"
	"fmt"
	"sync"
	"testing"
	"time"

	"biblioteca/internal/biblioteca"
	"biblioteca/internal/memoria"
)

var fuso = time.FixedZone("BRT", -3*60*60)

// relogio é um relógio falso: o teste decide que horas são.
type relogio struct {
	mu sync.Mutex
	t  time.Time
}

func (r *relogio) Agora() time.Time {
	r.mu.Lock()
	defer r.mu.Unlock()
	return r.t
}

func (r *relogio) Ir(t time.Time) {
	r.mu.Lock()
	defer r.mu.Unlock()
	r.t = t
}

func (r *relogio) AvancarDias(n int) { r.Ir(r.Agora().AddDate(0, 0, n)) }

type cenario struct {
	svc     *biblioteca.Servico
	relogio *relogio
	ctx     context.Context
}

// novoCenario: 1º de outubro de 2026, 10h, com um serviço vazio.
func novoCenario(t *testing.T) *cenario {
	t.Helper()
	r := &relogio{t: time.Date(2026, 10, 1, 10, 0, 0, 0, fuso)}
	cfg := biblioteca.ConfigPadrao()
	cfg.Fuso = fuso
	return &cenario{
		svc:     biblioteca.NovoServico(memoria.Novo(), r.Agora, cfg),
		relogio: r,
		ctx:     t.Context(), // Go 1.24+: cancelado quando o teste termina
	}
}

// Os "deve..." param o teste no primeiro erro inesperado (t.Fatal).
func (c *cenario) deveLivro(t *testing.T, exemplares int) biblioteca.Livro {
	t.Helper()
	isbns := []string{"9788572322270", "9788508014835", "9788535900125", "9788573261172", "9788582850152"}
	n, _ := c.svc.ListarLivros(c.ctx, biblioteca.FiltroLivros{})
	l, err := c.svc.CadastrarLivro(c.ctx, biblioteca.DadosLivro{
		ISBN: isbns[n.Total], Titulo: fmt.Sprintf("Livro %d", n.Total+1), Autor: "Autora", Ano: 1990, Exemplares: exemplares,
	})
	if err != nil {
		t.Fatal(err)
	}
	return l
}

func (c *cenario) deveLeitor(t *testing.T, nome string) biblioteca.Leitor {
	t.Helper()
	l, err := c.svc.CadastrarLeitor(c.ctx, biblioteca.DadosLeitor{Nome: nome, Email: nome + "@exemplo.com"})
	if err != nil {
		t.Fatal(err)
	}
	return l
}

func (c *cenario) deveEmprestar(t *testing.T, livroID, leitorID int) biblioteca.Emprestimo {
	t.Helper()
	e, err := c.svc.Emprestar(c.ctx, livroID, leitorID)
	if err != nil {
		t.Fatalf("Emprestar(%d, %d): %v", livroID, leitorID, err)
	}
	return e
}

func esperarErro(t *testing.T, err, alvo error) {
	t.Helper()
	if !errors.Is(err, alvo) {
		t.Fatalf("erro = %v, queria %v", err, alvo)
	}
}

func TestCadastrarLivroJuntaTodosOsErros(t *testing.T) {
	c := novoCenario(t)
	_, err := c.svc.CadastrarLivro(c.ctx, biblioteca.DadosLivro{
		ISBN: "978-85-7232-227-9", Titulo: "  ", Autor: "", Ano: 2027, Exemplares: 0,
	})
	ev, ok := errors.AsType[*biblioteca.ErroValidacao](err)
	if !ok {
		t.Fatalf("erro = %v, queria *ErroValidacao", err)
	}
	for _, campo := range []string{"isbn", "titulo", "autor", "ano", "exemplares"} {
		if _, tem := ev.Campos[campo]; !tem {
			t.Errorf("faltou o campo %q em %v", campo, ev.Campos)
		}
	}
	if ev.Campos["ano"] != "deve estar entre 1450 e 2026" {
		t.Errorf("mensagem do ano = %q (o ano máximo vem do relógio)", ev.Campos["ano"])
	}
}

func TestISBNComHifensEDuplicado(t *testing.T) {
	c := novoCenario(t)
	l, err := c.svc.CadastrarLivro(c.ctx, biblioteca.DadosLivro{
		ISBN: "978-85-7232-227-0", Titulo: "Dom Casmurro", Autor: "Machado de Assis", Ano: 1899, Exemplares: 2,
	})
	if err != nil {
		t.Fatal(err)
	}
	if l.ISBN != "9788572322270" {
		t.Errorf("ISBN salvo = %q, queria só dígitos", l.ISBN)
	}
	_, err = c.svc.CadastrarLivro(c.ctx, biblioteca.DadosLivro{
		ISBN: "9788572322270", Titulo: "Outro", Autor: "X", Ano: 2000, Exemplares: 1,
	})
	esperarErro(t, err, biblioteca.ErrISBNDuplicado)
}

func TestEmprestarEDevolverNoPrazo(t *testing.T) {
	c := novoCenario(t)
	livro := c.deveLivro(t, 2)
	ana := c.deveLeitor(t, "ana")

	e := c.deveEmprestar(t, livro.ID, ana.ID)
	if want := time.Date(2026, 10, 15, 0, 0, 0, 0, fuso); !e.DevolverAte.Equal(want) {
		t.Errorf("DevolverAte = %v, queria %v (hoje + 14 dias)", e.DevolverAte, want)
	}
	if l, _ := c.svc.BuscarLivro(c.ctx, livro.ID); l.Disponiveis() != 1 {
		t.Errorf("disponíveis = %d, queria 1", l.Disponiveis())
	}

	c.relogio.AvancarDias(10)
	e, err := c.svc.Devolver(c.ctx, e.ID)
	if err != nil {
		t.Fatal(err)
	}
	if e.MultaCentavos != 0 || e.Ativo() {
		t.Errorf("multa = %d, ativo = %t", e.MultaCentavos, e.Ativo())
	}
	if l, _ := c.svc.BuscarLivro(c.ctx, livro.ID); l.Disponiveis() != 2 {
		t.Errorf("disponíveis = %d, queria 2", l.Disponiveis())
	}
	_, err = c.svc.Devolver(c.ctx, e.ID)
	esperarErro(t, err, biblioteca.ErrEmprestimoEncerrado)
}

// O prazo vale até o FIM do dia: 23h59 do dia 15 ainda está no prazo.
func TestPrazoEmDiasDeCalendario(t *testing.T) {
	casos := []struct {
		quando   time.Time
		atraso   int
		situacao biblioteca.Situacao
	}{
		{time.Date(2026, 10, 15, 23, 59, 0, 0, fuso), 0, biblioteca.SituacaoNoPrazo},
		{time.Date(2026, 10, 16, 0, 1, 0, 0, fuso), 1, biblioteca.SituacaoAtrasado},
		{time.Date(2026, 10, 20, 9, 0, 0, 0, fuso), 5, biblioteca.SituacaoAtrasado},
		// 02h UTC do dia 16 ainda é dia 15 no fuso da biblioteca (23h):
		{time.Date(2026, 10, 16, 2, 0, 0, 0, time.UTC), 0, biblioteca.SituacaoNoPrazo},
	}
	for _, tc := range casos {
		t.Run(tc.quando.String(), func(t *testing.T) {
			c := novoCenario(t)
			e := c.deveEmprestar(t, c.deveLivro(t, 1).ID, c.deveLeitor(t, "ana").ID)
			c.relogio.Ir(tc.quando)
			if got := c.svc.DiasDeAtraso(e); got != tc.atraso {
				t.Errorf("dias de atraso = %d, queria %d", got, tc.atraso)
			}
			if got := c.svc.SituacaoDe(e); got != tc.situacao {
				t.Errorf("situação = %q, queria %q", got, tc.situacao)
			}
		})
	}
}

func TestMultaPorDiaComTeto(t *testing.T) {
	casos := []struct {
		diasDepois int
		multa      int64
	}{
		{14, 0},     // no último dia do prazo
		{15, 200},   // 1 dia: R$ 2,00
		{19, 1_000}, // 5 dias: R$ 10,00
		{39, 5_000}, // 25 dias: exatamente o teto
		{60, 5_000}, // 46 dias: limitado ao teto de R$ 50,00
	}
	for _, tc := range casos {
		t.Run(fmt.Sprintf("%d dias", tc.diasDepois), func(t *testing.T) {
			c := novoCenario(t)
			e := c.deveEmprestar(t, c.deveLivro(t, 1).ID, c.deveLeitor(t, "ana").ID)
			c.relogio.AvancarDias(tc.diasDepois)
			e, err := c.svc.Devolver(c.ctx, e.ID)
			if err != nil {
				t.Fatal(err)
			}
			if e.MultaCentavos != tc.multa {
				t.Errorf("multa = %d, queria %d", e.MultaCentavos, tc.multa)
			}
		})
	}
}

func TestRegrasQueImpedemOEmprestimo(t *testing.T) {
	t.Run("livro indisponível", func(t *testing.T) {
		c := novoCenario(t)
		livro := c.deveLivro(t, 1)
		c.deveEmprestar(t, livro.ID, c.deveLeitor(t, "ana").ID)
		_, err := c.svc.Emprestar(c.ctx, livro.ID, c.deveLeitor(t, "bia").ID)
		esperarErro(t, err, biblioteca.ErrLivroIndisponivel)
	})

	t.Run("mesmo livro duas vezes", func(t *testing.T) {
		c := novoCenario(t)
		livro, ana := c.deveLivro(t, 3), c.deveLeitor(t, "ana")
		c.deveEmprestar(t, livro.ID, ana.ID)
		_, err := c.svc.Emprestar(c.ctx, livro.ID, ana.ID)
		esperarErro(t, err, biblioteca.ErrJaEstaComOLeitor)
	})

	t.Run("limite de 3 livros", func(t *testing.T) {
		c := novoCenario(t)
		ana := c.deveLeitor(t, "ana")
		for range 3 {
			c.deveEmprestar(t, c.deveLivro(t, 1).ID, ana.ID)
		}
		_, err := c.svc.Emprestar(c.ctx, c.deveLivro(t, 1).ID, ana.ID)
		esperarErro(t, err, biblioteca.ErrLimiteEmprestimos)
	})

	t.Run("leitor com atraso", func(t *testing.T) {
		c := novoCenario(t)
		ana := c.deveLeitor(t, "ana")
		c.deveEmprestar(t, c.deveLivro(t, 1).ID, ana.ID)
		c.relogio.AvancarDias(20)
		_, err := c.svc.Emprestar(c.ctx, c.deveLivro(t, 1).ID, ana.ID)
		esperarErro(t, err, biblioteca.ErrLeitorComAtraso)
	})

	t.Run("ids que não existem", func(t *testing.T) {
		c := novoCenario(t)
		livro, ana := c.deveLivro(t, 1), c.deveLeitor(t, "ana")
		_, err := c.svc.Emprestar(c.ctx, 999, ana.ID)
		esperarErro(t, err, biblioteca.ErrNaoEncontrado)
		_, err = c.svc.Emprestar(c.ctx, livro.ID, 999)
		esperarErro(t, err, biblioteca.ErrNaoEncontrado)
		_, err = c.svc.Devolver(c.ctx, 999)
		esperarErro(t, err, biblioteca.ErrNaoEncontrado)
	})
}

func TestRenovacao(t *testing.T) {
	c := novoCenario(t)
	e := c.deveEmprestar(t, c.deveLivro(t, 1).ID, c.deveLeitor(t, "ana").ID)

	for i := 1; i <= 2; i++ {
		var err error
		if e, err = c.svc.Renovar(c.ctx, e.ID); err != nil {
			t.Fatalf("renovação %d: %v", i, err)
		}
	}
	if want := time.Date(2026, 10, 29, 0, 0, 0, 0, fuso); !e.DevolverAte.Equal(want) || e.Renovacoes != 2 {
		t.Errorf("DevolverAte = %v, renovações = %d", e.DevolverAte, e.Renovacoes)
	}
	_, err := c.svc.Renovar(c.ctx, e.ID)
	esperarErro(t, err, biblioteca.ErrLimiteRenovacoes)

	c2 := novoCenario(t)
	atrasado := c2.deveEmprestar(t, c2.deveLivro(t, 1).ID, c2.deveLeitor(t, "bia").ID)
	c2.relogio.AvancarDias(15)
	_, err = c2.svc.Renovar(c2.ctx, atrasado.ID)
	esperarErro(t, err, biblioteca.ErrRenovacaoAtrasado)
}

func TestLivroComEmprestimos(t *testing.T) {
	c := novoCenario(t)
	livro := c.deveLivro(t, 3)
	c.deveEmprestar(t, livro.ID, c.deveLeitor(t, "ana").ID)
	c.deveEmprestar(t, livro.ID, c.deveLeitor(t, "bia").ID)

	esperarErro(t, c.svc.RemoverLivro(c.ctx, livro.ID), biblioteca.ErrLivroComEmprestimos)

	_, err := c.svc.AtualizarLivro(c.ctx, livro.ID, biblioteca.DadosLivro{
		ISBN: livro.ISBN, Titulo: livro.Titulo, Autor: livro.Autor, Ano: livro.Ano, Exemplares: 1,
	})
	var ev *biblioteca.ErroValidacao
	if !errors.As(err, &ev) || ev.Campos["exemplares"] == "" {
		t.Fatalf("erro = %v, queria validação de exemplares", err)
	}

	atualizado, err := c.svc.AtualizarLivro(c.ctx, livro.ID, biblioteca.DadosLivro{
		ISBN: livro.ISBN, Titulo: "Novo título", Autor: livro.Autor, Ano: livro.Ano, Exemplares: 2,
	})
	if err != nil || atualizado.Titulo != "Novo título" || atualizado.Disponiveis() != 0 {
		t.Errorf("AtualizarLivro = %+v, %v", atualizado, err)
	}
}

func TestCadastrarLeitor(t *testing.T) {
	casos := []struct {
		nome, email string
		campo       string // campo com erro; "" = deve dar certo
	}{
		{"Ana Lima", "ana@exemplo.com", ""},
		{"Ana Lima", "  ANA.LIMA@Exemplo.COM ", ""},
		{"Al", "al@exemplo.com", "nome"},
		{"Ana Lima", "ana.exemplo.com", "email"},
		{"Ana Lima", "ana@localhost", "email"},
		{"Ana Lima", "Ana <ana@exemplo.com>", "email"},
	}
	for _, tc := range casos {
		t.Run(tc.email, func(t *testing.T) {
			c := novoCenario(t)
			l, err := c.svc.CadastrarLeitor(c.ctx, biblioteca.DadosLeitor{Nome: tc.nome, Email: tc.email})
			if tc.campo == "" {
				if err != nil {
					t.Fatal(err)
				}
				if l.Email != "ana@exemplo.com" && l.Email != "ana.lima@exemplo.com" {
					t.Errorf("e-mail salvo = %q (deveria estar em minúsculas e sem espaços)", l.Email)
				}
				return
			}
			ev, ok := errors.AsType[*biblioteca.ErroValidacao](err)
			if !ok || ev.Campos[tc.campo] == "" {
				t.Errorf("erro = %v, queria problema no campo %q", err, tc.campo)
			}
		})
	}

	c := novoCenario(t)
	c.deveLeitor(t, "ana")
	_, err := c.svc.CadastrarLeitor(c.ctx, biblioteca.DadosLeitor{Nome: "Outra Ana", Email: "ANA@exemplo.com"})
	esperarErro(t, err, biblioteca.ErrEmailDuplicado)
}

func TestSituacaoDoLeitor(t *testing.T) {
	c := novoCenario(t)
	ana := c.deveLeitor(t, "ana")
	e1 := c.deveEmprestar(t, c.deveLivro(t, 1).ID, ana.ID)
	c.deveEmprestar(t, c.deveLivro(t, 1).ID, ana.ID)

	sit, err := c.svc.Situacao(c.ctx, ana.ID)
	if err != nil || !sit.PodeEmprestar || len(sit.Ativos) != 2 {
		t.Fatalf("situação = %+v, %v", sit, err)
	}

	c.relogio.AvancarDias(17) // 3 dias de atraso nos dois
	c.svc.Devolver(c.ctx, e1.ID)
	sit, _ = c.svc.Situacao(c.ctx, ana.ID)
	if sit.PodeEmprestar || sit.Atrasados != 1 || sit.Motivo != biblioteca.ErrLeitorComAtraso.Mensagem {
		t.Errorf("situação = %+v", sit)
	}
	if sit.MultasCobradasCentavos != 600 || sit.MultaPendenteCentavos != 600 {
		t.Errorf("multas: cobradas %d, pendente %d; queria 600 e 600", sit.MultasCobradasCentavos, sit.MultaPendenteCentavos)
	}
}

func TestListarEmprestimosPorSituacao(t *testing.T) {
	c := novoCenario(t)
	ana, bia := c.deveLeitor(t, "ana"), c.deveLeitor(t, "bia")
	e1 := c.deveEmprestar(t, c.deveLivro(t, 2).ID, ana.ID)
	c.relogio.AvancarDias(10)
	c.deveEmprestar(t, c.deveLivro(t, 2).ID, bia.ID) // vence 10 dias depois do primeiro
	c.deveEmprestar(t, c.deveLivro(t, 2).ID, ana.ID)
	c.relogio.AvancarDias(5) // o primeiro (de 01/10) passa do prazo
	c.svc.Devolver(c.ctx, 2)

	contar := func(f biblioteca.FiltroEmprestimos) int {
		t.Helper()
		lista, err := c.svc.ListarEmprestimos(c.ctx, f)
		if err != nil {
			t.Fatal(err)
		}
		return len(lista)
	}
	casos := []struct {
		filtro biblioteca.FiltroEmprestimos
		want   int
	}{
		{biblioteca.FiltroEmprestimos{}, 3},
		{biblioteca.FiltroEmprestimos{Situacao: biblioteca.SituacaoAtivo}, 2},
		{biblioteca.FiltroEmprestimos{Situacao: biblioteca.SituacaoAtrasado}, 1},
		{biblioteca.FiltroEmprestimos{Situacao: biblioteca.SituacaoNoPrazo}, 1},
		{biblioteca.FiltroEmprestimos{Situacao: biblioteca.SituacaoDevolvido}, 1},
		{biblioteca.FiltroEmprestimos{LeitorID: ana.ID}, 2},
		{biblioteca.FiltroEmprestimos{LeitorID: ana.ID, Situacao: biblioteca.SituacaoAtrasado}, 1},
	}
	for _, tc := range casos {
		if got := contar(tc.filtro); got != tc.want {
			t.Errorf("ListarEmprestimos(%+v) = %d itens, queria %d", tc.filtro, got, tc.want)
		}
	}
	if c.svc.SituacaoDe(e1) != biblioteca.SituacaoAtrasado {
		t.Errorf("e1 deveria estar atrasado")
	}

	_, err := c.svc.ListarEmprestimos(c.ctx, biblioteca.FiltroEmprestimos{Situacao: "perdido"})
	if _, ok := errors.AsType[*biblioteca.ErroValidacao](err); !ok {
		t.Errorf("erro = %v, queria validação", err)
	}
	_, err = c.svc.ListarEmprestimos(c.ctx, biblioteca.FiltroEmprestimos{LeitorID: 42})
	esperarErro(t, err, biblioteca.ErrNaoEncontrado)
}

func TestListarLivrosComBuscaEPaginacao(t *testing.T) {
	c := novoCenario(t)
	dados := []biblioteca.DadosLivro{
		{"9788572322270", "Dom Casmurro", "Machado de Assis", 1899, 1},
		{"9788508014835", "Memórias Póstumas de Brás Cubas", "Machado de Assis", 1881, 2},
		{"9788535900125", "O Cortiço", "Aluísio Azevedo", 1890, 1},
	}
	for _, d := range dados {
		if _, err := c.svc.CadastrarLivro(c.ctx, d); err != nil {
			t.Fatal(err)
		}
	}
	c.deveEmprestar(t, 1, c.deveLeitor(t, "ana").ID) // Dom Casmurro fica sem exemplar

	pag, _ := c.svc.ListarLivros(c.ctx, biblioteca.FiltroLivros{Busca: "MACHADO"})
	if pag.Total != 2 {
		t.Errorf("busca por autor: total = %d, queria 2", pag.Total)
	}
	pag, _ = c.svc.ListarLivros(c.ctx, biblioteca.FiltroLivros{Busca: "machado", SoDisponiveis: true})
	if pag.Total != 1 || pag.Itens[0].Titulo != "Memórias Póstumas de Brás Cubas" {
		t.Errorf("só disponíveis = %+v", pag)
	}
	pag, _ = c.svc.ListarLivros(c.ctx, biblioteca.FiltroLivros{Pagina: 2, PorPagina: 2})
	if pag.Total != 3 || len(pag.Itens) != 1 || pag.Itens[0].ID != 3 {
		t.Errorf("página 2 = %+v", pag)
	}
}

// Cinquenta leitores tentam pegar o ÚLTIMO exemplar ao mesmo tempo.
// Rode com -race: sem o mutex do serviço, mais de um conseguiria.
func TestUltimoExemplarComConcorrencia(t *testing.T) {
	c := novoCenario(t)
	livro := c.deveLivro(t, 1)
	leitores := make([]biblioteca.Leitor, 50)
	for i := range leitores {
		leitores[i] = c.deveLeitor(t, fmt.Sprintf("leitor%02d", i))
	}

	var (
		wg                sync.WaitGroup
		mu                sync.Mutex
		sucessos, recusas int
	)
	for _, l := range leitores {
		wg.Go(func() {
			_, err := c.svc.Emprestar(c.ctx, livro.ID, l.ID)
			mu.Lock()
			defer mu.Unlock()
			switch {
			case err == nil:
				sucessos++
			case errors.Is(err, biblioteca.ErrLivroIndisponivel):
				recusas++
			default:
				t.Errorf("erro inesperado: %v", err)
			}
		})
	}
	wg.Wait()

	if sucessos != 1 || recusas != 49 {
		t.Errorf("sucessos = %d, recusas = %d; queria 1 e 49", sucessos, recusas)
	}
	if l, _ := c.svc.BuscarLivro(c.ctx, livro.ID); l.Emprestados != 1 {
		t.Errorf("emprestados = %d, queria 1", l.Emprestados)
	}
}
