# 7. Tratamento de erros

## Erros são valores

Go não tem exceções nem `try/catch`. Uma função que pode falhar **devolve** o erro como último retorno, e quem chama decide o que fazer:

```go
n, err := strconv.Atoi(entrada)
if err != nil {
	return fmt.Errorf("ler quantidade: %w", err)
}
// daqui para baixo, n é válido
```

`error` é só uma interface com um método:

```go
type error interface {
	Error() string
}
```

**Resposta direta:** confira o erro **logo depois** de cada chamada que pode falhar, acrescente **contexto** e devolva para cima (ou trate ali, se fizer sentido). O `if err != nil` repetido é o preço de ver, no próprio código, todos os caminhos que podem dar errado.

### Criando erros

```go
errors.New("saldo insuficiente")                         // mensagem fixa
fmt.Errorf("conta %s: saldo insuficiente", numero)        // com dados
fmt.Errorf("sacar %d: %w", valor, ErrSaldoInsuficiente)  // embrulhando outro erro (%w)
```

**Convenções de mensagem:** comece com **minúscula**, **sem ponto final** e sem "erro:" no começo. As mensagens são encadeadas e ficam assim: `conta 002: sacar 25000 de 10000: saldo insuficiente`.

### ❌ Nunca ignore um erro em silêncio

```go
dados, _ := os.ReadFile("config.json") // ❌ se falhar, segue com dados vazios e quebra lá na frente
```

Se você realmente quer ignorar (raro), deixe um comentário explicando por quê. O linter `errcheck` (incluído no `golangci-lint`) acusa erros ignorados.

---

## Embrulhar (`%w`) e a cadeia de erros

Cada camada acrescenta o **seu** contexto e embrulha o erro de baixo com `%w`:

```go
func (c *Conta) Sacar(valor int64) error {
	if valor > c.Saldo {
		return fmt.Errorf("sacar %d de %d: %w", valor, c.Saldo, ErrSaldoInsuficiente)
	}
	// ...
}

func processarSaque(c *Conta, valor int64) error {
	if err := c.Sacar(valor); err != nil {
		return fmt.Errorf("conta %s: %w", c.Numero, err)
	}
	return nil
}
```

```
conta 002: sacar 99999 de 10000: saldo insuficiente
└─ processarSaque  └─ Sacar           └─ ErrSaldoInsuficiente
```

A mensagem final conta a história inteira, como um *stack trace* legível. E o erro original continua **lá dentro**, acessível por `errors.Is` e `errors.As`.

| Verbo | Efeito |
|---|---|
| `%w` | Embrulha: quem recebe consegue achar o erro original com `errors.Is`/`errors.As` |
| `%v` | Só copia o **texto**: o erro original se perde |

> 💡 Use `%w` quando quem chama **pode querer** reagir ao erro de baixo. Use `%v` quando o erro de baixo é detalhe interno que você não quer expor (embrulhar com `%w` torna aquele erro parte da sua API).

---

## Três jeitos de "dizer qual erro foi"

### 1. Erro sentinela: um valor fixo

```go
var (
	ErrSaldoInsuficiente = errors.New("saldo insuficiente")
	ErrContaBloqueada    = errors.New("conta bloqueada")
)

if errors.Is(err, ErrSaldoInsuficiente) {
	// oferecer o cheque especial
}
```

A biblioteca padrão está cheia deles: `io.EOF` (fim do arquivo), `fs.ErrNotExist` (arquivo não existe), `sql.ErrNoRows`, `http.ErrServerClosed`, `context.Canceled`, `context.DeadlineExceeded`. Convenção de nome: `ErrAlgumaCoisa`.

### 2. Tipo de erro próprio: quando o erro carrega dados

```go
type ErroValidacao struct {
	Campo  string
	Motivo string
}

func (e *ErroValidacao) Error() string {
	return fmt.Sprintf("campo %q inválido: %s", e.Campo, e.Motivo)
}

// quem chama extrai os dados com errors.As:
var ev *ErroValidacao
if errors.As(err, &ev) {
	fmt.Println("corrija o campo", ev.Campo)
}

// ou, no Go 1.26+, com errors.AsType (sem declarar a variável antes):
if ev, ok := errors.AsType[*ErroValidacao](err); ok {
	fmt.Println("corrija o campo", ev.Campo)
}
```

### 3. Erro "opaco": só a mensagem

`errors.New` ou `fmt.Errorf` sem nada especial. Quem chama só sabe que **deu erro** e repassa. É o caso mais comum, e o certo quando ninguém precisa reagir de forma diferente.

| Quando | Use |
|---|---|
| Quem chama só precisa saber que falhou | Erro opaco (`fmt.Errorf`) |
| Quem chama precisa reagir a **um caso específico** | Sentinela + `errors.Is` |
| Quem chama precisa de **dados** do erro (campo, código, status) | Tipo próprio + `errors.As` / `errors.AsType` |

### `errors.Is` e `errors.As` olham a cadeia inteira

```go
err := processarSaque(conta, 99_999) // "conta 002: sacar 99999 de 10000: saldo insuficiente"

err == ErrSaldoInsuficiente          // false: compara só o erro de fora
errors.Is(err, ErrSaldoInsuficiente) // true: desembrulha até achar
errors.Unwrap(err)                   // "sacar 99999 de 10000: saldo insuficiente" (uma camada a menos)
```

> ⚠️ Compare erros com `errors.Is`, **nunca** com `==` (a não ser que tenha certeza de que ninguém embrulhou) e **nunca** pelo texto (`err.Error() == "..."` quebra na primeira mudança de mensagem).

---

## Vários erros de uma vez: `errors.Join`

Validar um formulário inteiro e devolver **todos** os problemas:

```go
func validar(c Cadastro) error {
	var erros []error
	if c.Nome == "" {
		erros = append(erros, &ErroValidacao{"nome", "obrigatório"})
	}
	if len(c.Email) < 5 {
		erros = append(erros, &ErroValidacao{"email", "muito curto"})
	}
	return errors.Join(erros...) // nil se a lista estiver vazia
}
```

O erro juntado imprime **um por linha**, e `errors.Is`/`errors.As` procuram em todos. O `fmt.Errorf` também aceita **vários** `%w` desde o Go 1.20: `fmt.Errorf("%w; %w", err1, err2)`.

No Projeto 1, o processador usa `errors.Join` para continuar lendo os outros arquivos quando um falha, e informar todos os que falharam no final.

---

## `panic` e `recover`

`panic` é para o que **não deveria acontecer nunca**: um bug, um estado impossível. Ele interrompe a função, roda os `defer` e vai subindo a pilha; se ninguém recuperar, o programa termina mostrando a pilha de chamadas.

O próprio Go gera `panic` em erros de programação: índice fora do slice, ponteiro `nil`, escrever em map `nil`, conversão de interface sem "comma ok".

```go
var notas []int
fmt.Println(notas[3]) // panic: runtime error: index out of range [3] with length 0
```

### Quando usar `panic` no seu código

| ✅ Aceitável | ❌ Não use |
|---|---|
| Configuração inválida na **inicialização** (o programa nem deveria subir) | Para erros esperados: arquivo não encontrado, entrada inválida, timeout |
| Funções `Must...` com entrada fixa no código: `regexp.MustCompile(`[0-9]+`)`, `template.Must(...)` | Como "exceção" para pular camadas |
| Um estado que indica bug ("isto nunca deveria acontecer") | Em bibliotecas, para erros que quem chama poderia tratar |

### `recover`: transformar um `panic` num erro

`recover()` só funciona dentro de uma função chamada por `defer`. Ele "segura" o panic e devolve o valor dele:

```go
func executarComSeguranca(nome string, f func()) (err error) {
	defer func() {
		if r := recover(); r != nil {
			err = fmt.Errorf("%s entrou em pânico: %v", nome, r) // muda o retorno nomeado
		}
	}()
	f()
	return nil
}
```

O uso clássico é na **borda** de um sistema: um servidor HTTP não deve cair inteiro porque um handler teve um bug. O middleware `recuperar` do Projeto 2 faz exatamente isso, devolvendo 500 e registrando a pilha no log. (O próprio `net/http` também recupera panics por conexão, mas sem responder em JSON.)

> ⚠️ Um `panic` numa **goroutine** que não tenha seu próprio `recover` derruba o **programa inteiro**, não importa quantos `recover` existam em outras goroutines.

---

## Onde registrar (logar) o erro?

**Em um lugar só: lá em cima**, onde o erro é finalmente tratado (o `main`, o handler HTTP). As camadas de baixo só **acrescentam contexto e devolvem**:

```go
// ❌ loga em toda camada: a mesma falha aparece 3 vezes no log
if err != nil {
	log.Println("erro ao sacar:", err)
	return err
}

// ✅ acrescenta contexto e devolve; quem está em cima decide logar
if err != nil {
	return fmt.Errorf("sacar: %w", err)
}
```

---

## Programa de exemplo

Arquivo: [exemplos/ex07-erros/main.go](exemplos/ex07-erros/main.go)

**Caso de uso:** saques numa conta, com os três jeitos de identificar o erro, a cadeia de erros, `errors.Join` num cadastro e `panic`/`recover`.

```bash
./rodar.sh ex07-erros
```

```
=== 1. ERROS COMO VALORES ===
✅ conta 001 sacou 20000, saldo agora 30000
❌ conta 002: sacar 25000 de 10000: saldo insuficiente
   -> oferecer o limite do cheque especial
❌ conta 003: conta bloqueada
   -> orientar a procurar a agência
❌ conta 001: campo "valor" inválido: deve ser maior que zero
   -> corrigir o campo valor

=== 2. A CADEIA DE ERROS ===
mensagem completa: conta 002: sacar 99999 de 10000: saldo insuficiente
Unwrap 1x        : sacar 99999 de 10000: saldo insuficiente
Unwrap 2x        : saldo insuficiente
== compara só o topo: false | errors.Is olha a cadeia: true
AsType achou o campo: valor

=== 3. errors.Join ===
campo "nome" inválido: obrigatório
campo "idade" inválido: menor de idade
campo "email" inválido: muito curto
tem erro de validação? true
cadastro ok: <nil>

=== 4. PANIC E RECOVER ===
recuperado: relatório entrou em pânico: runtime error: index out of range [3] with length 0
sem pânico: <nil>
```

A função `explicar` mostra como quem está "em cima" reage a cada tipo de erro:

```go
func explicar(err error) string {
	if errors.Is(err, ErrSaldoInsuficiente) {
		return "oferecer o limite do cheque especial"
	}
	if errors.Is(err, ErrContaBloqueada) {
		return "orientar a procurar a agência"
	}
	var ev *ErroValidacao
	if errors.As(err, &ev) {
		return "corrigir o campo " + ev.Campo
	}
	return "erro inesperado: registrar no log"
}
```

No Projeto 2, a mesma ideia vira a tradução **erro do domínio → status HTTP**, num lugar só (`responderErro`): `ErroValidacao` → 422, `ErrNaoEncontrado` → 404, `ErroRegra` → 409, o resto → 500.

---

## Exercícios

1. Qual a diferença entre `fmt.Errorf("ler: %w", err)` e `fmt.Errorf("ler: %v", err)`?
2. Crie o erro sentinela `ErrEstoqueInsuficiente` e uma função `reservar(produto string, qtd int) error` que o devolva embrulhado com o nome do produto. Mostre como quem chama testa esse caso.
3. Crie o tipo `ErroHTTP{Status int; Mensagem string}` que implemente `error`, e uma função que o extraia de um erro embrulhado com `errors.As`.
4. Por que `if err.Error() == "saldo insuficiente"` é uma má ideia?
5. O que há de errado aqui?
   ```go
   arquivo, err := os.Open("dados.txt")
   defer arquivo.Close()
   if err != nil {
   	return err
   }
   ```
6. Escreva `validarSenha(s string) error` que junte com `errors.Join` todos os problemas: menos de 8 caracteres, sem número, sem letra maiúscula.
7. Quando é aceitável usar `panic`? Dê dois exemplos.

<details>
<summary>Ver respostas</summary>

1. Com `%w`, o `err` original fica **embrulhado**: `errors.Is(novo, err)` e `errors.As` conseguem achá-lo. Com `%v`, só o texto é copiado e o erro original se perde.
2. ```go
   var ErrEstoqueInsuficiente = errors.New("estoque insuficiente")

   func reservar(produto string, qtd int) error {
   	if qtd > estoque[produto] {
   		return fmt.Errorf("reservar %d de %q: %w", qtd, produto, ErrEstoqueInsuficiente)
   	}
   	estoque[produto] -= qtd
   	return nil
   }

   if err := reservar("caneta", 500); errors.Is(err, ErrEstoqueInsuficiente) {
   	fmt.Println("avise o cliente:", err)
   }
   ```
3. ```go
   type ErroHTTP struct {
   	Status   int
   	Mensagem string
   }

   func (e *ErroHTTP) Error() string { return fmt.Sprintf("%d: %s", e.Status, e.Mensagem) }

   func statusDo(err error) int {
   	var eh *ErroHTTP
   	if errors.As(err, &eh) {
   		return eh.Status
   	}
   	return 500
   }
   ```
4. Porque quebra se alguém mudar a mensagem, acrescentar contexto (`"conta 002: saldo insuficiente"`) ou traduzir o texto. Compare com `errors.Is` contra um sentinela.
5. O `defer arquivo.Close()` vem **antes** de conferir o erro. Se `Open` falhar, `arquivo` é `nil` e o `Close` vai ser chamado num ponteiro nulo. O certo é conferir o erro primeiro e só depois agendar o `Close`.
6. ```go
   func validarSenha(s string) error {
   	var erros []error
   	if utf8.RuneCountInString(s) < 8 {
   		erros = append(erros, errors.New("menos de 8 caracteres"))
   	}
   	if !strings.ContainsAny(s, "0123456789") {
   		erros = append(erros, errors.New("sem número"))
   	}
   	if !strings.ContainsFunc(s, unicode.IsUpper) {
   		erros = append(erros, errors.New("sem letra maiúscula"))
   	}
   	return errors.Join(erros...)
   }
   ```
7. Para estados que indicam **bug** ou configuração impossível de corrigir em tempo de execução: compilar uma expressão regular fixa no código (`regexp.MustCompile`), um template fixo (`template.Must`), configuração obrigatória ausente na inicialização, um `default` de `switch` que "nunca" deveria acontecer.

</details>

---

⬅️ Anterior: [6. Structs, métodos e interfaces](06-structs-metodos-interfaces.md) · ➡️ Próximo: [8. Pacotes, módulos e testes](08-pacotes-modulos-testes.md)
