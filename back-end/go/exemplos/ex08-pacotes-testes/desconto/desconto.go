// Package desconto aplica cupons de desconto em compras.
//
// É um pacote de biblioteca (não é main): outro código o usa com
//
//	import "exemplos/ex08-pacotes-testes/desconto"
//
// Só o que começa com letra MAIÚSCULA (Aplicar, ErrCupomInexistente...)
// fica visível fora do pacote.
package desconto

import (
	"errors"
	"fmt"
	"strings"
)

// Erros que quem usa o pacote pode testar com errors.Is.
var (
	ErrValorInvalido    = errors.New("valor da compra inválido")
	ErrCupomInexistente = errors.New("cupom inexistente")
	ErrValorMinimo      = errors.New("valor mínimo não atingido")
)

type tipoCupom int

const (
	percentual tipoCupom = iota
	fixo
)

// cupom é privado: quem importa o pacote não enxerga este tipo.
type cupom struct {
	tipo   tipoCupom
	valor  int64 // percentual (0 a 100) ou centavos, conforme o tipo
	minimo int64 // valor mínimo da compra, em centavos
	teto   int64 // desconto máximo em centavos (0 = sem teto)
}

var cupons = map[string]cupom{
	"BEMVINDO10": {tipo: percentual, valor: 10},
	"MENOS50":    {tipo: fixo, valor: 5_000, minimo: 20_000},
	"BLACK30":    {tipo: percentual, valor: 30, teto: 15_000},
}

// Aplicar recebe o valor da compra em centavos e o código do cupom
// (sem diferenciar maiúsculas e minúsculas) e devolve o valor final e o
// desconto concedido. Se o cupom não puder ser usado, devolve o valor
// original, desconto zero e o motivo.
func Aplicar(valor int64, codigo string) (final, desconto int64, err error) {
	if valor <= 0 {
		return 0, 0, ErrValorInvalido
	}
	c, ok := cupons[normalizar(codigo)]
	if !ok {
		return valor, 0, fmt.Errorf("%w: %q", ErrCupomInexistente, codigo)
	}
	if valor < c.minimo {
		return valor, 0, fmt.Errorf("%w: compra de %d, mínimo %d", ErrValorMinimo, valor, c.minimo)
	}
	desconto = calcular(c, valor)
	return valor - desconto, desconto, nil
}

func calcular(c cupom, valor int64) int64 {
	var d int64
	switch c.tipo {
	case percentual:
		d = valor * c.valor / 100
	case fixo:
		d = c.valor
	}
	if c.teto > 0 {
		d = min(d, c.teto)
	}
	return min(d, valor) // o desconto nunca deixa a compra negativa
}

func normalizar(codigo string) string {
	return strings.ToUpper(strings.TrimSpace(codigo))
}
