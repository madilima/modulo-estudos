// Exemplo 3: if, for, switch, funções, closures e defer.
//
// Rode com:  go run ./ex03-fluxo-funcoes
package main

import (
	"errors"
	"fmt"
	"strconv"
)

func main() {
	condicionais()
	lacos()
	escolhas()
	funcoes()
	closures()
	adiados()
}

func condicionais() {
	fmt.Println("=== 1. IF ===")

	for _, entrada := range []string{"42", "-7", "abc"} {
		// "if" com inicialização: n e err só existem dentro do if/else.
		if n, err := strconv.Atoi(entrada); err != nil {
			fmt.Printf("%-4q -> não é número\n", entrada)
		} else if n < 0 {
			fmt.Printf("%-4q -> negativo\n", entrada)
		} else {
			fmt.Printf("%-4q -> positivo (dobro = %d)\n", entrada, n*2)
		}
	}
}

func lacos() {
	fmt.Println("\n=== 2. FOR (o único laço do Go) ===")

	// 1) Clássico
	for i := 1; i <= 3; i++ {
		fmt.Printf("clássico i=%d\n", i)
	}

	// 2) Estilo "while"
	n := 10
	for n > 1 {
		n /= 2
	}
	fmt.Println("estilo while: n terminou em", n)

	// 3) Infinito com break
	tentativas := 0
	for {
		tentativas++
		if tentativas == 3 {
			break
		}
	}
	fmt.Println("infinito: parou na tentativa", tentativas)

	// 4) range sobre um inteiro (Go 1.22+): 0, 1, 2
	for i := range 3 {
		fmt.Print("range ", i, "  ")
	}
	fmt.Println()

	// 5) continue e break com rótulo
	fmt.Print("pares até 10: ")
	for i := range 11 {
		if i%2 != 0 {
			continue
		}
		fmt.Print(i, " ")
	}
	fmt.Println()

externo:
	for i := 1; i <= 3; i++ {
		for j := 1; j <= 3; j++ {
			if i*j == 4 {
				fmt.Printf("rótulo: saiu dos dois laços em i=%d j=%d\n", i, j)
				break externo
			}
		}
	}
}

func escolhas() {
	fmt.Println("\n=== 3. SWITCH ===")

	for _, dia := range []string{"sábado", "terça", "feriado"} {
		switch dia { // não precisa de break: só um case executa
		case "sábado", "domingo":
			fmt.Println(dia, "-> fim de semana")
		case "segunda", "terça", "quarta", "quinta", "sexta":
			fmt.Println(dia, "-> dia útil")
		default:
			fmt.Println(dia, "-> desconhecido")
		}
	}

	// switch sem expressão = cadeia de if/else, ideal para faixas.
	for _, imc := range []float64{17.2, 22.0, 27.5, 31.8} {
		fmt.Printf("IMC %.1f -> %s\n", imc, classificarIMC(imc))
	}

	// fallthrough força a execução do próximo case (raro, mas existe).
	fmt.Print("nível 2 libera: ")
	switch nivel := 2; nivel {
	case 3:
		fmt.Print("admin ")
		fallthrough
	case 2:
		fmt.Print("editar ")
		fallthrough
	case 1:
		fmt.Print("ler")
	}
	fmt.Println()
}

func classificarIMC(imc float64) string {
	switch {
	case imc < 18.5:
		return "abaixo do peso"
	case imc < 25:
		return "normal"
	case imc < 30:
		return "sobrepeso"
	default:
		return "obesidade"
	}
}

// Múltiplos retornos.
func dividir(a, b int) (int, int) {
	return a / b, a % b
}

// O padrão do Go: o último retorno é um error.
func dividirSeguro(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("divisão por zero")
	}
	return a / b, nil
}

// Retornos nomeados: já nascem com zero value; "return" sozinho os devolve.
func estatisticas(valores []float64) (minimo, maximo, media float64) {
	if len(valores) == 0 {
		return // devolve 0, 0, 0
	}
	minimo, maximo = valores[0], valores[0]
	soma := 0.0
	for _, v := range valores {
		minimo = min(minimo, v) // min e max são funções nativas (Go 1.21+)
		maximo = max(maximo, v)
		soma += v
	}
	media = soma / float64(len(valores))
	return
}

// Função variádica: recebe quantos argumentos quiser (vira um slice).
func somar(numeros ...int) int {
	total := 0
	for _, n := range numeros {
		total += n
	}
	return total
}

// Funções são valores: podem ser parâmetros, variáveis e retornos.
func aplicar(a, b int, operacao func(int, int) int) int {
	return operacao(a, b)
}

func funcoes() {
	fmt.Println("\n=== 4. FUNÇÕES ===")

	q, r := dividir(17, 5)
	fmt.Printf("17 / 5 = %d, resto %d\n", q, r)

	if _, err := dividirSeguro(1, 0); err != nil {
		fmt.Println("erro:", err)
	}

	minimo, maximo, media := estatisticas([]float64{7.5, 9, 4.25, 8})
	fmt.Printf("mín=%.2f máx=%.2f média=%.2f\n", minimo, maximo, media)

	fmt.Println("somar()        =", somar())
	fmt.Println("somar(1, 2, 3) =", somar(1, 2, 3))
	notas := []int{10, 20, 30}
	fmt.Println("somar(notas...) =", somar(notas...)) // "espalha" o slice

	multiplicar := func(a, b int) int { return a * b } // função anônima
	fmt.Println("aplicar(6, 7, multiplicar) =", aplicar(6, 7, multiplicar))
	fmt.Println("aplicar(6, 7, subtração)   =", aplicar(6, 7, func(a, b int) int { return a - b }))
}

// Closure: a função retornada "lembra" da variável contador.
func novoGeradorDeSenhas(prefixo string) func() string {
	contador := 0
	return func() string {
		contador++
		return fmt.Sprintf("%s-%03d", prefixo, contador)
	}
}

func closures() {
	fmt.Println("\n=== 5. CLOSURES ===")

	caixa := novoGeradorDeSenhas("CX")
	preferencial := novoGeradorDeSenhas("PF")
	fmt.Println(caixa(), caixa(), preferencial(), caixa(), preferencial())
}

func adiados() {
	fmt.Println("\n=== 6. DEFER ===")

	// defer agenda a chamada para quando a função terminar, em ordem inversa (pilha).
	fmt.Println("abrindo recurso")
	defer fmt.Println("defer 1: fechando recurso (executa por último)")
	defer fmt.Println("defer 2: gravando log")
	for i := range 3 {
		defer fmt.Println("defer do laço, i =", i)
	}
	fmt.Println("trabalhando...")
	fmt.Println("fim da função (agora os defers rodam)")
}
