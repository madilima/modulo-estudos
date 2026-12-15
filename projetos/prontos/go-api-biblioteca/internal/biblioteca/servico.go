package biblioteca

import (
	"context"
	"errors"
	"fmt"
	"math"
	"net/mail"
	"slices"
	"strings"
	"sync"
	"time"
	"unicode/utf8"
)

// Config reúne as regras que a biblioteca pode ajustar.
type Config struct {
	PrazoDias           int   // prazo de um empréstimo novo
	DiasRenovacao       int   // quantos dias cada renovação acrescenta
	MaxRenovacoes       int   // renovações por empréstimo
	MaxEmprestimos      int   // livros ao mesmo tempo por leitor
	MultaDiariaCentavos int64 // por dia de atraso
	MultaMaximaCentavos int64 // teto da multa de um empréstimo
	Fuso                *time.Location
}

// ConfigPadrao: 14 dias, 2 renovações de 7 dias, 3 livros, R$ 2,00/dia até R$ 50,00.
func ConfigPadrao() Config {
	return Config{
		PrazoDias:           14,
		DiasRenovacao:       7,
		MaxRenovacoes:       2,
		MaxEmprestimos:      3,
		MultaDiariaCentavos: 200,
		MultaMaximaCentavos: 5_000,
		Fuso:                time.UTC,
	}
}

// Servico aplica as regras de negócio.
type Servico struct {
	repo  Repositorio
	agora func() time.Time // injetado: nos testes, um relógio que a gente controla
	cfg   Config

	// mu serializa as operações que LEEM, CONFEREM e GRAVAM (ex.: emprestar o
	// último exemplar). Sem ele, duas requisições ao mesmo tempo poderiam ver
	// "1 disponível" e as duas levarem o livro. Com banco de dados, isso seria
	// uma transação (e um SELECT ... FOR UPDATE ou um UPDATE condicional).
	mu sync.Mutex
}

// NovoServico cria o serviço. agora == nil usa time.Now.
func NovoServico(repo Repositorio, agora func() time.Time, cfg Config) *Servico {
	if agora == nil {
		agora = time.Now
	}
	if cfg.Fuso == nil {
		cfg.Fuso = time.UTC
	}
	return &Servico{repo: repo, agora: agora, cfg: cfg}
}

// Config devolve as regras em uso.
func (s *Servico) Config() Config { return s.cfg }

// ---------- Datas ----------

func inicioDoDia(t time.Time, fuso *time.Location) time.Time {
	a, m, d := t.In(fuso).Date()
	return time.Date(a, m, d, 0, 0, 0, 0, fuso)
}

func (s *Servico) hoje() time.Time { return inicioDoDia(s.agora(), s.cfg.Fuso) }

// DiasDeAtraso conta dias de CALENDÁRIO depois do DevolverAte: devolver no
// próprio dia do prazo, mesmo às 23h59, não é atraso. Para um empréstimo
// já devolvido, conta até o dia da devolução.
func (s *Servico) DiasDeAtraso(e Emprestimo) int {
	referencia := s.hoje()
	if !e.Ativo() {
		referencia = inicioDoDia(e.DevolvidoEm, s.cfg.Fuso)
	}
	dias := math.Round(referencia.Sub(e.DevolverAte).Hours() / 24) // Round: dias de 23h ou 25h no horário de verão
	return max(0, int(dias))
}

// SituacaoDe classifica o empréstimo agora.
func (s *Servico) SituacaoDe(e Emprestimo) Situacao {
	switch {
	case !e.Ativo():
		return SituacaoDevolvido
	case s.DiasDeAtraso(e) > 0:
		return SituacaoAtrasado
	default:
		return SituacaoNoPrazo
	}
}

func (s *Servico) multa(diasAtraso int) int64 {
	return min(int64(diasAtraso)*s.cfg.MultaDiariaCentavos, s.cfg.MultaMaximaCentavos)
}

// ---------- Livros ----------

// DadosLivro é o que se informa para cadastrar ou atualizar um livro.
type DadosLivro struct {
	ISBN       string
	Titulo     string
	Autor      string
	Ano        int
	Exemplares int
}

func (s *Servico) validarLivro(d DadosLivro) (DadosLivro, error) {
	d.ISBN = NormalizarISBN(d.ISBN)
	d.Titulo = strings.TrimSpace(d.Titulo)
	d.Autor = strings.TrimSpace(d.Autor)
	anoAtual := s.agora().In(s.cfg.Fuso).Year()

	var v validador
	v.checar(ISBNValido(d.ISBN), "isbn", "ISBN-13 inválido")
	v.checar(d.Titulo != "", "titulo", "obrigatório")
	v.checar(utf8.RuneCountInString(d.Titulo) <= 200, "titulo", "no máximo 200 caracteres")
	v.checar(d.Autor != "", "autor", "obrigatório")
	v.checar(d.Ano >= 1450 && d.Ano <= anoAtual, "ano", fmt.Sprintf("deve estar entre 1450 e %d", anoAtual))
	v.checar(d.Exemplares >= 1 && d.Exemplares <= 100, "exemplares", "deve estar entre 1 e 100")
	return d, v.erro()
}

// isbnEmUso devolve ErrISBNDuplicado se outro livro (com ID != ignorar) já usa o ISBN.
func (s *Servico) isbnEmUso(ctx context.Context, isbn string, ignorar int) error {
	outro, err := s.repo.BuscarLivroPorISBN(ctx, isbn)
	switch {
	case errors.Is(err, ErrNaoEncontrado):
		return nil
	case err != nil:
		return err
	case outro.ID != ignorar:
		return ErrISBNDuplicado
	}
	return nil
}

func (s *Servico) CadastrarLivro(ctx context.Context, d DadosLivro) (Livro, error) {
	d, err := s.validarLivro(d)
	if err != nil {
		return Livro{}, err
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	if err := s.isbnEmUso(ctx, d.ISBN, 0); err != nil {
		return Livro{}, err
	}
	return s.repo.InserirLivro(ctx, Livro{
		ISBN: d.ISBN, Titulo: d.Titulo, Autor: d.Autor, Ano: d.Ano, Exemplares: d.Exemplares,
	})
}

func (s *Servico) AtualizarLivro(ctx context.Context, id int, d DadosLivro) (Livro, error) {
	d, err := s.validarLivro(d)
	if err != nil {
		return Livro{}, err
	}
	s.mu.Lock()
	defer s.mu.Unlock()
	l, err := s.repo.BuscarLivro(ctx, id)
	if err != nil {
		return Livro{}, err
	}
	if err := s.isbnEmUso(ctx, d.ISBN, id); err != nil {
		return Livro{}, err
	}
	if d.Exemplares < l.Emprestados {
		return Livro{}, &ErroValidacao{Campos: map[string]string{
			"exemplares": fmt.Sprintf("não pode ser menor que os %d emprestados agora", l.Emprestados),
		}}
	}
	l.ISBN, l.Titulo, l.Autor, l.Ano, l.Exemplares = d.ISBN, d.Titulo, d.Autor, d.Ano, d.Exemplares
	return l, s.repo.AtualizarLivro(ctx, l)
}

func (s *Servico) BuscarLivro(ctx context.Context, id int) (Livro, error) {
	return s.repo.BuscarLivro(ctx, id)
}

// FiltroLivros: Busca procura no título e no autor (sem diferenciar maiúsculas).
type FiltroLivros struct {
	Busca         string
	SoDisponiveis bool
	Pagina        int
	PorPagina     int
}

func (s *Servico) ListarLivros(ctx context.Context, f FiltroLivros) (Pagina[Livro], error) {
	livros, err := s.repo.ListarLivros(ctx)
	if err != nil {
		return Pagina[Livro]{}, err
	}
	busca := strings.ToLower(strings.TrimSpace(f.Busca))
	livros = slices.DeleteFunc(livros, func(l Livro) bool { // DeleteFunc REMOVE quem devolver true
		if f.SoDisponiveis && l.Disponiveis() == 0 {
			return true
		}
		texto := strings.ToLower(l.Titulo + " " + l.Autor)
		return busca != "" && !strings.Contains(texto, busca)
	})
	slices.SortFunc(livros, func(a, b Livro) int { return a.ID - b.ID })
	return Paginar(livros, f.Pagina, f.PorPagina), nil
}

// Paginar recorta uma lista. pagina começa em 1; porPagina vai de 1 a 100 (0 = 20).
func Paginar[T any](itens []T, pagina, porPagina int) Pagina[T] {
	if porPagina == 0 {
		porPagina = 20
	}
	porPagina = max(1, min(porPagina, 100))
	pagina = max(1, pagina)
	inicio := min((pagina-1)*porPagina, len(itens))
	fim := min(inicio+porPagina, len(itens))
	return Pagina[T]{Itens: itens[inicio:fim], Total: len(itens), Pagina: pagina, PorPagina: porPagina}
}

func (s *Servico) RemoverLivro(ctx context.Context, id int) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	l, err := s.repo.BuscarLivro(ctx, id)
	if err != nil {
		return err
	}
	if l.Emprestados > 0 {
		return ErrLivroComEmprestimos
	}
	return s.repo.RemoverLivro(ctx, id)
}

// ---------- Leitores ----------

type DadosLeitor struct {
	Nome  string
	Email string
}

func emailValido(email string) bool {
	endereco, err := mail.ParseAddress(email) // aceita "Nome <a@b.com>": exigimos só o endereço
	if err != nil || endereco.Address != email {
		return false
	}
	_, dominio, _ := strings.Cut(email, "@")
	return strings.Contains(dominio, ".")
}

func (s *Servico) CadastrarLeitor(ctx context.Context, d DadosLeitor) (Leitor, error) {
	d.Nome = strings.TrimSpace(d.Nome)
	d.Email = strings.ToLower(strings.TrimSpace(d.Email))

	var v validador
	v.checar(utf8.RuneCountInString(d.Nome) >= 3, "nome", "deve ter pelo menos 3 letras")
	v.checar(emailValido(d.Email), "email", "e-mail inválido")
	if err := v.erro(); err != nil {
		return Leitor{}, err
	}

	s.mu.Lock()
	defer s.mu.Unlock()
	_, err := s.repo.BuscarLeitorPorEmail(ctx, d.Email)
	switch {
	case err == nil:
		return Leitor{}, ErrEmailDuplicado
	case !errors.Is(err, ErrNaoEncontrado):
		return Leitor{}, err
	}
	return s.repo.InserirLeitor(ctx, Leitor{Nome: d.Nome, Email: d.Email, CriadoEm: s.agora()})
}

func (s *Servico) BuscarLeitor(ctx context.Context, id int) (Leitor, error) {
	return s.repo.BuscarLeitor(ctx, id)
}

// Situacao diz se o leitor pode pegar livros e por quê.
func (s *Servico) Situacao(ctx context.Context, leitorID int) (SituacaoLeitor, error) {
	leitor, err := s.repo.BuscarLeitor(ctx, leitorID)
	if err != nil {
		return SituacaoLeitor{}, err
	}
	emprestimos, err := s.repo.ListarEmprestimos(ctx, leitorID)
	if err != nil {
		return SituacaoLeitor{}, err
	}

	sit := SituacaoLeitor{Leitor: leitor, Ativos: []Emprestimo{}}
	for _, e := range emprestimos {
		if !e.Ativo() {
			sit.MultasCobradasCentavos += e.MultaCentavos
			continue
		}
		sit.Ativos = append(sit.Ativos, e)
		if dias := s.DiasDeAtraso(e); dias > 0 {
			sit.Atrasados++
			sit.MultaPendenteCentavos += s.multa(dias)
		}
	}
	slices.SortFunc(sit.Ativos, func(a, b Emprestimo) int { return a.ID - b.ID })

	if err := s.podeEmprestar(sit.Atrasados, len(sit.Ativos)); err != nil {
		sit.Motivo = err.Error()
	} else {
		sit.PodeEmprestar = true
	}
	return sit, nil
}

func (s *Servico) podeEmprestar(atrasados, ativos int) error {
	switch {
	case atrasados > 0:
		return ErrLeitorComAtraso
	case ativos >= s.cfg.MaxEmprestimos:
		return ErrLimiteEmprestimos
	}
	return nil
}

// ---------- Empréstimos ----------

func (s *Servico) Emprestar(ctx context.Context, livroID, leitorID int) (Emprestimo, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	livro, err := s.repo.BuscarLivro(ctx, livroID)
	if err != nil {
		return Emprestimo{}, err
	}
	if _, err := s.repo.BuscarLeitor(ctx, leitorID); err != nil {
		return Emprestimo{}, err
	}
	doLeitor, err := s.repo.ListarEmprestimos(ctx, leitorID)
	if err != nil {
		return Emprestimo{}, err
	}

	ativos, atrasados, jaTem := 0, 0, false
	for _, e := range doLeitor {
		if !e.Ativo() {
			continue
		}
		ativos++
		if s.DiasDeAtraso(e) > 0 {
			atrasados++
		}
		if e.LivroID == livroID {
			jaTem = true
		}
	}
	// A ordem das regras importa: a mensagem mais útil primeiro.
	if err := s.podeEmprestar(atrasados, ativos); err != nil {
		return Emprestimo{}, err
	}
	if jaTem {
		return Emprestimo{}, ErrJaEstaComOLeitor
	}
	if livro.Disponiveis() <= 0 {
		return Emprestimo{}, ErrLivroIndisponivel
	}

	e, err := s.repo.InserirEmprestimo(ctx, Emprestimo{
		LivroID:     livroID,
		LeitorID:    leitorID,
		RetiradoEm:  s.agora(),
		DevolverAte: s.hoje().AddDate(0, 0, s.cfg.PrazoDias),
	})
	if err != nil {
		return Emprestimo{}, err
	}
	livro.Emprestados++
	return e, s.repo.AtualizarLivro(ctx, livro)
}

func (s *Servico) Devolver(ctx context.Context, emprestimoID int) (Emprestimo, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	e, err := s.repo.BuscarEmprestimo(ctx, emprestimoID)
	if err != nil {
		return Emprestimo{}, err
	}
	if !e.Ativo() {
		return Emprestimo{}, ErrEmprestimoEncerrado
	}
	e.DevolvidoEm = s.agora()
	e.MultaCentavos = s.multa(s.DiasDeAtraso(e))
	if err := s.repo.AtualizarEmprestimo(ctx, e); err != nil {
		return Emprestimo{}, err
	}

	livro, err := s.repo.BuscarLivro(ctx, e.LivroID)
	if err != nil {
		return Emprestimo{}, err
	}
	livro.Emprestados--
	return e, s.repo.AtualizarLivro(ctx, livro)
}

func (s *Servico) Renovar(ctx context.Context, emprestimoID int) (Emprestimo, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	e, err := s.repo.BuscarEmprestimo(ctx, emprestimoID)
	if err != nil {
		return Emprestimo{}, err
	}
	switch {
	case !e.Ativo():
		return Emprestimo{}, ErrEmprestimoEncerrado
	case s.DiasDeAtraso(e) > 0:
		return Emprestimo{}, ErrRenovacaoAtrasado
	case e.Renovacoes >= s.cfg.MaxRenovacoes:
		return Emprestimo{}, ErrLimiteRenovacoes
	}
	e.DevolverAte = e.DevolverAte.AddDate(0, 0, s.cfg.DiasRenovacao)
	e.Renovacoes++
	return e, s.repo.AtualizarEmprestimo(ctx, e)
}

func (s *Servico) BuscarEmprestimo(ctx context.Context, id int) (Emprestimo, error) {
	return s.repo.BuscarEmprestimo(ctx, id)
}

// FiltroEmprestimos: LeitorID 0 = todos os leitores.
type FiltroEmprestimos struct {
	LeitorID int
	Situacao Situacao
}

func (s *Servico) ListarEmprestimos(ctx context.Context, f FiltroEmprestimos) ([]Emprestimo, error) {
	switch f.Situacao {
	case SituacaoQualquer, SituacaoAtivo, SituacaoNoPrazo, SituacaoAtrasado, SituacaoDevolvido:
	default:
		return nil, &ErroValidacao{Campos: map[string]string{
			"situacao": "use ativo, no_prazo, atrasado ou devolvido",
		}}
	}
	if f.LeitorID != 0 {
		if _, err := s.repo.BuscarLeitor(ctx, f.LeitorID); err != nil {
			return nil, err
		}
	}
	emprestimos, err := s.repo.ListarEmprestimos(ctx, f.LeitorID)
	if err != nil {
		return nil, err
	}
	emprestimos = slices.DeleteFunc(emprestimos, func(e Emprestimo) bool {
		sit := s.SituacaoDe(e)
		switch f.Situacao {
		case SituacaoQualquer:
			return false
		case SituacaoAtivo:
			return sit == SituacaoDevolvido
		default:
			return sit != f.Situacao
		}
	})
	slices.SortFunc(emprestimos, func(a, b Emprestimo) int { return a.ID - b.ID })
	return emprestimos, nil
}
