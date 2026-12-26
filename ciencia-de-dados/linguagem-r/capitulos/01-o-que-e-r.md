# Capítulo 1: o que é R e como começar

R é uma linguagem feita **por estatísticos, para análise de dados**. Ela nasceu em 1993 como uma versão livre da linguagem S e hoje é mantida pelo R Core Team, com mais de 20 mil pacotes publicados no CRAN.

> As saídas deste capítulo são **reais**: cada bloco foi executado no R 4.6.2 e a saída está logo abaixo dele.

## Para que o R é bom

| Use R quando… | Prefira outra linguagem quando… |
|---------------|---------------------------------|
| o trabalho é **estatística**: testes, modelos, séries temporais | você precisa de um **site** ou de uma **API** em produção |
| você quer **gráficos** de qualidade de publicação (`ggplot2`) | o projeto é um aplicativo ou um sistema grande |
| o resultado é um **relatório** reproduzível (R Markdown, Quarto) | a equipe toda já trabalha só em Python |
| a área usa R: bioestatística, epidemiologia, economia, ciências sociais | |

R e Python resolvem quase os mesmos problemas de dados. Saber os dois é comum, e os conceitos (vetores, tabelas, filtros, agrupamentos) passam de um para o outro.

## Instalação

1. **R** (a linguagem): baixe em <https://cran.r-project.org/>.
   - macOS: o instalador `.pkg` do CRAN, ou `brew install r` pelo Homebrew.
   - Windows: "Download R for Windows" → *base*. Para compilar pacotes, instale também o **Rtools**.
   - Linux: pelo gerenciador de pacotes (`sudo apt install r-base` no Ubuntu).
2. **IDE** (o editor):
   - [RStudio](https://posit.co/download/rstudio-desktop/): a mais usada, feita para R.
   - [Positron](https://positron.posit.co/): a IDE nova da Posit, baseada no VS Code, para R e Python.
   - VS Code com a extensão *R* também funciona.

Confira a versão instalada:

```r
# qual R está rodando
R.version.string
```

**Saída:**
```
[1] "R version 4.6.2 (2026-10-29)"
```

## As quatro áreas do RStudio

| Área | Para que serve |
|------|----------------|
| **Script** (alto, à esquerda) | Onde você escreve o código e salva em `.R` |
| **Console** (baixo, à esquerda) | Onde o código roda; dá para digitar direto |
| **Environment** (alto, à direita) | As variáveis que existem na sessão |
| **Files / Plots / Packages / Help** (baixo, à direita) | Arquivos, gráficos, pacotes e ajuda |

> ⌨️ `Ctrl + Enter` (no Mac, `Cmd + Enter`) roda a linha em que o cursor está. `Ctrl + Shift + Enter` roda o script inteiro.

## R como calculadora

```r
# soma, subtração, multiplicação e divisão
2 + 3
10 - 4
6 * 7
7 / 2
```

**Saída:**
```
[1] 5
[1] 6
[1] 42
[1] 3.5
```

```r
# potência, divisão inteira e resto
2^10
7 %/% 2
7 %% 2
```

**Saída:**
```
[1] 1024
[1] 3
[1] 1
```

```r
# funções matemáticas prontas
sqrt(144)
abs(-5)
round(3.14159, 2)
log(100, base = 10)
exp(1)
```

**Saída:**
```
[1] 12
[1] 5
[1] 3.14
[1] 2
[1] 2.718282
```

> 💡 O `[1]` antes de cada resultado é a **posição** do primeiro valor da linha. No R tudo é vetor, até um número sozinho (um vetor de tamanho 1).

## Variáveis

```r
# atribuição: o jeito tradicional é a setinha <-
idade <- 25
nome <- "Maria"
idade
nome
```

**Saída:**
```
[1] 25
[1] "Maria"
```

```r
# = também funciona, mas o costume no R é <-
altura = 1.65
altura
```

**Saída:**
```
[1] 1.65
```

```r
# nomes diferenciam maiúsculas de minúsculas
Idade <- 30
idade
Idade
```

**Saída:**
```
[1] 25
[1] 30
```

```r
# o valor de uma variável pode ser usado em contas
peso <- 60
imc <- peso / altura^2
round(imc, 1)
```

**Saída:**
```
[1] 22
```

> ⌨️ Atalho para a setinha: `Alt + -` (no Mac, `Option + -`).

Regras para nomes: começam com letra (ou ponto), podem ter letras, números, `_` e `.`, e não podem ser palavras reservadas (`if`, `for`, `TRUE`…). O estilo mais usado hoje é o `snake_case`: `nota_final`, `media_turma`.

## Pedindo ajuda

```r
?mean                 # a página de ajuda da função mean
help("mean")          # o mesmo
??regression          # procura o termo em toda a ajuda instalada
example(mean)         # roda os exemplos da página de ajuda
args(round)           # mostra os argumentos de uma função
```

```r
# args() é útil para lembrar a ordem dos argumentos
args(round)
```

**Saída:**
```
function (x, digits = 0, ...) 
NULL
```

## Pacotes

Um **pacote** é um conjunto de funções que alguém publicou. O R já vem com os pacotes `base`, `stats`, `graphics`, `utils` e `datasets`; os outros você instala uma vez e carrega a cada sessão.

```r
install.packages("tidyverse")   # instala (uma vez só, precisa de internet)
library(tidyverse)              # carrega (toda vez que abrir o R)
dplyr::filter(iris, Species == "setosa")   # usa uma função sem carregar o pacote
```

```r
# quais pacotes já vêm carregados ao abrir o R
search()
```

**Saída:**
```
[1] ".GlobalEnv"        "package:stats"     "package:graphics" 
[4] "package:grDevices" "package:utils"     "package:datasets" 
[7] "package:methods"   "Autoloads"         "package:base"     
```

## Conjuntos de dados que já vêm com o R

O pacote `datasets` traz dezenas de tabelas prontas para praticar: `iris`, `mtcars`, `women`, `CO2`, `airquality`, `ToothGrowth`…

```r
# as primeiras linhas do mtcars (carros de 1974)
head(mtcars, 3)
```

**Saída:**
```
               mpg cyl disp  hp drat    wt  qsec vs am gear carb
Mazda RX4     21.0   6  160 110 3.90 2.620 16.46  0  1    4    4
Mazda RX4 Wag 21.0   6  160 110 3.90 2.875 17.02  0  1    4    4
Datsun 710    22.8   4  108  93 3.85 2.320 18.61  1  1    4    1
```

```r
# quantas linhas e colunas
dim(mtcars)
```

**Saída:**
```
[1] 32 11
```

```r
data()            # lista todos os conjuntos disponíveis
?mtcars           # explica cada coluna
```

## Diretório de trabalho e projetos

O R lê e grava arquivos a partir de uma pasta, o **diretório de trabalho**.

```r
getwd()                      # onde estou?
setwd("~/estudos/r")         # muda de pasta (evite em scripts)
list.files()                 # o que tem na pasta
```

> ✅ **Boa prática:** em vez de `setwd()`, crie um **Projeto do RStudio** (*File → New Project*). Ao abrir o projeto, o diretório de trabalho já é a pasta dele, e o código funciona em qualquer computador. Para montar caminhos, o pacote `here` ajuda: `here::here("dados", "vendas.csv")`.

## Resumo

- R é uma linguagem para análise de dados; RStudio ou Positron são as IDEs.
- `<-` atribui valores; `[1]` mostra a posição do primeiro valor.
- `?funcao` abre a ajuda; `args()` mostra os argumentos.
- `install.packages()` instala uma vez; `library()` carrega em cada sessão.
- Trabalhe com **projetos**, não com `setwd()`.

**Consulte sempre:** [glossário de R](../glossario.md), com o significado de cada termo

**Próximo:** [Capítulo 2: tipos, vetores, listas, data frames e fatores](02-tipos-e-estruturas.md)
