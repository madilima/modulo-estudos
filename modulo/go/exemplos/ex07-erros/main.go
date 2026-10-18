// Exemplo 7: tratamento de erros em Go.
//
// Caso de uso: saque numa conta, com erros sentinela, erro com dados
// (tipo próprio), embrulho com %w, errors.Is / errors.As / errors.AsType,
// errors.Join e panic/recover.
//
// Rode com:  go run ./ex07-erros
package main

import (
	"errors"
	"fmt"
	"strconv"
)

// 1) Erros sentinela: valores fixos, comparados com errors.Is.
var (
	ErrSaldoInsuficiente = errors.New("saldo insuficiente")
	ErrContaBloqueada    = errors.New("conta bloqueada")
)

// 2) Tipo de erro próprio: carrega dados extras sobre o problema.
type ErroValidacao struct {
	Campo  string
	Motivo string
}

// Qualquer tipo com o método Error() string é um error.
func (e *ErroValidacao) Error() string {
	return fmt.Sprintf("campo %q inválido: %s", e.Campo, e.Motivo)
}

type Conta struct {
	Numero    string
	Saldo     int64 // centavos
	Bloqueada bool
}

func (c *Conta) Sacar(valor int64) error {
	if valor <= 0 {
		return &ErroValidacao{Campo: "valor", Motivo: "deve ser maior que zero"}
	}
	if c.Bloqueada {
		return ErrContaBloqueada
	}
	if valor > c.Saldo {
		// 3) %w "embrulha" o erro original, acrescentando contexto.
		return fmt.Errorf("sacar %d de %d: %w", valor, c.Saldo, ErrSaldoInsuficiente)
	}
	c.Saldo -= valor
	return nil
}

// Uma camada acima, que acrescenta mais contexto.
func processarSaque(c *Conta, valor int64) error {
	if err := c.Sacar(valor); err != nil {
		return fmt.Errorf("conta %s: %w", c.Numero, err)
	}
	return nil
}

func explicar(err error) string {
	// errors.Is percorre a cadeia de erros embrulhados procurando o sentinela.
	if errors.Is(err, ErrSaldoInsuficiente) {
		return "oferecer o limite do cheque especial"
	}
	if errors.Is(err, ErrContaBloqueada) {
		return "orientar a procurar a agência"
	}
	// errors.As encontra um erro de um TIPO e preenche a variável.
	var ev *ErroValidacao
	if errors.As(err, &ev) {
		return "corrigir o campo " + ev.Campo
	}
	return "erro inesperado: registrar no log"
}

// 4) errors.Join: juntar vários erros (ex.: validar um formulário inteiro).
type Cadastro struct {
	Nome  string
	Idade string
	Email string
}

func validar(c Cadastro) error {
	var erros []error
	if c.Nome == "" {
		erros = append(erros, &ErroValidacao{"nome", "obrigatório"})
	}
	if idade, err := strconv.Atoi(c.Idade); err != nil {
		erros = append(erros, &ErroValidacao{"idade", "não é um número"})
	} else if idade < 18 {
		erros = append(erros, &ErroValidacao{"idade", "menor de idade"})
	}
	if len(c.Email) < 5 {
		erros = append(erros, &ErroValidacao{"email", "muito curto"})
	}
	return errors.Join(erros...) // nil se a lista estiver vazia
}

// 5) panic/recover: transformar um panic num error (ex.: na borda de um servidor).
func executarComSeguranca(nome string, f func()) (err error) {
	defer func() {
		if r := recover(); r != nil {
			err = fmt.Errorf("%s entrou em pânico: %v", nome, r)
		}
	}()
	f()
	return nil
}

func main() {
	fmt.Println("=== 1. ERROS COMO VALORES ===")
	contas := []*Conta{
		{Numero: "001", Saldo: 50_000},
		{Numero: "002", Saldo: 10_000},
		{Numero: "003", Saldo: 90_000, Bloqueada: true},
	}
	saques := []struct {
		conta *Conta
		valor int64
	}{
		{contas[0], 20_000},
		{contas[1], 25_000},
		{contas[2], 1_000},
		{contas[0], -5},
	}
	for _, s := range saques {
		err := processarSaque(s.conta, s.valor)
		if err != nil {
			fmt.Printf("❌ %v\n   -> %s\n", err, explicar(err))
			continue
		}
		fmt.Printf("✅ conta %s sacou %d, saldo agora %d\n", s.conta.Numero, s.valor, s.conta.Saldo)
	}

	fmt.Println("\n=== 2. A CADEIA DE ERROS ===")
	err := processarSaque(contas[1], 99_999)
	fmt.Println("mensagem completa:", err)
	fmt.Println("Unwrap 1x        :", errors.Unwrap(err))
	fmt.Println("Unwrap 2x        :", errors.Unwrap(errors.Unwrap(err)))
	fmt.Println("== compara só o topo:", err == ErrSaldoInsuficiente,
		"| errors.Is olha a cadeia:", errors.Is(err, ErrSaldoInsuficiente))

	// errors.AsType (Go 1.26+): como errors.As, mas sem declarar a variável antes.
	err = processarSaque(contas[0], 0)
	if ev, ok := errors.AsType[*ErroValidacao](err); ok {
		fmt.Println("AsType achou o campo:", ev.Campo)
	}

	fmt.Println("\n=== 3. errors.Join ===")
	err = validar(Cadastro{Nome: "", Idade: "16", Email: "a@b"})
	fmt.Println(err) // um erro por linha
	fmt.Println("tem erro de validação?", errors.As(err, new(*ErroValidacao)))
	fmt.Println("cadastro ok:", validar(Cadastro{"Bia", "30", "bia@exemplo.com"}))

	fmt.Println("\n=== 4. PANIC E RECOVER ===")
	err = executarComSeguranca("relatório", func() {
		var notas []int
		fmt.Println(notas[3]) // índice fora do slice: panic
	})
	fmt.Println("recuperado:", err)

	err = executarComSeguranca("tarefa ok", func() {})
	fmt.Println("sem pânico:", err)
}
