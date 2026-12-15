// Testes "por fora" (pacote desconto_test): só enxergam o que é exportado,
// exatamente como quem importa o pacote.
package desconto_test

import (
	"fmt"

	"exemplos/ex08-pacotes-testes/desconto"
)

// Um Example é documentação E teste: o "go test" confere a saída abaixo.
func ExampleAplicar() {
	final, desc, err := desconto.Aplicar(25_000, "menos50")
	fmt.Println(final, desc, err)

	_, _, err = desconto.Aplicar(10_000, "MENOS50")
	fmt.Println(err)
	// Output:
	// 20000 5000 <nil>
	// valor mínimo não atingido: compra de 10000, mínimo 20000
}
