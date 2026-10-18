// Exemplo 1: o primeiro programa em Go.
//
// Rode com:  go run ./ex01-ola
package main // todo programa executável começa no pacote main

import (
	"fmt"     // formatação e impressão
	"runtime" // informações do ambiente de execução
)

// main é o ponto de entrada: o programa começa aqui e termina quando ela retorna.
func main() {
	fmt.Println("Olá, Go!")

	nome := "Gopher" // declara e inicializa (o tipo string é inferido)
	fmt.Printf("Olá, %s! Vamos aprender Go.\n", nome)

	fmt.Println("Versão do Go:", runtime.Version())
	fmt.Println("Sistema:", runtime.GOOS+"/"+runtime.GOARCH)
	fmt.Println("2 + 3 =", somar(2, 3))
}

// somar recebe dois inteiros e devolve a soma.
// O tipo vem DEPOIS do nome, tanto nos parâmetros quanto no retorno.
func somar(a int, b int) int {
	return a + b
}
