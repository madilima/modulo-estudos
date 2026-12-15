# 3. Tipos, variáveis e constantes

## Declarando variáveis

```go
var idade int            // declara com o tipo; valor inicial = zero value (0)
var nome string = "Ana"  // declara e inicializa
var cidade = "Recife"    // o tipo é inferido (string)
pais := "Brasil"         // declaração CURTA: declara + inicializa + infere (só dentro de funções)
x, y := 10, 20           // várias de uma vez

var (                    // bloco: comum para variáveis de pacote
	versao  = "1.0"
	debug   = false
)
```

| Forma | Onde pode | Quando usar |
|---|---|---|
| `x := valor` | Só **dentro de funções** | O jeito mais comum |
| `var x tipo` | Em qualquer lugar | Quando você quer o **zero value** ou precisa declarar o tipo |
| `var x = valor` | Em qualquer lugar | Variáveis de pacote (fora das funções) |

> ⚠️ `:=` **declara**. Para mudar uma variável que já existe, use `=`. Com pelo menos uma variável nova à esquerda, `:=` pode reaproveitar as outras: `n, err := f()` seguido de `m, err := g()` é válido (`m` é nova; `err` é reaproveitada).

### Zero value: nada fica "indefinido"

Em Go, **toda variável tem um valor desde o início**. Se você não der um, ela recebe o *zero value* do tipo:

| Tipo | Zero value |
|---|---|
| números (`int`, `float64`...) | `0` |
| `bool` | `false` |
| `string` | `""` (vazia) |
| ponteiros, slices, maps, canais, funções, interfaces | `nil` |
| structs | cada campo com o seu zero value |

Não existe `undefined` nem "variável não inicializada". Muitos tipos da biblioteca padrão são feitos para **funcionar no zero value** (um `strings.Builder` ou um `sync.Mutex` declarados com `var` já podem ser usados).

---

## Tipos básicos

| Tipo | O que guarda | Exemplo |
|---|---|---|
| `bool` | `true` ou `false` | `ativo := true` |
| `string` | Texto (imutável, em UTF-8) | `"Olá"`, `` `texto cru com "aspas"` `` |
| `int` | Inteiro de 64 bits (nos computadores de 64 bits) | `idade := 30` |
| `int8`, `int16`, `int32`, `int64` | Inteiros com tamanho fixo | `var x int64 = 1 << 40` |
| `uint`, `uint8` ... `uint64` | Inteiros **sem sinal** (só ≥ 0) | `var porta uint16 = 8080` |
| `byte` | Apelido de `uint8`: um byte | `b := byte('A')` |
| `rune` | Apelido de `int32`: um caractere Unicode | `r := 'ç'` |
| `float64`, `float32` | Ponto flutuante (binário) | `pi := 3.14159` |
| `complex128` | Números complexos | `c := 1 + 2i` |

No dia a dia: **`int`** para inteiros, **`float64`** para decimais (menos dinheiro!), **`string`** e **`bool`**. Os tamanhos fixos (`int64`, `uint8`) aparecem em formatos binários, protocolos e banco de dados.

Literais numéricos aceitam `_` para facilitar a leitura: `1_000_000`, `0xFF` (hexa), `0b1010` (binário), `0o755` (octal).

---

## Conversão de tipos: sempre explícita

O Go **não converte tipos sozinho**, nem entre `int` e `int64`:

```go
a := 7
b := 2.5
fmt.Println(a * b)          // ❌ invalid operation: mismatched types int and float64
fmt.Println(float64(a) * b) // ✅ 17.5

var grande int64 = 10
var normal int = grande      // ❌ cannot use grande (variable of type int64) as int value
var normal2 int = int(grande) // ✅
```

| Conversão | Como | Cuidado |
|---|---|---|
| `int` → `float64` | `float64(n)` | |
| `float64` → `int` | `int(f)` | **Corta** a parte decimal (não arredonda): `int(9.99)` = 9. Use `math.Round` antes se quiser arredondar |
| `int` → `int8` | `int8(n)` | Se não couber, "dá a volta" (300 vira 44) |
| número → texto | `strconv.Itoa(n)`, `fmt.Sprint(n)` | ❌ `string(65)` dá `"A"` (o caractere 65), não `"65"`. O `go vet` avisa |
| texto → número | `strconv.Atoi(s)`, `strconv.ParseFloat(s, 64)` | Devolvem `(valor, error)`: confira o erro |

### Inteiros "dão a volta" sem avisar

```go
var pequeno int8 = 127
pequeno++
fmt.Println(pequeno) // -128
```

Não há exceção de *overflow*. Em contas que podem crescer muito (juros compostos, somatórios gigantes), use `int64` e confira os limites (`math.MaxInt64`).

### Dinheiro: nunca em `float64`

`float64` é binário: `0.1` não tem representação exata.

```go
soma := 0.1
soma += 0.2
fmt.Println(soma, soma == 0.3) // 0.30000000000000004 false
```

**Guarde dinheiro em centavos, num inteiro** (`int64`): R$ 19,90 = `1990`. Some, multiplique e só formate na hora de mostrar. Para regras com muitas casas decimais (câmbio, impostos com alíquota fracionada), existem bibliotecas de decimal (`github.com/shopspring/decimal`, por exemplo).

---

## Constantes e `iota`

```go
const pi = 3.14159
const (
	TaxaPadrao = 0.05
	MaxItens   = 100
)
```

Constantes são calculadas **na compilação** e não podem mudar. Uma constante **sem tipo** (`const pi = 3.14159`) se adapta ao contexto: pode ser usada como `float32`, `float64`... E tem precisão "infinita" enquanto for constante:

```go
fmt.Println(0.1 + 0.2)  // 0.3  (conta feita pelo compilador, com precisão exata)
soma := 0.1             // agora é um float64 de verdade
soma += 0.2
fmt.Println(soma)       // 0.30000000000000004
```

> ⚠️ Por isso `int(9.99)` **nem compila** (`cannot convert 9.99 (untyped float constant) to type int`): o compilador sabe que 9,99 não cabe num inteiro sem perder a parte decimal. Com uma variável (`n := 9.99; int(n)`), compila e corta para 9. Descobrimos isso escrevendo o `ex02`.

### O "enum" do Go: tipo próprio + `iota`

Go não tem `enum`. O padrão é criar um tipo e usar `iota`, que vale 0 na primeira linha do bloco `const` e aumenta 1 a cada linha:

```go
type StatusPedido int

const (
	Pendente  StatusPedido = iota // 0
	Pago                          // 1 (repete a expressão anterior)
	Enviado                       // 2
	Entregue                      // 3
	Cancelado                     // 4
)

// Com um método String, fmt imprime o nome em vez do número.
func (s StatusPedido) String() string {
	switch s {
	case Pendente:
		return "PENDENTE"
	case Pago:
		return "PAGO"
	// ...
	}
	return "STATUS(" + strconv.Itoa(int(s)) + ")"
}
```

`iota` também serve em expressões:

```go
const (
	_  = iota             // descarta o 0
	KB = 1 << (10 * iota) // 1 << 10 = 1024
	MB                    // 1 << 20
	GB                    // 1 << 30
)
```

> 💡 Comece "enums" com um valor que signifique "não definido" ou com `_ = iota` se o zero não fizer sentido. Assim, um `StatusPedido` esquecido (zero value) não vira "Pendente" por acidente.

---

## Strings, bytes e runes

Uma `string` em Go é uma **sequência imutável de bytes**, normalmente em UTF-8. Letras acentuadas ocupam **mais de um byte**:

```go
palavra := "ação"
len(palavra)                    // 6  (bytes, não letras!)
utf8.RuneCountInString(palavra) // 4  (caracteres)
palavra[0]                      // 97 (um byte: 'a')
```

| Para | Use |
|---|---|
| Percorrer **caracteres** | `for i, r := range s` (cada `r` é uma `rune`; `i` é a posição em bytes) |
| Contar caracteres | `utf8.RuneCountInString(s)` ou `len([]rune(s))` |
| Pegar o n-ésimo caractere | `[]rune(s)[n]` |
| Comparar | `==`, `<` (compara byte a byte) |
| Montar texto em laço | `strings.Builder` (concatenar com `+` num laço cria uma string nova a cada volta) |

### Pacote `strings` (o mais usado)

| Função | Exemplo | Resultado |
|---|---|---|
| `Contains` | `strings.Contains("golang", "go")` | `true` |
| `HasPrefix` / `HasSuffix` | `strings.HasSuffix("foto.png", ".png")` | `true` |
| `Index` | `strings.Index("banana", "na")` | `2` |
| `ToUpper` / `ToLower` | `strings.ToUpper("ação")` | `"AÇÃO"` |
| `TrimSpace` | `strings.TrimSpace("  oi \n")` | `"oi"` |
| `Trim` | `strings.Trim("...oi!!", ".!")` | `"oi"` |
| `Split` | `strings.Split("a;b;c", ";")` | `["a" "b" "c"]` |
| `Fields` | `strings.Fields(" a  b ")` | `["a" "b"]` |
| `Join` | `strings.Join([]string{"a", "b"}, "-")` | `"a-b"` |
| `ReplaceAll` | `strings.ReplaceAll("a-b-c", "-", "/")` | `"a/b/c"` |
| `Repeat` | `strings.Repeat("=", 5)` | `"====="` |
| `Cut` | `antes, depois, achou := strings.Cut("chave=valor", "=")` | `"chave"`, `"valor"`, `true` |
| `EqualFold` | `strings.EqualFold("Go", "GO")` | `true` (ignora maiúsculas) |

### Pacote `strconv` (texto ↔ números)

| Função | Exemplo |
|---|---|
| `Atoi` / `Itoa` | `n, err := strconv.Atoi("42")` / `strconv.Itoa(42)` |
| `ParseFloat` / `FormatFloat` | `strconv.ParseFloat("3.75", 64)` / `strconv.FormatFloat(3.75, 'f', 2, 64)` |
| `ParseBool` | `strconv.ParseBool("true")` |
| `ParseInt` | `strconv.ParseInt("ff", 16, 64)` (base 16) |
| `Quote` | `strconv.Quote("oi\n")` → `"\"oi\\n\""` |

---

## Formatando com `fmt`

| Função | O que faz |
|---|---|
| `fmt.Println(a, b)` | Imprime separando com espaço e pula linha |
| `fmt.Printf(formato, args...)` | Imprime com formato (não pula linha sozinho) |
| `fmt.Sprintf(formato, args...)` | Igual ao `Printf`, mas **devolve** a string |
| `fmt.Fprintf(w, formato, args...)` | Escreve num `io.Writer` (arquivo, resposta HTTP...) |
| `fmt.Errorf(formato, args...)` | Cria um `error` ([capítulo 7](07-erros.md)) |

### Os verbos mais usados

| Verbo | Para | Exemplo → saída |
|---|---|---|
| `%v` | Qualquer valor, formato padrão | `{O Cortiço 1890}` |
| `%+v` | Structs com o nome dos campos | `{Titulo:O Cortiço Ano:1890}` |
| `%#v` | Sintaxe Go (ótimo para depurar) | `main.Livro{Titulo:"O Cortiço", Ano:1890}` |
| `%T` | O tipo | `main.Livro` |
| `%d` | Inteiro | `42` |
| `%5d` / `%-5d` / `%05d` | Largura 5, à direita / à esquerda / com zeros | `   42` / `42   ` / `00042` |
| `%f` / `%.2f` / `%8.2f` | Decimal / 2 casas / largura 8 | `3.141590` / `3.14` / `    3.14` |
| `%s` / `%10s` / `%-10s` | Texto / alinhado | `Go` / `        Go` / `Go        ` |
| `%q` | Texto entre aspas (mostra espaços e caracteres invisíveis) | `"texto com \"aspas\""` |
| `%x` / `%b` / `%o` | Hexadecimal / binário / octal | `ff` / `101` / `755` |
| `%t` | Booleano | `true` |
| `%c` / `%U` | Caractere / código Unicode | `ç` / `U+00E7` |
| `%%` | Um `%` literal | `%` |

> 💡 `%q` é o melhor amigo da depuração de texto: `fmt.Printf("%q\n", s)` mostra se tem espaço sobrando, `\n` ou `\t` escondidos.

---

## Ponteiros: o básico

Um ponteiro guarda o **endereço** de uma variável. `&x` pega o endereço; `*p` acessa o valor apontado.

```go
x := 10
p := &x        // p é *int (ponteiro para int)
*p = 20        // muda x através do ponteiro
fmt.Println(x) // 20

var q *int     // zero value de ponteiro = nil
fmt.Println(*q) // ❌ panic: invalid memory address or nil pointer dereference
```

Em Go, **tudo é passado por cópia** para as funções. Para uma função alterar a variável de quem chamou, ela recebe um ponteiro:

```go
func dobrar(n *int) { *n *= 2 }

valor := 5
dobrar(&valor) // valor agora é 10
```

Não há aritmética de ponteiros (`p++` não existe), e o *garbage collector* cuida da memória: você pode devolver o endereço de uma variável local sem problema nenhum. Ponteiros aparecem de verdade com structs e métodos, no [capítulo 6](06-structs-metodos-interfaces.md).

---

## Escopo e "sombreamento"

Uma variável vale dentro do bloco `{ }` em que foi declarada. Declarar com `:=` num bloco interno uma variável com o **mesmo nome** cria uma **nova** variável que "esconde" (*shadows*) a de fora:

```go
total := 0
if true {
	total := 10 // ⚠️ NOVA variável; a de fora continua 0
	_ = total
}
fmt.Println(total) // 0
```

É uma fonte clássica de bug com `err` ([capítulo 12](12-coisas-uteis.md#pegadinhas-que-todo-mundo-cai)).

---

## Programa de exemplo

Arquivo: [exemplos/ex02-tipos/main.go](exemplos/ex02-tipos/main.go)

```bash
./rodar.sh ex02-tipos
```

```
=== 1. DECLARAÇÕES E ZERO VALUE ===
idade=0 nome="" ativo=false preco=0
tags=[] (nil? true) ponteiro=<nil>
cidade: Porto Alegre | x + y = 30
depois da troca: x = 20 y = 10

=== 2. NÚMEROS E CONVERSÃO ===
7 / 2 (int)     = 3
7 % 2           = 1
7 / 2 (float64) = 3.5
int8 127 + 1    = -128
maior int64     = 9223372036854775807
0.1 + 0.2       = 0.3
0.1 + 0.2 (var) = 0.30000000000000004 | igual a 0.3? false
3 x R$ 19,90    = R$ 59,70
int(nota 9.99)  = 9 | math.Round(9.5) = 10

=== 3. CONSTANTES E IOTA ===
área do círculo de raio 2 = 12.57
status: ENVIADO | valor numérico: 2
cancelado: CANCELADO | desconhecido: STATUS(9)
KB = 1024 | MB = 1048576 | GB = 1073741824

=== 4. STRINGS, BYTES E RUNES ===
len("ação")       = 6 (bytes)
RuneCountInString = 4 (caracteres)
palavra[0]        = 97 (um byte)
  posição 0: a (U+0061)
  posição 1: ç (U+00E7)
  posição 3: ã (U+00E3)
  posição 5: o (U+006F)
TrimSpace : "Go é simples, Go é rápido"
ToUpper   : GO É SIMPLES, GO É RÁPIDO
Contains  : true
Count Go  : 2
Replace   : Golang é simples, Golang é rápido
Fields    : ["Go" "é" "simples," "Go" "é" "rápido"]
Split     : ["a" "b" "c"]
Join      : 2026-10-18
Builder   : "0 1 2 3 4 "
Atoi("42")  = 42 <nil>
Atoi("42a") = strconv.Atoi: parsing "42a": invalid syntax
ParseFloat  = 3.75 | Itoa(7) + "!" = 7!
string(65)  = A | strconv.Itoa(65) = 65

=== 5. VERBOS DO FMT ===
%v  -> {O Cortiço 1890}
%+v -> {Titulo:O Cortiço Ano:1890}
%#v -> main.Livro{Titulo:"O Cortiço", Ano:1890}
%T  -> main.Livro
%d  -> [42] [   42] [42   ] [00042]
%f  -> [3.141590] [3.14] [    3.14]
%s  -> [Go] [        Go] [Go        ]
%q  -> "texto com \"aspas\""
%x  -> ff | %b -> 101 | %t -> true
Sprintf -> Go tem 17 anos
```

Repare nas posições do item 4: `ç` está na posição 1 e `ã` na **3** (não na 2), porque `ç` ocupa 2 bytes.

---

## Exercícios

1. Qual o zero value de `var x float64`, `var s string`, `var b bool` e `var p *int`?
2. Por que `x := 5` dá erro fora de uma função? Como declarar `x` no nível do pacote?
3. Este código compila? Se não, corrija:
   ```go
   preco := 19.90
   qtd := 3
   total := preco * qtd
   ```
4. Crie um "enum" `DiaSemana` (domingo a sábado) com `iota` e um método `String()` em português.
5. Quanto vale `len("café")`? E `utf8.RuneCountInString("café")`? Por quê?
6. Escreva uma função `iniciais(nome string) string` que devolva as iniciais em maiúsculas: `"maria da silva"` → `"MDS"`. (Dica: `strings.Fields`.)
7. Formate `1234.5` como `R$     1234.50` (largura 10, 2 casas).

<details>
<summary>Ver respostas</summary>

1. `0`, `""`, `false` e `nil`.
2. A declaração curta `:=` só existe dentro de funções. No pacote: `var x = 5` (ou `var x int = 5`).
3. Não compila: `mismatched types float64 and int`. Correção: `total := preco * float64(qtd)`. (E, se for dinheiro, o certo é trabalhar em centavos: `precoCentavos := 1990; total := precoCentavos * qtd`.)
4. ```go
   type DiaSemana int

   const (
   	Domingo DiaSemana = iota
   	Segunda
   	Terca
   	Quarta
   	Quinta
   	Sexta
   	Sabado
   )

   func (d DiaSemana) String() string {
   	nomes := [...]string{"domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"}
   	if d < Domingo || d > Sabado {
   		return "dia inválido"
   	}
   	return nomes[d]
   }
   ```
5. `len("café")` = **5** (o `é` ocupa 2 bytes em UTF-8). `RuneCountInString` = **4** (caracteres).
6. ```go
   func iniciais(nome string) string {
   	var sb strings.Builder
   	for _, parte := range strings.Fields(nome) {
   		primeira := []rune(parte)[0] // rune, para funcionar com "Élida"
   		sb.WriteString(strings.ToUpper(string(primeira)))
   	}
   	return sb.String()
   }
   ```
7. `fmt.Printf("R$ %10.2f\n", 1234.5)`.

</details>

---

⬅️ Anterior: [2. Ambiente e primeiro programa](02-ambiente-e-primeiro-programa.md) · ➡️ Próximo: [4. Controle de fluxo e funções](04-controle-de-fluxo-e-funcoes.md)
