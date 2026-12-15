# 1. O que é Go, onde e por que é usado

## O que é

**Go** (muitas vezes chamada de **Golang**, por causa do antigo site golang.org) é uma linguagem de programação criada no **Google** em 2007 por **Robert Griesemer**, **Rob Pike** e **Ken Thompson** (o mesmo do Unix e da linguagem B), e lançada como código aberto em **novembro de 2009**.

Ela nasceu de uma frustração bem prática: os sistemas do Google, em C++ e Java, demoravam **muito** para compilar, eram difíceis de ler e não aproveitavam bem os processadores com muitos núcleos. A proposta do Go:

- **simples** de ler e de aprender (tem só 25 palavras reservadas);
- **compila rápido** para um **binário nativo**, sem precisar de máquina virtual nem de interpretador instalado;
- **concorrência** fácil, com *goroutines* e *canais*;
- **ferramentas oficiais** para formatar, testar, documentar e gerenciar dependências, iguais para todo mundo.

```go
package main

import "fmt"

func main() {
	fmt.Println("Olá, Go!")
}
```

**Resposta direta:** Go é a linguagem dos **serviços de backend, ferramentas de linha de comando e infraestrutura de nuvem**. Docker, Kubernetes e Terraform são escritos em Go. Quando uma empresa precisa de uma API rápida, que use pouca memória e seja fácil de colocar num container, Go é uma das primeiras opções.

O mascote é o **Gopher** (um esquilo-da-terra), desenhado por Renée French. Quem programa em Go costuma ser chamado de *gopher*.

---

## Um pouco de história

| Ano | Marco |
|---|---|
| 2007 | Griesemer, Pike e Thompson começam o projeto no Google |
| 2009 | Lançamento como código aberto |
| **2012** | **Go 1.0** e a **promessa de compatibilidade**: código escrito para o Go 1.0 continua compilando nas versões novas |
| 2015 | Go 1.5: o compilador passa a ser escrito em Go, e o *garbage collector* fica com pausas bem curtas |
| 2018 | Go 1.11: **módulos** (`go.mod`), o jeito atual de gerenciar dependências |
| **2022** | **Go 1.18: generics** (tipos parametrizados), a mudança mais pedida da história da linguagem |
| 2023 | Go 1.21: pacotes `slices`, `maps` e `log/slog`; funções `min`, `max` e `clear` |
| 2024 | Go 1.22: cada volta do `for` ganha sua própria variável; `for i := range 10`; roteador HTTP com métodos e `{variáveis}`. Go 1.23: iteradores (`range` sobre funções) |
| 2025 | Go 1.24: `testing.B.Loop`, `omitzero` no JSON, `t.Context()`. Go 1.25: `sync.WaitGroup.Go`, `testing/synctest` |
| 2026 | Go 1.26: `errors.AsType`, `new(expressão)`. **Go 1.27**, a versão usada neste material |

Sai uma versão nova a cada **6 meses** (fevereiro e agosto), e as duas mais recentes recebem correções de segurança.

> 📌 Este material ensina o Go **atual**. Quando um recurso é recente, o texto diz a versão (ex.: "Go 1.22+"), porque você vai encontrar código antigo escrito do jeito anterior.

---

## Por que tanta gente usa Go?

1. **Binário único.** `go build` gera um executável que já contém tudo. Copiar um arquivo para o servidor (ou para uma imagem Docker de 10 MB) é o deploy inteiro. Nada de "instale o runtime X na versão Y".
2. **Compila em segundos**, mesmo projetos grandes. O ciclo "mudar → testar" é quase tão rápido quanto numa linguagem interpretada.
3. **Desempenho** perto de C/C++/Rust para a maioria dos serviços de rede, usando **pouca memória** (uma goroutine começa com poucos KB; uma thread do sistema, com MB).
4. **Concorrência no DNA.** Atender 10 mil conexões ao mesmo tempo é o caso normal, não o difícil.
5. **Código de todo mundo parece igual.** O `gofmt` formata tudo do mesmo jeito, e a linguagem tem poucas formas de fazer cada coisa. Ler o código de outra equipe (ou de uma biblioteca) é fácil.
6. **Biblioteca padrão completa.** Servidor HTTP de produção, JSON, criptografia, testes, compressão, templates: tudo vem junto, sem instalar nada.
7. **Ferramentas oficiais**: `go fmt`, `go vet`, `go test` (com cobertura, benchmark e *fuzzing*), `go doc`, detector de condição de corrida (`-race`), *profiler*.
8. **Cross-compilation** trivial: do seu Mac você gera o binário para Linux ARM ou Windows com uma variável de ambiente.

---

## Onde o Go é usado

### Projetos famosos escritos em Go

| Projeto | O que é |
|---|---|
| **Docker** | Containers |
| **Kubernetes** | Orquestração de containers (o "sistema operacional" da nuvem) |
| **Terraform** | Infraestrutura como código |
| **Prometheus** e partes do **Grafana** | Monitoramento e métricas |
| **etcd** | Banco chave-valor distribuído (o "cérebro" do Kubernetes) |
| **CockroachDB** | Banco de dados SQL distribuído |
| **Caddy**, **Traefik** | Servidores web e proxies reversos |
| **Hugo** | Gerador de sites estáticos |
| **GitHub CLI** (`gh`) | O `gh pr create` que você usa no terminal |
| **Ollama** | Rodar modelos de IA localmente |

### Tipos de sistema

| Área | Exemplos |
|---|---|
| **Backend e APIs** | Microsserviços REST e gRPC, gateways de pagamento, sistemas de pedidos |
| **Infraestrutura / DevOps / SRE** | Ferramentas de deploy, operadores do Kubernetes, agentes de monitoramento, CLIs internas |
| **Rede** | Proxies, balanceadores, VPNs, servidores DNS |
| **Dados** | Pipelines de ingestão, filas, processamento de logs em grande volume |
| **Fintech** | Processamento de transações, antifraude, conciliação, onde latência e consumo de recursos importam |

Empresas como Google, Uber, Cloudflare, Twitch, Dropbox e Monzo usam Go em sistemas críticos. No Brasil, o **Mercado Livre** é um dos casos mais conhecidos (tem até estudo de caso no site oficial, go.dev), e a **Globo.com** criou em Go o **tsuru**, uma plataforma de deploy de código aberto. Vagas de backend em fintechs, bancos digitais, varejo online e empresas de infraestrutura pedem Go com frequência, muitas vezes junto com Kubernetes e AWS/GCP.

Os dois mini projetos deste material são exatamente esses dois mundos: uma **ferramenta de linha de comando** que analisa logs ([Projeto 1](../../projetos/prontos/go-analisador-logs/README.md)) e uma **API REST** ([Projeto 2](../../projetos/prontos/go-api-biblioteca/README.md)).

---

## Onde o Go NÃO é a melhor escolha

| Caso | Por quê | Melhor opção |
|---|---|---|
| Interface web no navegador | Go não roda (bem) no navegador | JavaScript/TypeScript, React, Angular |
| Apps de celular | Existe o `gomobile`, mas é pouco usado | Kotlin, Swift, Flutter |
| Ciência de dados e IA (treinar modelos) | O ecossistema (pandas, PyTorch) está em Python | Python |
| Sistemas com tempo real "duro" ou sem *garbage collector* | O GC tem pausas (curtas, mas existem) | C, C++, Rust |
| Scripts rápidos de 20 linhas | Funciona, mas Python ou Bash são mais diretos | Python, Bash |

---

## Go x linguagens que você já conhece

| Conceito | JavaScript / Python | Java | Go |
|---|---|---|---|
| Executa como | Interpretado / JIT | Bytecode na JVM | **Binário nativo** |
| Tipos | Dinâmicos | Estáticos | **Estáticos**, com inferência (`x := 10`) |
| Declarar variável | `let x = 10` / `x = 10` | `int x = 10;` | `x := 10` ou `var x int = 10` |
| Função | `function soma(a, b)` | `int soma(int a, int b)` | `func soma(a, b int) int` |
| Vários retornos | Array/tupla | Objeto | **Nativo**: `return valor, err` |
| Classes | `class` | `class` | **Não tem**: `struct` + métodos |
| Herança | `extends` | `extends` | **Não tem**: composição (*embedding*) |
| Interfaces | (duck typing) | `implements` explícito | **Implícitas**: tem os métodos, implementa |
| Erros | `try/catch` | `try/catch` + exceções | **Valores**: `if err != nil { ... }` |
| `null` | `null` / `None` | `null` | `nil` (só em ponteiros, slices, maps, canais, funções e interfaces) |
| Concorrência | `async/await`, event loop | Threads, virtual threads | **Goroutines** e **canais** |
| Laços | `for`, `while`, `forEach` | `for`, `while` | **Só `for`** (que faz tudo) |
| Visibilidade | `export` / `_privado` | `public`/`private` | **Maiúscula = público**, minúscula = privado do pacote |
| Dependências | npm / pip | Maven / Gradle | `go mod` (embutido) |
| Formatação | Prettier / Black (opcional) | Varia | **`gofmt`** (todo mundo usa) |

---

## Mitos e verdades

| Afirmação | |
|---|---|
| "Go é só do Google" | ❌ É código aberto, com contribuidores do mundo todo. O Google mantém a equipe principal |
| "Go não tem generics" | ❌ Tem desde o Go 1.18 (2022). Material antigo ainda diz isso |
| "Go é verboso por causa do `if err != nil`" | ⚠️ Sim, você vai escrever isso muitas vezes. Em troca, todo erro fica **visível** no código, e não escondido num `throw` três camadas abaixo |
| "Go é difícil" | ❌ É uma das linguagens mais rápidas de aprender. O que exige estudo é **concorrência** bem-feita |
| "Precisa de framework para fazer uma API" | ❌ O `net/http` da biblioteca padrão é usado em produção. Frameworks (Gin, Echo, Chi) são opcionais. O Projeto 2 não usa nenhum |
| "Go é lento porque tem garbage collector" | ❌ Para serviços de rede, o desempenho fica perto de C++/Rust, com pausas do GC abaixo de 1 ms na maioria dos casos |
| "Golang é o nome oficial" | ⚠️ O nome é **Go**. "Golang" pegou porque é mais fácil de buscar no Google |

---

## Revisão rápida

1. Quem criou o Go, quando e para resolver quais problemas?
2. O que significa dizer que o Go gera um "binário único"? Por que isso facilita o deploy?
3. O que é a "promessa de compatibilidade do Go 1"?
4. Cite três projetos famosos escritos em Go.
5. Em que tipo de sistema o Go **não** é a melhor escolha? Dê dois exemplos.
6. Como o Go trata erros, comparado com `try/catch`?

<details>
<summary>Ver respostas</summary>

1. Robert Griesemer, Rob Pike e Ken Thompson, no Google, a partir de 2007 (lançado em 2009). Problemas: compilação lenta, código difícil de ler e manter em bases grandes, e dificuldade de aproveitar processadores com muitos núcleos.
2. O `go build` gera um executável que já contém o seu código, as dependências e o runtime do Go. Para rodar no servidor, basta copiar esse arquivo: não é preciso instalar interpretador, máquina virtual nem bibliotecas.
3. É o compromisso de que programas escritos para o Go 1.0 (2012) continuam compilando e funcionando nas versões 1.x seguintes. Por isso atualizar a versão do Go costuma ser tranquilo.
4. Docker, Kubernetes, Terraform, Prometheus, etcd, CockroachDB, Hugo, Caddy, GitHub CLI, Ollama.
5. Interfaces de navegador (JavaScript/TypeScript), apps de celular (Kotlin/Swift), ciência de dados e treinamento de IA (Python), sistemas sem garbage collector ou de tempo real estrito (C/C++/Rust).
6. Erros são **valores** comuns, devolvidos como o último retorno da função (`valor, err := f()`). Quem chama confere com `if err != nil`. Não há exceções que "pulam" funções: o caminho do erro fica explícito no código.

</details>

---

➡️ Próximo: [2. Ambiente e primeiro programa](02-ambiente-e-primeiro-programa.md)
