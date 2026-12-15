// Exemplo 6: structs, métodos, ponteiros, composição e interfaces.
//
// Caso de uso: formas de pagamento de uma loja (Pix, cartão e boleto),
// cada uma com sua regra de taxa, processadas pela mesma interface.
//
// Rode com:  go run ./ex06-structs-interfaces
package main

import (
	"fmt"
	"strings"
)

// ---------- Um tipo com método String (implementa fmt.Stringer) ----------

// Centavos guarda dinheiro em inteiro (sem erro de arredondamento).
type Centavos int64

// String formata no padrão brasileiro: R$ 1.234,56
func (c Centavos) String() string {
	sinal := ""
	if c < 0 {
		sinal = "-"
		c = -c
	}
	reais := fmt.Sprint(int64(c) / 100)
	// coloca o ponto de milhar de trás para frente
	var partes []string
	for len(reais) > 3 {
		partes = append([]string{reais[len(reais)-3:]}, partes...)
		reais = reais[:len(reais)-3]
	}
	partes = append([]string{reais}, partes...)
	return fmt.Sprintf("%sR$ %s,%02d", sinal, strings.Join(partes, "."), int64(c)%100)
}

// ---------- Structs, métodos e ponteiros ----------

type Endereco struct {
	Cidade string
	UF     string
}

type Cliente struct {
	Nome     string
	Email    string
	Endereco // campo embutido (composição): os campos dele são "promovidos"
}

// Descricao tem receptor por VALOR: só lê, trabalha numa cópia.
func (c Cliente) Descricao() string {
	return fmt.Sprintf("%s <%s> de %s/%s", c.Nome, c.Email, c.Cidade, c.UF)
}

type Carrinho struct {
	Cliente Cliente
	itens   map[string]Centavos // minúsculo = privado do pacote
}

// NovoCarrinho é o "construtor" (convenção: função NewX / NovoX).
func NovoCarrinho(c Cliente) *Carrinho {
	return &Carrinho{Cliente: c, itens: map[string]Centavos{}}
}

// Adicionar tem receptor PONTEIRO: altera o carrinho original.
func (c *Carrinho) Adicionar(produto string, preco Centavos) {
	c.itens[produto] += preco
}

func (c *Carrinho) Total() Centavos {
	var total Centavos
	for _, preco := range c.itens {
		total += preco
	}
	return total
}

type Contador struct{ n int }

func (c Contador) IncrementarCopia()     { c.n++ } // ❌ altera a cópia
func (c *Contador) IncrementarPonteiro() { c.n++ } // ✅ altera o original

// ---------- Interfaces ----------

// MeioPagamento é qualquer tipo que saiba dizer seu nome e calcular a taxa.
// Em Go a implementação é IMPLÍCITA: não existe "implements".
type MeioPagamento interface {
	Nome() string
	Taxa(valor Centavos) Centavos
}

type Pix struct{ Chave string }

func (Pix) Nome() string                 { return "Pix" }
func (Pix) Taxa(valor Centavos) Centavos { return 0 }

type Cartao struct {
	Bandeira string
	Parcelas int
}

func (c Cartao) Nome() string {
	return fmt.Sprintf("Cartão %s em %dx", c.Bandeira, c.Parcelas)
}

// 2,99% à vista + 1,5% por parcela a partir da segunda.
func (c Cartao) Taxa(valor Centavos) Centavos {
	pontosBase := 299 + 150*(c.Parcelas-1)       // em centésimos de %
	return valor * Centavos(pontosBase) / 10_000 // trunca os décimos de centavo
}

type Boleto struct{ DiasVencimento int }

func (Boleto) Nome() string                 { return "Boleto" }
func (Boleto) Taxa(valor Centavos) Centavos { return 350 } // R$ 3,50 fixo

// Garante em tempo de compilação que os tipos implementam a interface.
var (
	_ MeioPagamento = Pix{}
	_ MeioPagamento = Cartao{}
	_ MeioPagamento = Boleto{}
)

// cobrar funciona com QUALQUER meio de pagamento: polimorfismo.
func cobrar(valor Centavos, meio MeioPagamento) Centavos {
	taxa := meio.Taxa(valor)
	fmt.Printf("  %-22s valor %12v  taxa %10v  loja recebe %12v\n",
		meio.Nome(), valor, taxa, valor-taxa)
	return valor - taxa
}

// detalhe usa type switch para tratar cada tipo concreto.
func detalhe(meio MeioPagamento) string {
	switch m := meio.(type) {
	case Pix:
		return "chave " + m.Chave
	case Cartao:
		if m.Parcelas > 1 {
			return "parcelado"
		}
		return "à vista"
	case Boleto:
		return fmt.Sprintf("vence em %d dias", m.DiasVencimento)
	default:
		return "desconhecido"
	}
}

func main() {
	fmt.Println("=== 1. STRUCTS E COMPOSIÇÃO ===")
	cliente := Cliente{
		Nome:     "Ana Souza",
		Email:    "ana@exemplo.com",
		Endereco: Endereco{Cidade: "Recife", UF: "PE"},
	}
	fmt.Println(cliente.Descricao())
	fmt.Println("campo promovido cliente.UF =", cliente.UF, "| completo:", cliente.Endereco.UF)
	fmt.Printf("%+v\n", cliente)

	// Struct anônima: útil para dados de uso único (ex.: testes)
	ponto := struct{ X, Y int }{3, 4}
	fmt.Println("struct anônima:", ponto, "| comparável:", ponto == struct{ X, Y int }{3, 4})

	fmt.Println("\n=== 2. MÉTODOS: VALOR x PONTEIRO ===")
	c := Contador{}
	c.IncrementarCopia()
	c.IncrementarPonteiro() // Go faz (&c).IncrementarPonteiro() sozinho
	c.IncrementarPonteiro()
	fmt.Println("contador:", c.n, "(a chamada por valor não contou)")

	carrinho := NovoCarrinho(cliente)
	carrinho.Adicionar("Notebook", 389_990)
	carrinho.Adicionar("Mouse", 8_990)
	carrinho.Adicionar("Mouse", 8_990)
	fmt.Println("total do carrinho:", carrinho.Total())

	p := &cliente.Endereco // ponteiro para um campo
	p.Cidade = "Olinda"
	fmt.Println("alterado pelo ponteiro:", cliente.Cidade)

	fmt.Println("\n=== 3. INTERFACES: O MESMO CÓDIGO PARA TODOS OS MEIOS ===")
	total := carrinho.Total()
	meios := []MeioPagamento{
		Pix{Chave: "ana@exemplo.com"},
		Cartao{Bandeira: "Visa", Parcelas: 1},
		Cartao{Bandeira: "Master", Parcelas: 6},
		Boleto{DiasVencimento: 3},
	}
	for _, m := range meios {
		cobrar(total, m)
	}

	fmt.Println("\n=== 4. TYPE SWITCH E TYPE ASSERTION ===")
	for _, m := range meios {
		fmt.Printf("  %-22s -> %s\n", m.Nome(), detalhe(m))
	}

	var qualquer any = Cartao{Bandeira: "Elo", Parcelas: 2} // any = interface{}
	if cartao, ok := qualquer.(Cartao); ok {
		fmt.Println("  é um Cartao com", cartao.Parcelas, "parcelas")
	}
	if _, ok := qualquer.(Pix); !ok {
		fmt.Println("  não é Pix (sem panic, graças ao \"comma ok\")")
	}

	fmt.Println("\n=== 5. fmt.Stringer ===")
	for _, v := range []Centavos{5, 1999, 123456789, -4250} {
		fmt.Printf("  %d centavos -> %v\n", int64(v), v)
	}
}
