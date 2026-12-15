# Capítulo 3: controle de fluxo, funções e pacotes

Decidir (`if`), repetir (`for`, `while`) e empacotar código em funções. No R existe um detalhe que muda tudo: como as operações já são vetorizadas, **laços aparecem bem menos** do que em Java ou JavaScript.

> As saídas são **reais**, do R 4.6.2.

## Decisões

```r
# if / else if / else
nota <- 6.8
if (nota >= 7) {
  print("Aprovada")
} else if (nota >= 5) {
  print("Recuperação")
} else {
  print("Reprovada")
}
```

**Saída:**
```
[1] "Recuperação"
```

```r
# ⚠️ o if testa UM valor só: com um vetor, é erro
notas <- c(8, 4, 6.5)
if (notas >= 7) print("ok")
```

**Saída:**
```
Error in if (notas >= 7) print("ok") : the condition has length > 1
```

```r
# para vetores, use ifelse(): ele testa posição por posição
ifelse(notas >= 7, "Aprovada", "Não aprovada")
```

**Saída:**
```
[1] "Aprovada"     "Não aprovada" "Não aprovada"
```

```r
# várias faixas de uma vez: cut()
cut(notas, breaks = c(0, 5, 7, 10), labels = c("Reprovada", "Recuperação", "Aprovada"))
```

**Saída:**
```
[1] Aprovada    Reprovada   Recuperação
Levels: Reprovada Recuperação Aprovada
```

```r
# switch escolhe pelo valor
dia <- "sab"
switch(dia,
       sab = ,
       dom = "Fim de semana",
       "Dia útil")
```

**Saída:**
```
[1] "Fim de semana"
```

```r
# operadores lógicos: & (e), | (ou), ! (não)
idade <- 20
idade >= 18 & idade < 65
idade < 12 | idade > 60
!TRUE
```

**Saída:**
```
[1] TRUE
[1] FALSE
[1] FALSE
```

```r
# && e || comparam um valor só e param no primeiro resultado que decide
x <- NULL
!is.null(x) && x > 0
```

**Saída:**
```
[1] FALSE
```

## Repetições

```r
# for percorre os elementos de um vetor
for (fruta in c("maçã", "uva", "kiwi")) {
  print(toupper(fruta))
}
```

**Saída:**
```
[1] "MAÇÃ"
[1] "UVA"
[1] "KIWI"
```

```r
# seq_along() dá as posições com segurança (funciona até com vetor vazio)
precos <- c(4.5, 12, 7.25)
for (i in seq_along(precos)) {
  cat("Item", i, "custa R$", precos[i], "\n")
}
```

**Saída:**
```
Item 1 custa R$ 4.5 
Item 2 custa R$ 12 
Item 3 custa R$ 7.25 
```

```r
# while repete enquanto a condição for verdadeira
saldo <- 100
meses <- 0
while (saldo < 150) {
  saldo <- saldo * 1.08
  meses <- meses + 1
}
meses
round(saldo, 2)
```

**Saída:**
```
[1] 6
[1] 158.69
```

```r
# next pula para a próxima volta; break sai do laço
for (n in 1:10) {
  if (n %% 2 == 0) next
  if (n > 7) break
  print(n)
}
```

**Saída:**
```
[1] 1
[1] 3
[1] 5
[1] 7
```

```r
# repeat só para com break
tentativas <- 0
set.seed(42)
repeat {
  tentativas <- tentativas + 1
  dado <- sample(1:6, 1)
  if (dado == 6) break
}
tentativas
```

**Saída:**
```
[1] 13
```

```r
# guardar resultados: crie o vetor antes, do tamanho certo
quadrados <- numeric(5)
for (i in 1:5) quadrados[i] <- i^2
quadrados
```

**Saída:**
```
[1]  1  4  9 16 25
```

```r
# …mas o jeito "R" é sem laço nenhum
(1:5)^2
```

**Saída:**
```
[1]  1  4  9 16 25
```

## Funções

```r
# function(argumentos) { corpo }; a última expressão é o retorno
area_retangulo <- function(base, altura) {
  base * altura
}
area_retangulo(3, 4)
```

**Saída:**
```
[1] 12
```

```r
# argumentos com valor padrão e chamada por nome
saudacao <- function(nome, cumprimento = "Olá") {
  paste0(cumprimento, ", ", nome, "!")
}
saudacao("Maria")
saudacao("Maria", cumprimento = "Bom dia")
saudacao(cumprimento = "Oi", nome = "Ana")
```

**Saída:**
```
[1] "Olá, Maria!"
[1] "Bom dia, Maria!"
[1] "Oi, Ana!"
```

```r
# return() serve para sair mais cedo
classificar <- function(n) {
  if (n < 0) return("negativo")
  if (n == 0) return("zero")
  "positivo"
}
classificar(-3)
classificar(0)
```

**Saída:**
```
[1] "negativo"
[1] "zero"
```

```r
# para devolver várias coisas, devolva uma lista
estatisticas <- function(x) {
  list(media = mean(x), desvio = sd(x), n = length(x))
}
resultado <- estatisticas(c(2, 4, 4, 4, 5, 5, 7, 9))
resultado$media
resultado$desvio
```

**Saída:**
```
[1] 5
[1] 2.13809
```

```r
# ... repassa argumentos extras para outra função
media_arredondada <- function(x, ...) round(mean(x, ...), 1)
media_arredondada(c(1.234, NA, 5.678), na.rm = TRUE)
```

**Saída:**
```
[1] 3.5
```

```r
# funções que você escreve também são vetorizadas, se usarem operações vetorizadas
celsius_para_f <- function(c) c * 9 / 5 + 32
celsius_para_f(c(0, 25, 100))
```

**Saída:**
```
[1]  32  77 212
```

```r
# escopo: a variável criada dentro da função não existe fora dela
dobra <- function(x) {
  interno <- x * 2
  interno
}
dobra(5)
exists("interno")
```

**Saída:**
```
[1] 10
[1] FALSE
```

```r
# função anônima: a forma curta \(x) existe desde o R 4.1
sapply(1:4, \(x) x * 10)
```

**Saída:**
```
[1] 10 20 30 40
```

## A família apply: laços prontos

| Função | Recebe | Devolve |
|--------|--------|---------|
| `lapply(x, f)` | vetor ou lista | sempre uma **lista** |
| `sapply(x, f)` | vetor ou lista | simplifica (vetor ou matriz) quando dá |
| `vapply(x, f, tipo)` | vetor ou lista | vetor do tipo que você garantir |
| `apply(m, 1 ou 2, f)` | matriz / data frame | aplica por linha (1) ou coluna (2) |
| `tapply(x, grupo, f)` | vetor + grupos | um resultado por grupo |
| `Map(f, x, y)` | dois ou mais vetores | lista, posição com posição |

```r
# lapply sempre devolve lista
lapply(list(a = 1:3, b = 4:6), sum)
```

**Saída:**
```
$a
[1] 6

$b
[1] 15
```

```r
# sapply simplifica para vetor
sapply(list(a = 1:3, b = 4:6), sum)
```

**Saída:**
```
 a  b 
 6 15 
```

```r
# vapply garante o tipo do resultado
vapply(c("ana", "bruno"), nchar, integer(1))
```

**Saída:**
```
  ana bruno 
    3     5 
```

```r
# apply por coluna (2) em um data frame numérico
apply(head(mtcars[, c("mpg", "hp", "wt")]), 2, max)
```

**Saída:**
```
   mpg     hp     wt 
 22.80 175.00   3.46 
```

```r
# tapply: média de consumo (mpg) por número de cilindros
tapply(mtcars$mpg, mtcars$cyl, mean)
```

**Saída:**
```
       4        6        8 
26.66364 19.74286 15.10000 
```

```r
# Map percorre dois vetores juntos
Map(function(nome, nota) paste(nome, "tirou", nota), c("Ana", "Davi"), c(9, 7))
```

**Saída:**
```
$Ana
[1] "Ana tirou 9"

$Davi
[1] "Davi tirou 7"
```

## Erros e avisos

```r
# stop() interrompe com uma mensagem sua
dividir <- function(a, b) {
  if (b == 0) stop("não dá para dividir por zero")
  a / b
}
dividir(10, 0)
```

**Saída:**
```
Error in dividir(10, 0) : não dá para dividir por zero
```

```r
# tryCatch() captura o erro e decide o que fazer
resultado <- tryCatch(
  dividir(10, 0),
  error = function(e) {
    message("Deu erro: ", conditionMessage(e))
    NA
  }
)
resultado
```

**Saída:**
```
Deu erro: não dá para dividir por zero
[1] NA
```

```r
# warning() avisa, mas continua
raiz <- function(x) {
  if (x < 0) warning("número negativo: usando o valor absoluto")
  sqrt(abs(x))
}
raiz(-16)
```

**Saída:**
```
[1] 4
Warning message:
In raiz(-16) : número negativo: usando o valor absoluto
```

## O pipe `|>`

O pipe passa o resultado da esquerda como **primeiro argumento** da função da direita. Lê-se "e então". O pipe nativo `|>` existe desde o R 4.1; o `%>%` do pacote `magrittr` faz quase o mesmo.

```r
# sem pipe: de dentro para fora
round(mean(sqrt(c(4, 9, 16, 25))), 1)
```

**Saída:**
```
[1] 3.5
```

```r
# com pipe: de cima para baixo, na ordem em que acontece
c(4, 9, 16, 25) |>
  sqrt() |>
  mean() |>
  round(1)
```

**Saída:**
```
[1] 3.5
```

```r
# o pipe com uma tabela
mtcars |>
  subset(cyl == 4, select = c(mpg, hp)) |>
  head(3)
```

**Saída:**
```
            mpg hp
Datsun 710 22.8 93
Merc 240D  24.4 62
Merc 230   22.8 95
```

## Pacotes

```r
install.packages("dplyr")          # baixa do CRAN (uma vez)
install.packages(c("readr", "ggplot2"))
library(dplyr)                     # carrega na sessão
update.packages()                  # atualiza os instalados
remove.packages("dplyr")           # desinstala
```

```r
# pacote::funcao usa uma função sem carregar o pacote inteiro
stats::median(c(5, 1, 9))
```

**Saída:**
```
[1] 5
```

```r
# conferir se um pacote está instalado, sem dar erro
requireNamespace("stats", quietly = TRUE)
requireNamespace("pacoteQueNaoExiste", quietly = TRUE)
```

```r
# a versão de um pacote
packageVersion("stats")
```

**Saída:**
```
[1] ‘4.6.2’
```

> 💡 Quando dois pacotes têm funções com o mesmo nome, vale a do pacote carregado **por último** (o R avisa com *"The following objects are masked from…"*). Escrever `dplyr::filter()` tira a dúvida.

### Organizando o próprio código

```r
source("funcoes.R")    # roda outro arquivo .R e traz as funções dele
```

Para projetos maiores, o pacote **`renv`** grava as versões exatas dos pacotes usados (`renv::init()`, `renv::snapshot()`, `renv::restore()`), e o projeto volta a funcionar igual em outra máquina.

## Resumo

- `if` testa um valor; `ifelse()` e `cut()` testam vetores.
- Prefira operações vetorizadas e a família `apply` a laços `for`.
- A última expressão de uma função é o retorno; `return()` serve para sair antes.
- `stop()`, `warning()` e `tryCatch()` cuidam de erros.
- `|>` encadeia passos na ordem em que acontecem.
- `install.packages()` uma vez, `library()` por sessão, `pacote::funcao()` para ser explícita.

**Anterior:** [Capítulo 2](02-tipos-e-estruturas.md) · **Próximo:** [Capítulo 4: importando dados](04-importando-dados.md)
