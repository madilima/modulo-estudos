# 4. Controle de fluxo e funções

## `if`

```go
if saldo < 0 {
	fmt.Println("conta negativa")
} else if saldo == 0 {
	fmt.Println("conta zerada")
} else {
	fmt.Println("conta positiva")
}
```

- **Sem parênteses** em volta da condição.
- **Chaves obrigatórias**, mesmo com uma linha só.
- A condição precisa ser `bool` de verdade: `if n { }` com `n int` não compila (não existe "valor verdadeiro" como em JavaScript).

### `if` com inicialização

Antes da condição, dá para declarar variáveis que só existem dentro do `if`/`else`:

```go
if n, err := strconv.Atoi(entrada); err != nil {
	fmt.Println("não é número")
} else {
	fmt.Println("dobro:", n*2)
}
// n e err não existem aqui fora
```

É o jeito mais comum de tratar erros curtos: `if err := salvar(); err != nil { ... }`.

### Retorne cedo (*early return*)

Em vez de `if`s aninhados, trate os casos de erro primeiro e saia:

```go
// ❌ "pirâmide"
func processar(p *Pedido) error {
	if p != nil {
		if p.Valor > 0 {
			if p.Cliente != "" {
				// ... o trabalho de verdade, lá no fundo
			}
		}
	}
	return nil
}

// ✅ o caminho feliz fica alinhado à esquerda
func processar(p *Pedido) error {
	if p == nil {
		return errors.New("pedido nulo")
	}
	if p.Valor <= 0 {
		return errors.New("valor inválido")
	}
	if p.Cliente == "" {
		return errors.New("cliente obrigatório")
	}
	// ... o trabalho de verdade
	return nil
}
```

Esse estilo é tão comum em Go que o código "bem escrito" quase nunca tem `else` depois de um `return`.

---

## `for`: o único laço do Go

Não existe `while` nem `do-while`. O `for` faz tudo:

| Forma | Equivale a | Exemplo |
|---|---|---|
| Clássico | `for (i = 0; i < n; i++)` | `for i := 0; i < 10; i++ { }` |
| Só condição | `while (cond)` | `for n > 1 { n /= 2 }` |
| Infinito | `while (true)` | `for { ... break ... }` |
| `range` sobre inteiro (Go 1.22+) | `for (i = 0; i < n; i++)` | `for i := range 10 { }` |
| `range` sobre slice/array | `forEach` com índice | `for i, v := range lista { }` |
| `range` sobre map | `for (k in obj)` | `for chave, valor := range m { }` |
| `range` sobre string | percorrer caracteres | `for pos, r := range "ação" { }` |
| `range` sobre canal | ler até fechar | `for msg := range canal { }` ([cap. 9](09-concorrencia.md)) |
| `range` sobre função (Go 1.23+) | iteradores | `for v := range seq { }` ([cap. 10](10-generics-arquivos-json.md)) |

No `range`, use `_` para o que não interessa: `for _, v := range lista` (só os valores) ou `for i := range lista` (só os índices).

### `break`, `continue` e rótulos

```go
for i := range 11 {
	if i%2 != 0 {
		continue // pula para a próxima volta
	}
	fmt.Print(i, " ")
}

externo: // um rótulo
	for i := 1; i <= 3; i++ {
		for j := 1; j <= 3; j++ {
			if i*j == 4 {
				break externo // sai dos DOIS laços
			}
		}
	}
```

> 📌 **Mudança do Go 1.22:** antes, a variável do `for` era **uma só** para todas as voltas, e closures ou goroutines criadas dentro do laço viam todas o último valor. Desde o 1.22, **cada volta tem a sua variável** e esse bug clássico sumiu. Em código antigo, você ainda vai ver a "correção" `v := v` dentro do laço; hoje ela é desnecessária.

---

## `switch`

```go
switch dia {
case "sábado", "domingo": // vários valores no mesmo case
	fmt.Println("fim de semana")
case "segunda", "terça", "quarta", "quinta", "sexta":
	fmt.Println("dia útil")
default:
	fmt.Println("desconhecido")
}
```

- **Não precisa de `break`**: só um `case` executa (o primeiro que casar).
- Os `case` podem ser expressões, não só constantes.
- `default` é opcional e pode ficar em qualquer posição.

### `switch` sem expressão: a melhor forma de fazer faixas

```go
func classificarIMC(imc float64) string {
	switch { // = switch true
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
```

Os `case` são testados **em ordem** e o primeiro verdadeiro ganha, por isso cada faixa só precisa do limite superior.

### `fallthrough`

Força a execução do **próximo** `case` (sem testar a condição dele). É raro:

```go
switch nivel {
case 3:
	fmt.Print("admin ")
	fallthrough
case 2:
	fmt.Print("editar ")
	fallthrough
case 1:
	fmt.Print("ler")
}
// nivel 2 -> "editar ler"
```

Existe ainda o **type switch** (`switch v := x.(type)`), que escolhe pelo **tipo** de uma interface: veja o [capítulo 6](06-structs-metodos-interfaces.md#type-switch-e-type-assertion).

---

## Funções

```go
func somar(a int, b int) int {
	return a + b
}

func somar2(a, b int) int { // parâmetros seguidos do mesmo tipo: tipo uma vez só
	return a + b
}
```

Go **não tem**: sobrecarga (duas funções com o mesmo nome), parâmetros com valor padrão, parâmetros nomeados na chamada. Quando precisar de muitas opções, passe uma struct de configuração ([capítulo 12](12-coisas-uteis.md#receitas)).

### Múltiplos retornos

```go
func dividir(a, b int) (int, int) {
	return a / b, a % b
}

q, r := dividir(17, 5) // 3, 2
q, _ = dividir(17, 5)  // ignora o resto
```

O uso mais importante é o padrão **`(resultado, error)`**:

```go
func dividirSeguro(a, b int) (int, error) {
	if b == 0 {
		return 0, errors.New("divisão por zero")
	}
	return a / b, nil
}

if _, err := dividirSeguro(1, 0); err != nil {
	fmt.Println("erro:", err)
}
```

O erro é **sempre o último** retorno, e quando há erro os outros valores são zero e não devem ser usados. O [capítulo 7](07-erros.md) é todo sobre isso.

### Retornos nomeados

```go
func estatisticas(valores []float64) (minimo, maximo, media float64) {
	if len(valores) == 0 {
		return // devolve os valores atuais: 0, 0, 0
	}
	// ... calcula minimo, maximo e media ...
	return
}
```

Os retornos nomeados já nascem com zero value e um `return` sozinho os devolve. Servem para **documentar** o que cada valor é; em funções longas, o `return` "pelado" deixa o código difícil de seguir, então use com moderação.

### Funções variádicas

```go
func somar(numeros ...int) int { // numeros é um []int
	total := 0
	for _, n := range numeros {
		total += n
	}
	return total
}

somar()            // 0
somar(1, 2, 3)     // 6
notas := []int{10, 20, 30}
somar(notas...)    // 60: "espalha" o slice nos argumentos
```

`fmt.Println(a ...any)` é variádica: por isso aceita quantos argumentos você quiser.

### Funções são valores

Funções podem ser guardadas em variáveis, passadas como argumento e devolvidas:

```go
func aplicar(a, b int, operacao func(int, int) int) int {
	return operacao(a, b)
}

multiplicar := func(a, b int) int { return a * b } // função anônima
aplicar(6, 7, multiplicar)                          // 42
aplicar(6, 7, func(a, b int) int { return a - b })  // -1
```

É assim que funcionam `slices.SortFunc`, os handlers HTTP (`http.HandleFunc("/", func(w, r) {...})`) e os middlewares.

### Closures

Uma função anônima "captura" as variáveis de onde foi criada, e elas continuam vivas enquanto a função existir:

```go
func novoGeradorDeSenhas(prefixo string) func() string {
	contador := 0
	return func() string {
		contador++ // cada gerador tem o SEU contador
		return fmt.Sprintf("%s-%03d", prefixo, contador)
	}
}

caixa := novoGeradorDeSenhas("CX")
preferencial := novoGeradorDeSenhas("PF")
caixa()        // "CX-001"
caixa()        // "CX-002"
preferencial() // "PF-001"
```

---

## `defer`: "faça isto quando a função terminar"

`defer` agenda uma chamada para quando a função **retornar**, aconteça o que acontecer (até em `panic`). O uso clássico é liberar recursos logo depois de obtê-los:

```go
arquivo, err := os.Open("dados.csv")
if err != nil {
	return err
}
defer arquivo.Close() // fecha ao sair, não importa por qual return

// ... usa o arquivo, com vários returns no caminho ...
```

| Regra | Exemplo |
|---|---|
| Vários `defer` rodam em **ordem inversa** (pilha: o último agendado roda primeiro) | `defer A; defer B` → B, depois A |
| Os **argumentos** são avaliados na hora do `defer`, não na hora da execução | `x := 1; defer fmt.Println(x); x = 2` imprime **1** |
| Um `defer` com função anônima pode **ler e mudar** os retornos nomeados | usado para converter `panic` em `error` ([cap. 7](07-erros.md)) |

Outros usos comuns: `defer mu.Unlock()` logo depois de `mu.Lock()`, `defer resp.Body.Close()` depois de uma requisição HTTP, `defer cancel()` depois de criar um `context`.

> ⚠️ `defer` dentro de um laço só roda quando a **função** termina, não ao fim de cada volta. Abrir mil arquivos num laço com `defer f.Close()` mantém os mil abertos até o fim. Nesse caso, mova o corpo do laço para uma função.

---

## Programa de exemplo

Arquivo: [exemplos/ex03-fluxo-funcoes/main.go](exemplos/ex03-fluxo-funcoes/main.go)

```bash
./rodar.sh ex03-fluxo-funcoes
```

```
=== 1. IF ===
"42" -> positivo (dobro = 84)
"-7" -> negativo
"abc" -> não é número

=== 2. FOR (o único laço do Go) ===
clássico i=1
clássico i=2
clássico i=3
estilo while: n terminou em 1
infinito: parou na tentativa 3
range 0  range 1  range 2
pares até 10: 0 2 4 6 8 10
rótulo: saiu dos dois laços em i=2 j=2

=== 3. SWITCH ===
sábado -> fim de semana
terça -> dia útil
feriado -> desconhecido
IMC 17.2 -> abaixo do peso
IMC 22.0 -> normal
IMC 27.5 -> sobrepeso
IMC 31.8 -> obesidade
nível 2 libera: editar ler

=== 4. FUNÇÕES ===
17 / 5 = 3, resto 2
erro: divisão por zero
mín=4.25 máx=9.00 média=7.19
somar()        = 0
somar(1, 2, 3) = 6
somar(notas...) = 60
aplicar(6, 7, multiplicar) = 42
aplicar(6, 7, subtração)   = -1

=== 5. CLOSURES ===
CX-001 CX-002 PF-001 CX-003 PF-002

=== 6. DEFER ===
abrindo recurso
trabalhando...
fim da função (agora os defers rodam)
defer do laço, i = 2
defer do laço, i = 1
defer do laço, i = 0
defer 2: gravando log
defer 1: fechando recurso (executa por último)
```

---

## Caso de uso: validar CPF

Arquivo: [exemplos/ex04-cpf/main.go](exemplos/ex04-cpf/main.go)

Validar CPF é tarefa de todo sistema brasileiro, e junta quase tudo deste capítulo: laços sobre runes, `switch` sem expressão, funções pequenas e o padrão `(valor, error)`.

**A regra dos dígitos verificadores:** multiplique os 9 primeiros dígitos pelos pesos 10, 9, ..., 2 e some. Se o resto da divisão por 11 for menor que 2, o 1º dígito é 0; senão, é 11 − resto. Para o 2º dígito, faça o mesmo com os 10 primeiros e pesos 11 a 2.

```go
// digitoVerificador calcula um dígito a partir dos primeiros n dígitos.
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

func ValidarCPF(entrada string) (string, error) {
	cpf, err := somenteDigitos(entrada) // tira pontos, traço e espaços
	if err != nil {
		return "", err
	}
	if len(cpf) != 11 {
		return "", ErrTamanho
	}
	if strings.Count(cpf, cpf[:1]) == 11 { // 111.111.111-11 passa na conta, mas é inválido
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
```

```bash
./rodar.sh ex04-cpf
```

```
ENTRADA              RESULTADO
-------------------- ------------------------------------------
"529.982.247-25"     ✅ 529.982.247-25 (mascarado: ***.982.247-**)
"52998224725"        ✅ 529.982.247-25 (mascarado: ***.982.247-**)
" 111.444.777-35 "   ✅ 111.444.777-35 (mascarado: ***.444.777-**)
"529.982.247-26"     ❌ dígito verificador não confere (esperado 25)
"111.111.111-11"     ❌ todos os dígitos são iguais
"123.456.789"        ❌ o CPF deve ter 11 dígitos
"529.982.247-2X"     ❌ caractere inválido: 'X'

3 de 7 CPFs válidos
errors.Is: confira se o CPF foi digitado certo
```

> 💡 O truque `int(r - '0')`: os dígitos `'0'` a `'9'` são consecutivos na tabela Unicode, então subtrair `'0'` de um caractere-dígito dá o número dele.

---

## Exercícios

1. Escreva o FizzBuzz de 1 a 20: múltiplos de 3 imprimem "Fizz", de 5 "Buzz", dos dois "FizzBuzz", os outros o número. Use `switch` sem expressão.
2. Quantas vezes o `Println` executa? O que imprime?
   ```go
   for i := 10; i > 0; i -= 3 {
   	fmt.Println(i)
   }
   ```
3. Escreva `minMax(nums ...int) (int, int, error)`, que devolve um erro se não receber nenhum número.
4. O que este código imprime? Por quê?
   ```go
   x := 1
   defer fmt.Println("defer:", x)
   x = 2
   fmt.Println("fim:", x)
   ```
5. Crie `novoContador() (incrementar func(), valor func() int)`: duas closures que compartilham o mesmo contador.
6. Escreva uma função recursiva `fatorial(n int) int`. E uma versão com laço.
7. No `ex04`, acrescente a função `GerarCPF(base string) string`, que recebe 9 dígitos e devolve o CPF completo com os verificadores.

<details>
<summary>Ver respostas</summary>

1. ```go
   for i := 1; i <= 20; i++ {
   	switch {
   	case i%15 == 0:
   		fmt.Println("FizzBuzz")
   	case i%3 == 0:
   		fmt.Println("Fizz")
   	case i%5 == 0:
   		fmt.Println("Buzz")
   	default:
   		fmt.Println(i)
   	}
   }
   ```
   O `i%15` vem primeiro: no `switch`, o primeiro `case` verdadeiro ganha.
2. 4 vezes: 10, 7, 4, 1.
3. ```go
   func minMax(nums ...int) (int, int, error) {
   	if len(nums) == 0 {
   		return 0, 0, errors.New("nenhum número informado")
   	}
   	menor, maior := nums[0], nums[0]
   	for _, n := range nums[1:] {
   		menor = min(menor, n)
   		maior = max(maior, n)
   	}
   	return menor, maior, nil
   }
   ```
4. Imprime `fim: 2` e depois `defer: 1`. Os argumentos do `defer` são avaliados **na hora em que o defer é declarado**, quando `x` ainda valia 1. (Com `defer func() { fmt.Println("defer:", x) }()`, imprimiria 2, porque a closure lê `x` na hora de executar.)
5. ```go
   func novoContador() (func(), func() int) {
   	n := 0
   	return func() { n++ }, func() int { return n }
   }

   inc, valor := novoContador()
   inc(); inc()
   fmt.Println(valor()) // 2
   ```
6. ```go
   func fatorial(n int) int {
   	if n <= 1 {
   		return 1
   	}
   	return n * fatorial(n-1)
   }

   func fatorialLaco(n int) int {
   	r := 1
   	for i := 2; i <= n; i++ {
   		r *= i
   	}
   	return r
   }
   ```
   (Cuidado: `fatorial(21)` já estoura um `int64`.)
7. ```go
   func GerarCPF(base string) string {
   	digitos := make([]int, 0, 11)
   	for _, r := range base {
   		digitos = append(digitos, int(r-'0'))
   	}
   	digitos = append(digitos, digitoVerificador(digitos))
   	digitos = append(digitos, digitoVerificador(digitos))
   	var sb strings.Builder
   	for _, d := range digitos {
   		sb.WriteByte(byte('0' + d))
   	}
   	return FormatarCPF(sb.String())
   }
   ```
   `GerarCPF("529982247")` → `"529.982.247-25"`.

</details>

---

⬅️ Anterior: [3. Tipos, variáveis e constantes](03-tipos-variaveis-constantes.md) · ➡️ Próximo: [5. Arrays, slices e maps](05-arrays-slices-maps.md)
