# 5. Arrays, slices e maps

## Arrays: tamanho fixo

```go
var notas [3]float64              // [0 0 0]
dias := [...]string{"seg", "ter"} // o compilador conta: [2]string
notas[0] = 8.5
len(notas)                        // 3
```

- O tamanho **faz parte do tipo**: `[3]int` e `[4]int` são tipos diferentes.
- Arrays são **valores**: atribuir ou passar para uma função **copia tudo**.

Na prática, você quase nunca usa arrays diretamente. Eles são a "memória por baixo" dos **slices**.

---

## Slices: a "lista" do dia a dia

```go
frutas := []string{"maçã", "banana"} // literal (sem tamanho entre os colchetes)
frutas = append(frutas, "uva", "kiwi")
len(frutas)                          // 4
frutas[0]                            // "maçã"
frutas[10]                           // ❌ panic: index out of range [10] with length 4
```

### Como um slice funciona por dentro

Um slice é uma pequena struct com três campos: um **ponteiro** para um array, o **tamanho** (`len`) e a **capacidade** (`cap`, quanto cabe no array antes de precisar de outro).

```
s := []int{10, 20, 30}

  slice s                 array por baixo
┌──────────┐         ┌────┬────┬────┐
│ ponteiro ─┼───────▶│ 10 │ 20 │ 30 │
│ len = 3  │         └────┴────┴────┘
│ cap = 3  │
└──────────┘
```

Quando um `append` não cabe na capacidade, o Go **aloca um array maior** (normalmente o dobro, para slices pequenos), copia tudo e devolve um slice apontando para o novo. Por isso:

> ⚠️ **Sempre** use o resultado do `append`: `s = append(s, x)`. O slice antigo pode estar apontando para o array velho.

### Criando com `make`

```go
ids := make([]int, 0, 100) // len 0, cap 100: já reserva espaço para 100
buf := make([]byte, 512)   // len 512, todos zero
```

Se você sabe (mais ou menos) quantos itens vão entrar, reserve com `make([]T, 0, n)`: evita várias realocações.

### Fatiando: `s[inicio:fim]`

```go
s := []int{0, 1, 2, 3, 4, 5, 6, 7, 8, 9}
s[2:5] // [2 3 4]  (o fim NÃO entra)
s[:3]  // [0 1 2]
s[7:]  // [7 8 9]
s[:]   // tudo
```

### ⚠️ Fatias compartilham memória

Fatiar **não copia**: o pedaço aponta para o mesmo array.

```go
original := []int{1, 2, 3, 4, 5}
pedaco := original[1:3] // [2 3]
pedaco[0] = 99
fmt.Println(original)   // [1 99 3 4 5]  <- mudou o original!

pedaco = append(pedaco, 100) // ainda cabe no array: sobrescreve o 4
fmt.Println(original)        // [1 99 3 100 5]
```

Quando precisar de um slice **independente**, copie:

```go
independente := slices.Clone(original[1:3])

destino := make([]int, 2)
n := copy(destino, original) // copia min(len(destino), len(original)) itens
```

### `nil` x vazio

```go
var a []int     // nil: len 0, a == nil é true
b := []int{}    // vazio, mas não nil
```

Para quase tudo (`len`, `range`, `append`), os dois se comportam igual: `append` num slice `nil` funciona. A diferença aparece no **JSON**: `nil` vira `null` e o vazio vira `[]`. Em APIs, prefira devolver `[]` (veja o Projeto 2).

---

## O pacote `slices` (Go 1.21+)

Antes dele, cada um escrevia o seu "contains". Hoje:

| Função | O que faz |
|---|---|
| `slices.Contains(s, v)` | Tem o valor? |
| `slices.Index(s, v)` | Posição do valor (ou -1) |
| `slices.IndexFunc(s, func(v T) bool)` | Posição do primeiro que passa no teste |
| `slices.Sort(s)` | Ordena **no lugar** (números e strings) |
| `slices.SortFunc(s, func(a, b T) int)` | Ordena com sua regra de comparação |
| `slices.SortStableFunc` | Idem, mantendo a ordem original dos empates |
| `slices.Sorted(seq)` | Devolve uma **cópia** ordenada (recebe um iterador) |
| `slices.BinarySearch(s, v)` | Busca binária num slice ordenado |
| `slices.Max(s)`, `slices.Min(s)` | Maior e menor (panic se vazio) |
| `slices.Reverse(s)` | Inverte no lugar |
| `slices.Equal(a, b)` | Mesmos elementos na mesma ordem? |
| `slices.Clone(s)` | Cópia |
| `slices.Compact(s)` | Remove repetidos **seguidos** (ordene antes para remover todos) |
| `slices.Delete(s, i, j)` | Remove `s[i:j]` |
| `slices.DeleteFunc(s, func(v T) bool)` | Remove quem devolver `true` |
| `slices.Insert(s, i, vs...)` | Insere na posição `i` |
| `slices.Collect(seq)` | Junta um iterador num slice |

### Ordenando structs

A função de comparação devolve **negativo** (a vem antes), **zero** (empate) ou **positivo** (b vem antes). O pacote `cmp` ajuda:

```go
alunos := []Aluno{{"Ana", 8.7}, {"Bruno", 6.2}, {"Carla", 9.4}, {"Davi", 6.2}}

// Maior média primeiro; no empate, ordem alfabética.
slices.SortFunc(alunos, func(a, b Aluno) int {
	return cmp.Or(
		cmp.Compare(b.Media, a.Media),   // b antes de a = decrescente
		strings.Compare(a.Nome, b.Nome), // só é usado se o anterior der 0
	)
})
// [{Carla 9.4} {Ana 8.7} {Bruno 6.2} {Davi 6.2}]
```

`cmp.Or` devolve o primeiro valor diferente de zero: é o jeito elegante de ordenar por vários critérios.

---

## Maps: chave → valor

```go
estoque := map[string]int{
	"caneta":  120,
	"caderno": 35, // a vírgula no último item é obrigatória
}
estoque["borracha"] = 60 // insere
estoque["caneta"] -= 20  // altera
delete(estoque, "caderno")
len(estoque)             // 2
```

### Lendo: o "comma ok"

Ler uma chave que não existe **não dá erro**: devolve o zero value. Para saber se a chave existe, use o segundo retorno:

```go
qtd := estoque["lápis"]           // 0 (não existe, ou existe com 0?)
qtd, ok := estoque["lápis"]       // ok == false: não existe
if _, existe := estoque["caneta"]; existe {
	// ...
}
```

### Regras importantes

| Regra | Consequência |
|---|---|
| A **ordem** de um `range` num map é **aleatória** (de propósito, muda a cada execução) | Para imprimir em ordem, ordene as chaves: `slices.Sorted(maps.Keys(m))`. (O `fmt.Println(m)` já imprime ordenado) |
| Map `nil` pode ser **lido**, mas **escrever dá panic** | `var m map[string]int; m["x"] = 1` → `panic: assignment to entry in nil map`. Crie com `map[...]...{}` ou `make` |
| Chaves precisam ser **comparáveis** com `==` | `string`, números, `bool`, ponteiros, structs e arrays de comparáveis. Slices, maps e funções **não** podem ser chave |
| Maps são "referências" | Passar um map para uma função e alterar lá dentro altera o original |
| Maps **não** são seguros para uso concorrente | Duas goroutines escrevendo ao mesmo tempo = `fatal error: concurrent map writes`. Proteja com `sync.Mutex` ([cap. 9](09-concorrencia.md)) |
| Não dá para pegar o endereço de um valor do map | `&m["x"]` não compila. Para alterar um campo de uma struct no map, leia, altere e grave de volta (ou guarde ponteiros) |

### Padrões comuns

```go
// Contar
contagem := map[string]int{}
for _, palavra := range palavras {
	contagem[palavra]++ // chave nova começa no zero value (0)
}

// Agrupar
porCategoria := map[string][]string{}
porCategoria["fruta"] = append(porCategoria["fruta"], "maçã") // append em nil funciona

// Conjunto (set): o valor não importa
vistos := map[string]struct{}{} // struct{} ocupa zero bytes
vistos["ana"] = struct{}{}
if _, ja := vistos["ana"]; ja { /* ... */ }
```

### O pacote `maps`

| Função | O que faz |
|---|---|
| `maps.Keys(m)` / `maps.Values(m)` | Iteradores das chaves / valores (use com `slices.Sorted` ou `slices.Collect`) |
| `maps.Clone(m)` | Cópia rasa |
| `maps.Equal(a, b)` | Mesmas chaves e valores? |
| `maps.Copy(destino, origem)` | Copia (sobrescreve) as entradas |
| `maps.DeleteFunc(m, func(k, v) bool)` | Remove quem passar no teste |
| `clear(m)` | Função nativa: esvazia o map (ou zera um slice) |

---

## Programa de exemplo

Arquivo: [exemplos/ex05-slices-maps/main.go](exemplos/ex05-slices-maps/main.go)

```bash
./rodar.sh ex05-slices-maps
```

```
=== 1. ARRAYS (tamanho fixo, faz parte do tipo) ===
notas: [8.5 0 0] | len: 3
dias: [seg ter qua] | cópia alterada: [SEG ter qua]

=== 2. SLICES (a "lista" do dia a dia) ===
frutas: [maçã banana uva kiwi] | len: 4
make: [] len=0 cap=5
  append 0 -> len=1  cap=1
  append 1 -> len=2  cap=2
  append 2 -> len=3  cap=4
  append 4 -> len=5  cap=8
  append 8 -> len=9  cap=16
s[2:5] = [2 3 4] | s[:3] = [0 1 2] | s[7:] = [7 8 9]
  0: maçã
  1: banana
  2: uva
  3: kiwi

=== 3. ⚠️ FATIAS COMPARTILHAM MEMÓRIA ===
original depois de mudar o pedaço: [1 99 3 4 5]
original depois do append no pedaço: [1 99 3 100 5]
clone alterado: [-1 3] | original intacto: [1 99 3 100 5]
copy copiou 2 elementos: [1 99]

=== 4. PACOTE slices ===
Contains 19 : true
Index 3     : 3
Max / Min   : 42 / 3
Sorted      : [3 7 19 25 42] | original: [42 7 19 3 25]
Sort+Reverse: [42 25 19 7 3]
Delete(1,3) : [42 7 3]
ranking     : [{Carla 9.4} {Ana 8.7} {Bruno 6.2} {Davi 6.2}]
1º abaixo de 7: Bruno

=== 5. MAPS ===
lápis não cadastrado (qtd devolvida: 0)
  borracha  60
  caneta   100
len: 2
agrupado: map[fruta:[maçã uva] legume:[cenoura]]
ler de map nil: 0

=== 6. CASO: AS PALAVRAS MAIS FREQUENTES ===
  go         5 ■■■■■
  rápido     3 ■■■
  simples    2 ■■
  biblioteca 1 ■
```

Repare no item 2: a capacidade **dobra** (1, 2, 4, 8, 16) e só muda quando o `append` não cabe mais. Para slices grandes, o crescimento passa a ser menor que o dobro.

---

## Exercícios

1. Qual a diferença entre `var a [3]int` e `var s []int`?
2. O que imprime? Por quê?
   ```go
   a := []int{1, 2, 3}
   b := a
   b[0] = 100
   fmt.Println(a)
   ```
3. Escreva `removerDuplicados(s []string) []string` mantendo a ordem da primeira aparição (use um map como conjunto).
4. Dado `vendas := map[string][]float64{"ana": {100, 250}, "bia": {80}, "caio": {300, 20, 50}}`, imprima o total de cada vendedor **em ordem alfabética**.
5. Por que este código dá panic? Corrija.
   ```go
   var cache map[string]int
   cache["x"] = 1
   ```
6. Ordene `[]Produto{Nome string; Preco int}` do mais barato para o mais caro; no empate, por nome.
7. Escreva `inverter[T any](s []T) []T` que devolva um slice **novo** invertido, sem alterar o original.

<details>
<summary>Ver respostas</summary>

1. `[3]int` é um array de tamanho fixo 3 (já existe, com três zeros). `[]int` é um slice: começa `nil`, com `len` 0, e cresce com `append`.
2. `[100 2 3]`. `b := a` copia só o "cabeçalho" do slice (ponteiro, len, cap): os dois apontam para o **mesmo** array. Para copiar os dados: `b := slices.Clone(a)`.
3. ```go
   func removerDuplicados(s []string) []string {
   	vistos := map[string]struct{}{}
   	var resultado []string
   	for _, v := range s {
   		if _, ja := vistos[v]; ja {
   			continue
   		}
   		vistos[v] = struct{}{}
   		resultado = append(resultado, v)
   	}
   	return resultado
   }
   ```
4. ```go
   for _, nome := range slices.Sorted(maps.Keys(vendas)) {
   	total := 0.0
   	for _, v := range vendas[nome] {
   		total += v
   	}
   	fmt.Printf("%-5s %8.2f\n", nome, total)
   }
   ```
5. `cache` é um map `nil`: dá para ler, mas não escrever. Correção: `cache := map[string]int{}` (ou `make(map[string]int)`).
6. ```go
   slices.SortFunc(produtos, func(a, b Produto) int {
   	return cmp.Or(cmp.Compare(a.Preco, b.Preco), strings.Compare(a.Nome, b.Nome))
   })
   ```
7. ```go
   func inverter[T any](s []T) []T {
   	r := slices.Clone(s)
   	slices.Reverse(r)
   	return r
   }
   ```
   (O `[T any]` é generics: [capítulo 10](10-generics-arquivos-json.md).)

</details>

---

⬅️ Anterior: [4. Controle de fluxo e funções](04-controle-de-fluxo-e-funcoes.md) · ➡️ Próximo: [6. Structs, métodos e interfaces](06-structs-metodos-interfaces.md)
