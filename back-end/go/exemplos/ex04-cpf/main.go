// Exemplo 4 (caso de uso): validar e formatar CPF.
//
// Pratica: strings, runes, laços, switch, funções com múltiplos retornos
// e o padrão "valor, error".
//
// Rode com:  go run ./ex04-cpf
package main

import (
	"errors"
	"fmt"
	"strings"
)

// Erros "sentinela": valores fixos que quem chama pode comparar com errors.Is.
var (
	ErrTamanho       = errors.New("o CPF deve ter 11 dígitos")
	ErrDigitosIguais = errors.New("todos os dígitos são iguais")
	ErrDigitoVerif   = errors.New("dígito verificador não confere")
	ErrCaractereLixo = errors.New("caractere inválido")
)

// Caracteres que podem aparecer num CPF digitado e são ignorados.
const separadoresAceitos = ".- "

// somenteDigitos remove pontos, traço e espaços.
// Devolve erro se encontrar letras ou outros símbolos.
func somenteDigitos(cpf string) (string, error) {
	var sb strings.Builder
	for _, r := range cpf {
		switch {
		case r >= '0' && r <= '9':
			sb.WriteRune(r)
		case strings.ContainsRune(separadoresAceitos, r):
			// ignora
		default:
			return "", fmt.Errorf("%w: %q", ErrCaractereLixo, r)
		}
	}
	return sb.String(), nil
}

// digitoVerificador calcula um dígito a partir dos primeiros n dígitos.
// Pesos: n+1, n, ..., 2. Resto < 2 vira 0; senão, 11 - resto.
func digitoVerificador(digitos []int) int {
	soma := 0
	peso := len(digitos) + 1
	for _, d := range digitos {
		soma += d * peso
		peso--
	}
	resto := soma % 11
	if resto < 2 {
		return 0
	}
	return 11 - resto
}

// ValidarCPF devolve o CPF só com dígitos, ou o motivo de ser inválido.
func ValidarCPF(entrada string) (string, error) {
	cpf, err := somenteDigitos(entrada)
	if err != nil {
		return "", err
	}
	if len(cpf) != 11 {
		return "", ErrTamanho
	}
	if strings.Count(cpf, cpf[:1]) == 11 {
		return "", ErrDigitosIguais
	}

	digitos := make([]int, 11)
	for i, r := range cpf {
		digitos[i] = int(r - '0') // '7' - '0' = 7
	}

	dv1 := digitoVerificador(digitos[:9])
	dv2 := digitoVerificador(digitos[:10])
	if digitos[9] != dv1 || digitos[10] != dv2 {
		return "", fmt.Errorf("%w (esperado %d%d)", ErrDigitoVerif, dv1, dv2)
	}
	return cpf, nil
}

// FormatarCPF transforma "52998224725" em "529.982.247-25".
func FormatarCPF(cpf string) string {
	return cpf[0:3] + "." + cpf[3:6] + "." + cpf[6:9] + "-" + cpf[9:11]
}

// Mascarar esconde o meio do CPF, como em comprovantes: ***.982.247-**
func Mascarar(cpf string) string {
	return "***." + cpf[3:6] + "." + cpf[6:9] + "-**"
}

func main() {
	entradas := []string{
		"529.982.247-25",
		"52998224725",
		" 111.444.777-35 ",
		"529.982.247-26",
		"111.111.111-11",
		"123.456.789",
		"529.982.247-2X",
	}

	fmt.Println("ENTRADA              RESULTADO")
	fmt.Println("-------------------- ------------------------------------------")
	validos := 0
	for _, e := range entradas {
		cpf, err := ValidarCPF(e)
		if err != nil {
			fmt.Printf("%-20q ❌ %v\n", e, err)
			continue
		}
		validos++
		fmt.Printf("%-20q ✅ %s (mascarado: %s)\n", e, FormatarCPF(cpf), Mascarar(cpf))
	}
	fmt.Printf("\n%d de %d CPFs válidos\n", validos, len(entradas))

	// Como quem chama trata um motivo específico:
	_, err := ValidarCPF("529.982.247-26")
	if errors.Is(err, ErrDigitoVerif) {
		fmt.Println("errors.Is: confira se o CPF foi digitado certo")
	}
}
