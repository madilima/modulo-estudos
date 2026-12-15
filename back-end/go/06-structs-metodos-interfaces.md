# 6. Structs, métodos e interfaces

Go não tem classes, herança nem `implements`. Tem três peças simples que, juntas, fazem tudo isso: **structs** (os dados), **métodos** (o comportamento) e **interfaces** (o contrato).

## Structs

```go
type Endereco struct {
	Cidade string
	UF     string
}

type Cliente struct {
	Nome  string
	Email string
	Idade int
}
```

### Criando

```go
c1 := Cliente{Nome: "Ana", Email: "ana@exemplo.com"} // ✅ com o nome dos campos (Idade fica 0)
c2 := Cliente{"Bia", "bia@exemplo.com", 30}          // ⚠️ posicional: quebra se alguém mudar a ordem dos campos
var c3 Cliente                                       // zero value: {"" "" 0}
p := &Cliente{Nome: "Caio"}                          // ponteiro para uma struct nova

c1.Idade = 28
p.Idade = 40 // com ponteiro, o Go faz o (*p).Idade sozinho
```

Prefira **sempre** o formato com nomes. O posicional só é aceitável em structs minúsculas e óbvias.

### Comparando e copiando

- Structs são **valores**: `c2 := c1` copia todos os campos.
- Dá para comparar com `==` se todos os campos forem comparáveis (sem slices, maps ou funções).

### Struct anônima

Para dados usados uma vez só (muito comum em testes de tabela e em JSON de entrada):

```go
ponto := struct{ X, Y int }{3, 4}

casos := []struct {
	entrada string
	quer    int
}{
	{"42", 42},
	{"-7", -7},
}
```

---

## Métodos

Um método é uma função com um **receptor**: o valor "dono" da chamada, escrito antes do nome.

```go
func (c Cliente) Descricao() string {
	return fmt.Sprintf("%s <%s>", c.Nome, c.Email)
}

c1.Descricao() // "Ana <ana@exemplo.com>"
```

Dá para criar métodos em **qualquer tipo seu**, não só em structs:

```go
type Centavos int64

func (c Centavos) String() string {
	return fmt.Sprintf("R$ %d,%02d", c/100, c%100)
}
```

### Receptor por valor x por ponteiro

| | `func (c Conta) ...` (valor) | `func (c *Conta) ...` (ponteiro) |
|---|---|---|
| O método recebe | Uma **cópia** | O **endereço** do original |
| Pode alterar o original? | ❌ Não | ✅ Sim |
| Use quando | O método só lê, e a struct é pequena | O método **altera** o valor, ou a struct é grande, ou tem um `sync.Mutex` dentro |

```go
type Contador struct{ n int }

func (c Contador) IncrementarCopia()     { c.n++ } // ❌ altera a cópia, que é jogada fora
func (c *Contador) IncrementarPonteiro() { c.n++ } // ✅ altera o original

c := Contador{}
c.IncrementarCopia()
c.IncrementarPonteiro() // o Go faz (&c).IncrementarPonteiro() sozinho
fmt.Println(c.n)        // 1
```

> 💡 **Regra prática:** se **algum** método do tipo precisa de ponteiro, use ponteiro em **todos**. Misturar confunde e causa surpresas com interfaces (veja abaixo).

### Construtores e o zero value útil

Go não tem construtor. A convenção é uma função `NovoX` / `NewX` que devolve o valor pronto:

```go
type Carrinho struct {
	Cliente Cliente
	itens   map[string]Centavos // minúsculo: só o pacote enxerga
}

func NovoCarrinho(c Cliente) *Carrinho {
	return &Carrinho{Cliente: c, itens: map[string]Centavos{}}
}
```

Quando possível, projete o tipo para que o **zero value já funcione** (como `strings.Builder`, `bytes.Buffer` e `sync.Mutex`): aí nem precisa de construtor.

### Visibilidade: maiúscula ou minúscula

| Nome começa com | Visível |
|---|---|
| **Maiúscula** (`Cliente`, `Nome`, `Descricao`) | Fora do pacote (exportado, "público") |
| minúscula (`itens`, `calcular`) | Só dentro do próprio pacote |

Vale para tipos, funções, métodos, campos, constantes e variáveis. Não existe `private` por arquivo nem `protected`. E campos minúsculos são **ignorados pelo `encoding/json`**, uma pegadinha clássica ([capítulo 10](10-generics-arquivos-json.md)).

---

## Composição com *embedding*

Em vez de herança, Go **embute** um tipo dentro de outro. Os campos e métodos do tipo embutido são **promovidos**:

```go
type Cliente struct {
	Nome     string
	Email    string
	Endereco // embutido: sem nome de campo
}

c := Cliente{Nome: "Ana", Endereco: Endereco{Cidade: "Recife", UF: "PE"}}
c.UF          // "PE": promovido
c.Endereco.UF // "PE": o caminho completo também funciona
```

| Herança (Java) | Embedding (Go) |
|---|---|
| `Cliente` **é um** `Endereco` | `Cliente` **tem um** `Endereco`, e usa os campos dele como se fossem seus |
| Polimorfismo pela hierarquia | Polimorfismo **só por interfaces** |
| Sobrescrever um método da classe-mãe | Se `Cliente` tiver um método com o mesmo nome, ele "esconde" o do embutido (sem `super`) |

Um uso poderoso é embutir para **reaproveitar tudo e trocar uma coisa só**. No Projeto 2, um teste cria um repositório que falha embutindo o de verdade:

```go
type repoQuebrado struct {
	*memoria.Repositorio // herda todos os métodos...
}

// ...e troca só este
func (repoQuebrado) ListarLivros(context.Context) ([]biblioteca.Livro, error) {
	return nil, errors.New("conexão com o banco recusada")
}
```

---

## Interfaces

Uma interface é uma **lista de métodos**. Qualquer tipo que tenha esses métodos **implementa a interface automaticamente**, sem declarar nada:

```go
type MeioPagamento interface {
	Nome() string
	Taxa(valor Centavos) Centavos
}

type Pix struct{ Chave string }

func (Pix) Nome() string                 { return "Pix" }
func (Pix) Taxa(valor Centavos) Centavos { return 0 }

type Boleto struct{ DiasVencimento int }

func (Boleto) Nome() string                 { return "Boleto" }
func (Boleto) Taxa(valor Centavos) Centavos { return 350 }

// cobrar funciona com QUALQUER meio de pagamento, inclusive os que ainda nem existem.
func cobrar(valor Centavos, meio MeioPagamento) Centavos {
	return valor - meio.Taxa(valor)
}
```

`Pix` e `Boleto` nunca mencionam `MeioPagamento`. Isso tem uma consequência enorme: **você pode criar uma interface para tipos que não são seus** (de outra biblioteca, da biblioteca padrão), e a interface pode ficar no pacote de **quem usa**, não de quem implementa.

> 💡 Para garantir em tempo de compilação que um tipo implementa a interface (e ganhar uma mensagem de erro clara se não implementar):
> ```go
> var _ MeioPagamento = Pix{}
> var _ biblioteca.Repositorio = (*Repositorio)(nil) // para tipo com métodos de ponteiro
> ```

### As interfaces mais importantes da biblioteca padrão

São **pequenas** (um ou dois métodos), e é isso que as torna úteis em todo lugar:

| Interface | Método(s) | Quem implementa |
|---|---|---|
| `error` | `Error() string` | Todo erro ([cap. 7](07-erros.md)) |
| `fmt.Stringer` | `String() string` | Qualquer tipo que queira controlar como é impresso |
| `io.Reader` | `Read(p []byte) (n int, err error)` | Arquivos, conexões, corpo de requisição HTTP, `strings.NewReader`, gzip... |
| `io.Writer` | `Write(p []byte) (n int, err error)` | Arquivos, `os.Stdout`, resposta HTTP, `bytes.Buffer`, hash, gzip... |
| `io.Closer` | `Close() error` | Tudo que precisa ser fechado |
| `http.Handler` | `ServeHTTP(w, r)` | Cada rota de um servidor ([cap. 11](11-web-e-apis.md)) |

Como `fmt.Fprintf` aceita **qualquer** `io.Writer`, a mesma função escreve na tela, num arquivo, numa resposta HTTP ou num buffer de teste. E como `gzip.NewReader` recebe um `io.Reader` e **devolve** outro, dá para "empilhar" leitores: no Projeto 1, o código que lê o log não sabe se o arquivo era `.gz`.

```go
f, _ := os.Open("acesso.log.gz") // io.Reader: bytes compactados
gz, _ := gzip.NewReader(f)       // io.Reader: bytes descompactados
scanner := bufio.NewScanner(gz)  // lê linha a linha, sem saber de onde vem
```

> **Resposta direta:** "Aceite interfaces, devolva structs." Funções recebem a interface **menor** que precisam (`io.Reader`, não `*os.File`) e devolvem tipos concretos. Interfaces grandes, criadas "por precaução", são um cheiro de código vindo de outras linguagens.

### `any`: a interface vazia

`any` (apelido de `interface{}`) é a interface **sem métodos**: todo tipo a implementa. Use com moderação: você perde a checagem de tipos. Aparece em `fmt.Println(a ...any)`, em JSON genérico e em código de antes dos generics.

### Type switch e type assertion

Para recuperar o tipo concreto que está dentro de uma interface:

```go
// type assertion com "comma ok": nunca dá panic
if cartao, ok := meio.(Cartao); ok {
	fmt.Println("parcelas:", cartao.Parcelas)
}

c := meio.(Cartao) // ⚠️ sem o ok: panic se não for Cartao

// type switch: um case por tipo
switch m := meio.(type) {
case Pix:
	fmt.Println("chave", m.Chave) // m já é Pix aqui dentro
case Cartao:
	fmt.Println(m.Parcelas, "parcelas")
case nil:
	fmt.Println("nenhum meio")
default:
	fmt.Printf("tipo inesperado %T\n", m)
}
```

Se você está fazendo muito type switch, provavelmente falta um **método** na interface.

### Receptor de ponteiro e interfaces

Se `Taxa` tiver receptor **ponteiro** (`func (c *Cartao) Taxa(...)`), então só `*Cartao` implementa a interface; `Cartao` (o valor) não:

```go
var m MeioPagamento = Cartao{}  // ❌ Cartao does not implement MeioPagamento (method Taxa has pointer receiver)
var m MeioPagamento = &Cartao{} // ✅
```

### ⚠️ A interface que é `nil` "por fora" mas não "por dentro"

Uma interface só é `nil` se não tiver **nem tipo nem valor**. Guardar um ponteiro `nil` numa interface a torna **não-nil**:

```go
func validar() error {
	var erro *ErroValidacao // nil
	// ... nenhum problema encontrado ...
	return erro // ❌ devolve uma interface com tipo *ErroValidacao e valor nil
}

err := validar()
fmt.Println(err == nil) // false (!)
```

**Sempre** devolva `nil` literal quando não houver erro. É o motivo do comentário no `validador.erro()` do Projeto 2. Mais no [capítulo 12](12-coisas-uteis.md#pegadinhas-que-todo-mundo-cai).

---

## Programa de exemplo

Arquivo: [exemplos/ex06-structs-interfaces/main.go](exemplos/ex06-structs-interfaces/main.go)

**Caso de uso:** as formas de pagamento de uma loja. Cada uma tem sua regra de taxa (Pix sem taxa; cartão com 2,99% + 1,5% por parcela extra; boleto com R$ 3,50 fixos), e o mesmo código `cobrar` atende todas.

```bash
./rodar.sh ex06-structs-interfaces
```

```
=== 1. STRUCTS E COMPOSIÇÃO ===
Ana Souza <ana@exemplo.com> de Recife/PE
campo promovido cliente.UF = PE | completo: PE
{Nome:Ana Souza Email:ana@exemplo.com Endereco:{Cidade:Recife UF:PE}}
struct anônima: {3 4} | comparável: true

=== 2. MÉTODOS: VALOR x PONTEIRO ===
contador: 2 (a chamada por valor não contou)
total do carrinho: R$ 4.079,70
alterado pelo ponteiro: Olinda

=== 3. INTERFACES: O MESMO CÓDIGO PARA TODOS OS MEIOS ===
  Pix                    valor  R$ 4.079,70  taxa    R$ 0,00  loja recebe  R$ 4.079,70
  Cartão Visa em 1x      valor  R$ 4.079,70  taxa  R$ 121,98  loja recebe  R$ 3.957,72
  Cartão Master em 6x    valor  R$ 4.079,70  taxa  R$ 427,96  loja recebe  R$ 3.651,74
  Boleto                 valor  R$ 4.079,70  taxa    R$ 3,50  loja recebe  R$ 4.076,20

=== 4. TYPE SWITCH E TYPE ASSERTION ===
  Pix                    -> chave ana@exemplo.com
  Cartão Visa em 1x      -> à vista
  Cartão Master em 6x    -> parcelado
  Boleto                 -> vence em 3 dias
  é um Cartao com 2 parcelas
  não é Pix (sem panic, graças ao "comma ok")

=== 5. fmt.Stringer ===
  5 centavos -> R$ 0,05
  1999 centavos -> R$ 19,99
  123456789 centavos -> R$ 1.234.567,89
  -4250 centavos -> -R$ 42,50
```

Repare que o `Printf("%v", valor)` imprime `R$ 4.079,70` sem ninguém chamar `.String()`: o `fmt` percebe que `Centavos` implementa `fmt.Stringer`.

---

## Exercícios

1. Crie uma struct `Retangulo{Largura, Altura float64}` com os métodos `Area()` e `Perimetro()`. Receptor por valor ou ponteiro? Por quê?
2. Acrescente `Escalar(fator float64)`, que multiplica as medidas. E agora, valor ou ponteiro?
3. Crie a interface `Forma` com `Area() float64` e faça `Retangulo` e `Circulo{Raio float64}` a implementarem. Escreva `areaTotal(formas []Forma) float64`.
4. Por que este código não compila? Corrija de dois jeitos.
   ```go
   type Animal interface{ Som() string }
   type Cachorro struct{}
   func (c *Cachorro) Som() string { return "au" }

   var a Animal = Cachorro{}
   ```
5. No `ex06`, crie o meio de pagamento `Cripto{Moeda string}` com taxa de 1% e mínimo de R$ 5,00. O que precisou mudar na função `cobrar`?
6. Escreva uma função `contarLinhas(r io.Reader) (int, error)` e use-a com `strings.NewReader("a\nb\nc")` e com um arquivo aberto com `os.Open`.

<details>
<summary>Ver respostas</summary>

1. Por **valor**: os métodos só leem e a struct é pequena (dois `float64`).
   ```go
   func (r Retangulo) Area() float64      { return r.Largura * r.Altura }
   func (r Retangulo) Perimetro() float64 { return 2 * (r.Largura + r.Altura) }
   ```
2. **Ponteiro**, porque altera o retângulo: `func (r *Retangulo) Escalar(f float64) { r.Largura *= f; r.Altura *= f }`. Pela regra prática, aí vale passar os outros métodos para ponteiro também.
3. ```go
   type Forma interface{ Area() float64 }

   type Circulo struct{ Raio float64 }

   func (c Circulo) Area() float64 { return math.Pi * c.Raio * c.Raio }

   func areaTotal(formas []Forma) float64 {
   	total := 0.0
   	for _, f := range formas {
   		total += f.Area()
   	}
   	return total
   }
   ```
4. `Som` tem receptor ponteiro, então só `*Cachorro` implementa `Animal`. Correção A: `var a Animal = &Cachorro{}`. Correção B: mudar o receptor para valor, `func (c Cachorro) Som() string`.
5. ```go
   type Cripto struct{ Moeda string }

   func (c Cripto) Nome() string { return "Cripto " + c.Moeda }
   func (Cripto) Taxa(v Centavos) Centavos { return max(v/100, 500) }
   ```
   **Nada** mudou em `cobrar`: basta acrescentar `Cripto{"BTC"}` à lista. É o ganho do polimorfismo por interface.
6. ```go
   func contarLinhas(r io.Reader) (int, error) {
   	s := bufio.NewScanner(r)
   	n := 0
   	for s.Scan() {
   		n++
   	}
   	return n, s.Err()
   }

   n, _ := contarLinhas(strings.NewReader("a\nb\nc")) // 3
   f, err := os.Open("dados.txt")
   if err == nil {
   	defer f.Close()
   	n, _ = contarLinhas(f)
   }
   ```

</details>

---

⬅️ Anterior: [5. Arrays, slices e maps](05-arrays-slices-maps.md) · ➡️ Próximo: [7. Tratamento de erros](07-erros.md)
