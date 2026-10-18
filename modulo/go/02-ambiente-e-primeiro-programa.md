# 2. Ambiente e primeiro programa

## Instalando o Go

macOS:

```bash
brew install go
```

Windows: baixe o instalador `.msi` em [go.dev/dl](https://go.dev/dl/) e avance até o fim.

Linux: o pacote da distribuição (`apt install golang`) costuma vir **desatualizado**. Prefira o arquivo oficial de [go.dev/dl](https://go.dev/dl/), seguindo as instruções da página (descompactar em `/usr/local/go` e pôr `/usr/local/go/bin` no `PATH`).

Confira:

```bash
go version
```

```
go version go1.27.2 darwin/arm64
```

> 💡 Os exemplos deste material precisam do **Go 1.26 ou mais novo** (usam `errors.AsType`, `sync.WaitGroup.Go` e `testing.B.Loop`). Se você tiver uma versão mais antiga num projeto com `go 1.26` no `go.mod`, o próprio comando `go` baixa a versão certa automaticamente (recurso *toolchain*, do Go 1.21).

### Editor

No **VS Code**, instale a extensão **Go** (da equipe do Go no Google, identificador `golang.go`). Na primeira vez que abrir um `.go`, ela oferece instalar as ferramentas, principalmente o **gopls** (o "servidor de linguagem", que dá autocompletar, ir para a definição, renomear) e o **dlv** (o depurador). Aceite.

Configurações úteis (`settings.json`):

```json
"[go]": {
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": { "source.organizeImports": "explicit" }
}
```

Assim, ao salvar, o arquivo é formatado e os `import` são acrescentados/removidos sozinhos. Outras opções boas: **GoLand** (da JetBrains, pago) e Vim/Neovim/Zed com o `gopls`.

---

## O primeiro programa

### 1. Crie um módulo

Todo projeto Go é um **módulo**: uma pasta com um arquivo `go.mod` na raiz.

```bash
mkdir ola && cd ola
```

```bash
go mod init exemplo.com/ola
```

O `go.mod` criado:

```
module exemplo.com/ola

go 1.27.2
```

| Linha | Significado |
|---|---|
| `module exemplo.com/ola` | O **caminho do módulo**: o "nome" usado nos `import`. Em projetos publicados, costuma ser o endereço do repositório (`github.com/maria/ola`) |
| `go 1.27.2` | A versão mínima do Go que o módulo precisa |

### 2. Escreva o `main.go`

```go
package main // 1) todo arquivo começa dizendo de qual pacote ele é

import "fmt" // 2) pacotes que este arquivo usa

// 3) main é o ponto de entrada do programa
func main() {
	fmt.Println("Olá, Go!")
}
```

### 3. Rode

```bash
go run .
```

```
Olá, Go!
```

O `go run` compila num diretório temporário e executa. Para gerar o executável:

```bash
go build -o ola .
```

```bash
./ola
```

---

## Anatomia de um programa Go

| Parte | Regra |
|---|---|
| `package main` | O pacote `main` é especial: é o que vira **executável**. Qualquer outro nome (`package desconto`) é uma **biblioteca**, para ser importada |
| `import` | Um pacote por linha, entre parênteses quando forem vários. Pacotes da biblioteca padrão têm nomes curtos (`fmt`, `os`, `net/http`); externos têm o caminho completo (`github.com/...`) |
| `func main()` | Sem parâmetros e sem retorno. O programa termina quando ela termina. Os argumentos da linha de comando ficam em `os.Args`; o código de saída se define com `os.Exit(n)` |
| Chaves | A `{` fica **na mesma linha** do `func`, `if`, `for`. Não é estilo: o compilador insere `;` no fim da linha, e uma `{` sozinha na linha seguinte dá erro |
| Ponto e vírgula | Não se escreve (o compilador põe sozinho) |
| Comentários | `//` até o fim da linha e `/* ... */` para blocos. O comentário logo acima de algo exportado vira a **documentação** dele (`go doc`) |

### Duas regras que pegam todo iniciante

```go
import "os" // ❌ "os" imported and not used

func main() {
	x := 10 // ❌ declared and not used: x
}
```

**Variável local ou import sem uso é ERRO de compilação**, não aviso. Parece chato no começo, mas mantém o código limpo. Para descartar um valor de propósito, use o identificador vazio `_`:

```go
_, err := strconv.Atoi("42") // ignoro o número, só quero saber se deu erro
```

---

## As ferramentas do comando `go`

| Comando | O que faz |
|---|---|
| `go run .` | Compila e executa o pacote da pasta atual |
| `go run ./ex01-ola` | Compila e executa o pacote de outra pasta |
| `go build -o nome .` | Gera o executável |
| `go fmt ./...` | Formata todos os arquivos (`./...` = esta pasta e todas as subpastas) |
| `go vet ./...` | Procura erros prováveis que compilam (ex.: `Printf("%d", "texto")`) |
| `go test ./...` | Roda os testes ([capítulo 8](08-pacotes-modulos-testes.md)) |
| `go mod init caminho` | Cria o `go.mod` |
| `go mod tidy` | Acrescenta as dependências que faltam e remove as que não são usadas |
| `go get pacote@versao` | Adiciona ou atualiza uma dependência |
| `go install pacote@latest` | Instala um programa Go em `~/go/bin` |
| `go doc fmt.Println` | Mostra a documentação no terminal |
| `go env` | Mostra as variáveis do ambiente Go (`GOPATH`, `GOOS`, `GOARCH`...) |
| `go version` | A versão instalada |

> 💡 **`gofmt` não é opcional na prática.** A formatação do Go é uma só: tabulação para indentar, espaços para alinhar, chaves no lugar certo. Ninguém discute estilo em revisão de código, e todo código Go do mundo tem a mesma cara. Configure o editor para formatar ao salvar.

---

## Compilando para outros sistemas

O Go compila para outro sistema operacional e processador só com duas variáveis de ambiente:

```bash
GOOS=linux GOARCH=amd64 go build -o ola-linux .
```

```bash
GOOS=windows GOARCH=amd64 go build -o ola.exe .
```

| `GOOS` | `GOARCH` comuns |
|---|---|
| `linux`, `darwin` (macOS), `windows`, `freebsd` | `amd64` (Intel/AMD 64 bits), `arm64` (Apple Silicon, AWS Graviton, Raspberry Pi 4+) |

Isso é muito usado para gerar, a partir do notebook, o binário que vai para um servidor Linux ou para uma imagem Docker.

---

## E o GOPATH?

Antes dos módulos (Go 1.11, 2018), todo código Go precisava ficar dentro de uma pasta única, o `GOPATH` (`~/go/src/...`). **Não é mais assim**: com `go.mod`, o projeto pode ficar em qualquer pasta. O `GOPATH` ainda existe, mas só como **cache** das dependências baixadas (`~/go/pkg/mod`) e local dos programas instalados (`~/go/bin`).

> ⚠️ Tutoriais antigos mandam configurar `GOPATH` e criar `~/go/src/github.com/...`. Ignore: use `go mod init` em qualquer pasta.

---

## Programa de exemplo

Arquivo: [exemplos/ex01-ola/main.go](exemplos/ex01-ola/main.go)

```go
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
```

De dentro da pasta `exemplos`:

```bash
./rodar.sh ex01-ola
```

```
================ ex01-ola ================
Olá, Go!
Olá, Gopher! Vamos aprender Go.
Versão do Go: go1.27.2
Sistema: darwin/arm64
2 + 3 = 5
```

Repare em três coisas:
- **o tipo vem depois do nome**: `a int`, e não `int a`. O retorno também: `func somar(...) int`;
- `fmt.Println` separa os argumentos com espaço e pula linha; `fmt.Printf` usa um **formato** (`%s` = texto) e não pula linha sozinho (por isso o `\n`);
- a função `somar` foi usada **antes** de ser declarada. Em Go, a ordem das funções no arquivo não importa.

---

## Exercícios

1. Crie um módulo `exemplo.com/calc` com um `main.go` que imprima a soma, a subtração e a multiplicação de 12 e 5.
2. O que acontece se você declarar `idade := 30` e não usar `idade`? E se importar `"strings"` e não usar?
3. Gere um executável para Linux a partir do seu computador. Qual comando?
4. Por que a `{` precisa ficar na mesma linha do `func`?
5. Qual a diferença entre `go run .` e `go build .`?
6. Rode `go doc strings.Fields` e explique o que a função faz.

<details>
<summary>Ver respostas</summary>

1. ```go
   package main

   import "fmt"

   func main() {
   	a, b := 12, 5
   	fmt.Println("soma:", a+b)
   	fmt.Println("subtração:", a-b)
   	fmt.Println("multiplicação:", a*b)
   }
   ```
2. Os dois são **erros de compilação**: `declared and not used: idade` e `"strings" imported and not used`. O programa nem compila.
3. `GOOS=linux GOARCH=amd64 go build -o calc-linux .` (ou `GOARCH=arm64` para servidores ARM).
4. Porque o compilador insere um `;` automaticamente no fim de uma linha que termina num identificador ou `)`. Com `func main()` sozinho na linha, ele vira `func main();`, e a `{` da linha seguinte fica sem sentido.
5. `go run` compila num diretório temporário, executa e descarta o binário. `go build` gera o executável na pasta (ou onde você mandar com `-o`) e não executa.
6. `Fields` divide a string em palavras, usando qualquer sequência de espaços em branco (espaço, tab, quebra de linha) como separador. Ex.: `strings.Fields("  a  b\tc ")` → `["a" "b" "c"]`.

</details>

---

⬅️ Anterior: [1. O que é Go](01-o-que-e-go.md) · ➡️ Próximo: [3. Tipos, variáveis e constantes](03-tipos-variaveis-constantes.md)
