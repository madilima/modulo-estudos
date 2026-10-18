// Exemplo 2: variáveis, tipos, constantes, strings e o pacote fmt.
//
// Rode com:  go run ./ex02-tipos
package main

import (
	"fmt"
	"math"
	"strconv"
	"strings"
	"unicode/utf8"
)

// Um tipo próprio baseado em int + iota = o "enum" do Go.
type StatusPedido int

const (
	Pendente  StatusPedido = iota // 0
	Pago                          // 1
	Enviado                       // 2
	Entregue                      // 3
	Cancelado                     // 4
)

// Com o método String, o fmt passa a imprimir o nome em vez do número.
func (s StatusPedido) String() string {
	switch s {
	case Pendente:
		return "PENDENTE"
	case Pago:
		return "PAGO"
	case Enviado:
		return "ENVIADO"
	case Entregue:
		return "ENTREGUE"
	case Cancelado:
		return "CANCELADO"
	}
	return "STATUS(" + strconv.Itoa(int(s)) + ")"
}

// iota com expressão: tamanhos em bytes.
const (
	_  = iota             // ignora o 0
	KB = 1 << (10 * iota) // 1 << 10
	MB                    // 1 << 20
	GB                    // 1 << 30
)

func main() {
	declaracoes()
	numeros()
	constantes()
	textos()
	formatacao()
}

func declaracoes() {
	fmt.Println("=== 1. DECLARAÇÕES E ZERO VALUE ===")

	var idade int            // sem valor inicial: recebe o zero value (0)
	var nome string          // ""
	var ativo bool           // false
	var preco float64        // 0
	var tags []string        // nil (slice vazio)
	var ponteiro *int        // nil
	cidade := "Porto Alegre" // declaração curta: só dentro de funções
	x, y := 10, 20           // várias de uma vez

	fmt.Printf("idade=%d nome=%q ativo=%t preco=%v\n", idade, nome, ativo, preco)
	fmt.Printf("tags=%v (nil? %t) ponteiro=%v\n", tags, tags == nil, ponteiro)
	fmt.Println("cidade:", cidade, "| x + y =", x+y)

	x, y = y, x // troca sem variável auxiliar
	fmt.Println("depois da troca: x =", x, "y =", y)
}

func numeros() {
	fmt.Println("\n=== 2. NÚMEROS E CONVERSÃO ===")

	a, b := 7, 2
	fmt.Println("7 / 2 (int)     =", a/b) // divisão inteira
	fmt.Println("7 % 2           =", a%b)
	fmt.Println("7 / 2 (float64) =", float64(a)/float64(b)) // conversão SEMPRE explícita

	// Inteiros têm tamanho fixo e "dão a volta" (overflow silencioso).
	var pequeno int8 = 127
	pequeno++
	fmt.Println("int8 127 + 1    =", pequeno)
	fmt.Println("maior int64     =", math.MaxInt64)

	// float64 é binário: 0.1 não é exatamente 0.1.
	fmt.Println("0.1 + 0.2       =", 0.1+0.2)
	soma := 0.1
	soma += 0.2
	fmt.Println("0.1 + 0.2 (var) =", soma, "| igual a 0.3?", soma == 0.3)

	// Para dinheiro: guarde centavos em inteiro.
	var precoCentavos int64 = 1990 // R$ 19,90
	total := precoCentavos * 3
	fmt.Printf("3 x R$ 19,90    = R$ %d,%02d\n", total/100, total%100)

	// float -> int corta a parte decimal (não arredonda).
	// Obs.: int(9.99) com a constante direto nem compila; com variável, compila.
	nota := 9.99
	fmt.Println("int(nota 9.99)  =", int(nota), "| math.Round(9.5) =", math.Round(9.5))
}

func constantes() {
	fmt.Println("\n=== 3. CONSTANTES E IOTA ===")

	const pi = 3.14159 // constante "sem tipo": se adapta ao contexto
	raio := 2
	fmt.Printf("área do círculo de raio %d = %.2f\n", raio, pi*float64(raio*raio))

	status := Enviado
	fmt.Println("status:", status, "| valor numérico:", int(status))
	fmt.Println("cancelado:", Cancelado, "| desconhecido:", StatusPedido(9))
	fmt.Println("KB =", KB, "| MB =", MB, "| GB =", GB)
}

func textos() {
	fmt.Println("\n=== 4. STRINGS, BYTES E RUNES ===")

	palavra := "ação"
	fmt.Println("len(\"ação\")       =", len(palavra), "(bytes)")
	fmt.Println("RuneCountInString =", utf8.RuneCountInString(palavra), "(caracteres)")
	fmt.Println("palavra[0]        =", palavra[0], "(um byte)")

	for i, r := range palavra { // range em string percorre RUNES
		fmt.Printf("  posição %d: %c (U+%04X)\n", i, r, r)
	}

	frase := "  Go é simples, Go é rápido  "
	fmt.Printf("TrimSpace : %q\n", strings.TrimSpace(frase))
	fmt.Println("ToUpper   :", strings.ToUpper(strings.TrimSpace(frase)))
	fmt.Println("Contains  :", strings.Contains(frase, "rápido"))
	fmt.Println("Count Go  :", strings.Count(frase, "Go"))
	fmt.Println("Replace   :", strings.ReplaceAll(strings.TrimSpace(frase), "Go", "Golang"))
	fmt.Printf("Fields    : %q\n", strings.Fields(frase))
	fmt.Printf("Split     : %q\n", strings.Split("a;b;c", ";"))
	fmt.Println("Join      :", strings.Join([]string{"2026", "10", "18"}, "-"))

	// Concatenar em laço: use strings.Builder.
	var sb strings.Builder
	for i := range 5 {
		sb.WriteString(strconv.Itoa(i))
		sb.WriteByte(' ')
	}
	fmt.Printf("Builder   : %q\n", sb.String())

	// Conversões de/para texto ficam no pacote strconv.
	n, err := strconv.Atoi("42")
	fmt.Println("Atoi(\"42\")  =", n, err)
	_, err = strconv.Atoi("42a")
	fmt.Println("Atoi(\"42a\") =", err)
	f, _ := strconv.ParseFloat("3.75", 64)
	fmt.Println("ParseFloat  =", f, "| Itoa(7) + \"!\" =", strconv.Itoa(7)+"!")
	fmt.Println("string(65)  =", string(rune(65)), "| strconv.Itoa(65) =", strconv.Itoa(65))
}

type Livro struct {
	Titulo string
	Ano    int
}

func formatacao() {
	fmt.Println("\n=== 5. VERBOS DO FMT ===")

	l := Livro{Titulo: "O Cortiço", Ano: 1890}
	fmt.Printf("%%v  -> %v\n", l)
	fmt.Printf("%%+v -> %+v\n", l)
	fmt.Printf("%%#v -> %#v\n", l)
	fmt.Printf("%%T  -> %T\n", l)
	fmt.Printf("%%d  -> [%d] [%5d] [%-5d] [%05d]\n", 42, 42, 42, 42)
	fmt.Printf("%%f  -> [%f] [%.2f] [%8.2f]\n", 3.14159, 3.14159, 3.14159)
	fmt.Printf("%%s  -> [%s] [%10s] [%-10s]\n", "Go", "Go", "Go")
	fmt.Printf("%%q  -> %q\n", "texto com \"aspas\"")
	fmt.Printf("%%x  -> %x | %%b -> %b | %%t -> %t\n", 255, 5, true)

	msg := fmt.Sprintf("%s tem %d anos", "Go", 2026-2009) // monta string sem imprimir
	fmt.Println("Sprintf ->", msg)
}
