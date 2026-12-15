# Go: do básico ao intermediário

Material de estudo de Go (Golang) com teoria, exemplos que rodam, casos de uso reais, um capítulo só de **coisas úteis** (colas, antigo × moderno, pegadinhas, receitas), exercícios com gabarito e **dois mini projetos** no estilo do que se faz no mercado: uma **ferramenta de linha de comando** que analisa logs em paralelo e uma **API REST**.

Versão usada: **Go 1.27.2** (os exemplos exigem **Go 1.26 ou mais novo**). Tudo foi compilado, formatado com `gofmt`, conferido com `go vet` e executado; as saídas mostradas nos textos são as **saídas reais**. Os dois projetos têm 65 funções de teste no total (120 contando os subtestes), todas passando com o detector de corrida (`-race`). Nenhum código usa dependências externas: só a biblioteca padrão.

> Já estudou o material de [Java / orientação a objetos](../../java/fundamentos/README.md)? O capítulo 6 mostra como o Go faz o mesmo **sem classes nem herança**, e o capítulo 1 compara as linguagens.

> ⚠️ O Go mudou bastante de 2022 para cá (generics, `slices`/`maps`, `log/slog`, roteador HTTP com métodos, iteradores, `range` sobre inteiros, `WaitGroup.Go`, `errors.AsType`). Este material ensina o jeito **atual** e mostra o antigo só para você reconhecer em projetos existentes. O [capítulo 12](12-coisas-uteis.md#antigo-x-moderno) tem a tabela completa.

## Índice (ordem sugerida de estudo)

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é Go, história, por que é usado, onde (e onde não) usar, Go × outras linguagens | [01-o-que-e-go.md](01-o-que-e-go.md) |
| 2 | Instalação, editor, módulos, primeiro programa, o comando `go`, cross-compilation | [02-ambiente-e-primeiro-programa.md](02-ambiente-e-primeiro-programa.md) |
| 3 | Variáveis, zero value, tipos, conversão, dinheiro em centavos, `const` e `iota`, strings e runes, `fmt`, ponteiros | [03-tipos-variaveis-constantes.md](03-tipos-variaveis-constantes.md) |
| 4 | `if`, `for`, `switch`, funções, múltiplos retornos, variádicas, closures, `defer`. Caso: validar CPF | [04-controle-de-fluxo-e-funcoes.md](04-controle-de-fluxo-e-funcoes.md) |
| 5 | Arrays, **slices** (por dentro), maps, pacotes `slices`, `maps` e `cmp` | [05-arrays-slices-maps.md](05-arrays-slices-maps.md) |
| 6 | Structs, métodos (valor × ponteiro), composição, **interfaces** implícitas, `io.Reader`/`io.Writer`. Caso: meios de pagamento | [06-structs-metodos-interfaces.md](06-structs-metodos-interfaces.md) |
| 7 | **Erros**: `%w`, `errors.Is`/`As`/`AsType`, sentinelas, tipos de erro, `errors.Join`, `panic`/`recover` | [07-erros.md](07-erros.md) |
| 8 | Pacotes, `internal/`, layout de projeto, módulos e dependências, **testes** (tabela, benchmark, fuzzing, *Examples*, cobertura) | [08-pacotes-modulos-testes.md](08-pacotes-modulos-testes.md) |
| 9 | **Concorrência**: goroutines, canais, `select`, `Mutex`, detector de corrida, pool de workers, `context` | [09-concorrencia.md](09-concorrencia.md) |
| 10 | Generics, iteradores, arquivos, CSV, **JSON**, datas e fusos. Caso: cadastro de produtos | [10-generics-arquivos-json.md](10-generics-arquivos-json.md) |
| 11 | **Web e APIs** com `net/http`: roteador do Go 1.22+, JSON, middlewares, `slog`, desligamento gracioso, cliente HTTP, `httptest` | [11-web-e-apis.md](11-web-e-apis.md) |
| 12 | 🧰 **Coisas úteis**: colas, antigo × moderno, 22 pegadinhas, receitas, erros de compilação traduzidos, ferramentas e bibliotecas | [12-coisas-uteis.md](12-coisas-uteis.md) |
| 13 | Glossário, 20 perguntas de entrevista e próximos passos | [13-glossario-e-entrevista.md](13-glossario-e-entrevista.md) |
| 🛠️ | **Mini Projeto 1: Analisador de Logs (CLI)** | [projeto-1-analisador-logs/](../../projetos/prontos/go-analisador-logs/README.md) |
| 🛠️ | **Mini Projeto 2: API REST de Biblioteca** | [projeto-2-api-biblioteca/](../../projetos/prontos/go-api-biblioteca/README.md) |

Legenda: **Resposta direta** = o resumo do que importa · ✅ certo / ❌ errado / ⚠️ cuidado / 💡 dica / 📌 nota · gabaritos escondidos em "Ver respostas".

---

## Preparando o ambiente

### 1. Instalar o Go

macOS:

```bash
brew install go
```

Windows: instalador `.msi` em [go.dev/dl](https://go.dev/dl/). Linux: o arquivo oficial de [go.dev/dl](https://go.dev/dl/) (o pacote da distribuição costuma estar desatualizado).

Confira:

```bash
go version
```

### 2. Editor

No VS Code, instale a extensão **Go** (`golang.go`) e aceite instalar as ferramentas que ela oferece (principalmente o `gopls`). Ative a formatação ao salvar. Detalhes no [capítulo 2](02-ambiente-e-primeiro-programa.md#editor).

### 3. Rodar os exemplos

De dentro da pasta `exemplos`:

```bash
./rodar.sh ex01-ola
```

Para rodar todos em sequência:

```bash
./rodar.sh todos
```

Para rodar os testes do exemplo de pacotes (com cobertura):

```bash
./rodar.sh testes
```

Também dá para rodar direto com o `go`, de dentro de `exemplos`: `go run ./ex04-cpf`.

### 4. Rodar os mini projetos

```bash
./projeto-1-analisador-logs/executar.sh
```

```bash
./projeto-2-api-biblioteca/executar.sh demo
```

Cada projeto aceita `testes` (ex.: `./projeto-2-api-biblioteca/executar.sh testes`). O Projeto 2 sem argumento sobe a API em `http://localhost:8080`.

> 💡 No Claude Code, a API do Projeto 2 também está no `.claude/launch.json` (`go-api-biblioteca`, na porta 8085).

---

## Exemplos

| Pasta | Assunto | Capítulo |
|---|---|---|
| [ex01-ola](exemplos/ex01-ola/main.go) | Primeiro programa, `package main`, `fmt`, `runtime` | 2 |
| [ex02-tipos](exemplos/ex02-tipos/main.go) | Zero value, conversões, overflow, float × centavos, `iota` com `String()`, strings e runes, `strconv`, verbos do `fmt` | 3 |
| [ex03-fluxo-funcoes](exemplos/ex03-fluxo-funcoes/main.go) | `if` com inicialização, as formas do `for`, rótulos, `switch` e `fallthrough`, múltiplos retornos, variádicas, closures, `defer` | 4 |
| [ex04-cpf](exemplos/ex04-cpf/main.go) | **Caso de uso:** validar, formatar e mascarar CPF | 4 |
| [ex05-slices-maps](exemplos/ex05-slices-maps/main.go) | Arrays, `len`/`cap` crescendo, fatias que compartilham memória, `slices`, maps, "comma ok", **palavras mais frequentes** | 5 |
| [ex06-structs-interfaces](exemplos/ex06-structs-interfaces/main.go) | Structs, composição, valor × ponteiro, **meios de pagamento** com interface, type switch, `fmt.Stringer` em R$ | 6 |
| [ex07-erros](exemplos/ex07-erros/main.go) | Sentinelas, tipo de erro, `%w`, `Is`/`As`/`AsType`, `Unwrap`, `errors.Join`, `panic`/`recover` | 7 |
| [ex08-pacotes-testes](exemplos/ex08-pacotes-testes/) | Pacote `desconto` (cupons) + testes de tabela, benchmark, **fuzzing** e *Example* (100% de cobertura) | 8 |
| [ex09-concorrencia](exemplos/ex09-concorrencia/main.go) | `WaitGroup.Go`, canais, produtor/consumidor, `select` com timeout, `Mutex` × `atomic`, **pool de workers**, `context`. Com `-race -corrida`, o detector de corrida em ação | 9 |
| [ex10-generics](exemplos/ex10-generics/main.go) | `Mapear`/`Filtrar`/`Reduzir`, restrições com `~`, `Pilha[T]`, iteradores e Fibonacci infinito | 10 |
| [ex11-arquivos-json](exemplos/ex11-arquivos-json/main.go) | **Caso de uso:** CSV de produtos → validação → JSON e relatório; `bufio`, struct tags, `omitzero`, datas | 10 |
| [ex12-servidor-http](exemplos/ex12-servidor-http/main.go) | API de tarefas: roteador do Go 1.22+, JSON, middleware, cliente HTTP, `Shutdown` (com `-servir`, fica no ar para o `curl`) | 11 |

Dados de entrada: [exemplos/dados/produtos.csv](exemplos/dados/produtos.csv). Os arquivos gerados pelo `ex11` vão para `exemplos/saida/`.

---

## Os dois mini projetos

| | Projeto 1: Analisador de Logs | Projeto 2: API de Biblioteca |
|---|---|---|
| O que faz | Lê logs de acesso (Nginx e JSON lines, com ou sem gzip) de vários servidores e mostra status, latência (p50 a p99), endpoints, IPs e erros por hora, em texto ou JSON | API REST de livros, leitores e empréstimos, com prazo, renovação, multa por atraso e as regras que impedem cada operação |
| Técnicas principais | **Pool de workers**, acumuladores sem lock + merge, **interfaces** (um parser por formato), composição de `io.Reader`, `context` com Ctrl+C | `net/http` com o **roteador do Go 1.22+**, **middlewares**, `slog`, arquitetura em camadas, **injeção de dependência** (repositório e relógio), desligamento gracioso |
| Outros conceitos | `regexp`, `bufio.Scanner`, `filepath.WalkDir`, generics, `flag` com códigos de saída, gerador de dados reproduzível com `math/rand/v2` | Erros de domínio → status HTTP, validação de todos os campos de uma vez, leitura segura de JSON, generics (`Pagina[T]`), fusos com `time/tzdata` |
| Testes | 30 funções (54 com subtestes), cobertura de 84% a 99% nos pacotes testados, `-race` | 35 funções (66 com subtestes), `httptest`, relógio falso, **50 goroutines disputando o último exemplar**, `-race` |
| Por que é útil | Ferramentas de linha de comando para SRE/DevOps são um dos usos mais comuns de Go; percentis e taxa de erro são o dia a dia de quem cuida de produção | Backend HTTP é o que mais se escreve em Go no mercado; a estrutura serve de base para qualquer microsserviço |

Cada projeto tem um README com o que você pratica, a estrutura, a saída esperada, **as decisões importantes** (e os problemas encontrados ao testar) e **desafios** para continuar evoluindo. E os dois se conversam: os logs JSON da API do Projeto 2 podem ser analisados pelo Projeto 1.

---

## Estrutura da pasta

```
go/
├── README.md                          este índice
├── 01 ... 13-*.md                     teoria (o 12 é o de coisas úteis)
├── exemplos/                          módulo "exemplos" (um go.mod para todos)
│   ├── rodar.sh                       roda um exemplo, todos, ou os testes
│   ├── ex01-ola/ ... ex12-servidor-http/
│   └── dados/produtos.csv             entrada do ex11
├── projeto-1-analisador-logs/         módulo "analisador"
│   ├── executar.sh
│   ├── cmd/ (analisador, gerador)
│   ├── internal/ (registro, estatisticas, processador, relatorio)
│   └── dados/ (logs de dois servidores)
└── projeto-2-api-biblioteca/          módulo "biblioteca"
    ├── executar.sh, demo.sh, requisicoes.http
    ├── cmd/api/
    └── internal/ (biblioteca, memoria, api)
```

A pasta `exemplos/saida/` (arquivos gerados), os executáveis de `go build` e os arquivos de cobertura ficam fora do Git (veja o [.gitignore](.gitignore)).
