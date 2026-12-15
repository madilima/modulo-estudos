# Capítulo 10: guia rápido, armadilhas e próximos passos

O que é útil ter à mão depois dos capítulos: os atalhos, as surpresas que todo mundo encontra no R, a tradução de Python para R e onde continuar estudando.

> As saídas são **reais**, do R 4.6.2.

## Atalhos do RStudio

| Atalho (Windows/Linux) | No Mac | O que faz |
|------------------------|--------|-----------|
| `Ctrl + Enter` | `Cmd + Enter` | Roda a linha ou a seleção |
| `Ctrl + Shift + Enter` | `Cmd + Shift + Enter` | Roda o script inteiro |
| `Alt + -` | `Option + -` | Escreve `<-` |
| `Ctrl + Shift + M` | `Cmd + Shift + M` | Escreve o pipe |
| `Ctrl + Shift + C` | `Cmd + Shift + C` | Comenta ou descomenta as linhas |
| `Ctrl + L` | `Ctrl + L` | Limpa o console |
| `Tab` | `Tab` | Completa nomes de funções, colunas e arquivos |
| `F1` com o cursor numa função | `F1` | Abre a ajuda dela |
| `Ctrl + Shift + F10` | `Cmd + Shift + F10` | Reinicia o R (sessão limpa) |

> 💡 Em *Tools → Global Options → Code*, marque *"Use native pipe operator"* para o atalho escrever `|>` em vez de `%>%`.

## As armadilhas mais comuns

### 1. Comparar decimais com `==`

```r
# o computador guarda decimais com arredondamento binário
0.1 + 0.2 == 0.3
```

**Saída:**
```
[1] FALSE
```

```r
# compare com tolerância
isTRUE(all.equal(0.1 + 0.2, 0.3))
```

**Saída:**
```
[1] TRUE
```

### 2. `NA` contamina tudo

```r
# NA em qualquer conta vira NA; == NA também dá NA
sum(c(1, 2, NA))
sum(c(1, 2, NA), na.rm = TRUE)
NA == NA
```

**Saída:**
```
[1] NA
[1] 3
[1] NA
```

```r
# contar ausentes de cada coluna
colSums(is.na(airquality))
```

**Saída:**
```
  Ozone Solar.R    Wind    Temp   Month     Day 
     37       7       0       0       0       0 
```

```r
# manter só as linhas completas
nrow(airquality)
nrow(na.omit(airquality))
```

**Saída:**
```
[1] 153
[1] 111
```

### 3. Índices começam em 1

```r
# x[0] não dá erro: devolve um vetor vazio, e isso esconde bugs
x <- c(10, 20, 30)
x[1]
x[0]
x[4]
```

**Saída:**
```
[1] 10
numeric(0)
[1] NA
```

```r
# 1:length(x) quebra com vetor vazio; seq_along() não
vazio <- c()
1:length(vazio)
seq_along(vazio)
```

**Saída:**
```
[1] 1 0
integer(0)
```

### 4. Fatores com números

```r
# o código interno não é o valor
f <- factor(c("2020", "2025", "2020"))
as.numeric(f)
as.numeric(as.character(f))
```

**Saída:**
```
[1] 1 2 1
[1] 2020 2025 2020
```

### 5. Reciclagem silenciosa

```r
# o vetor menor é repetido; quando o tamanho não é múltiplo, só um aviso
c(1, 2, 3, 4, 5) + c(10, 20)
```

**Saída:**
```
[1] 11 22 13 24 15
Warning message:
In c(1, 2, 3, 4, 5) + c(10, 20) :
  longer object length is not a multiple of shorter object length
```

### 6. O `round()` arredonda para o par

```r
# no meio (.5), o R arredonda para o número PAR mais próximo (norma IEC 60559)
round(0.5)
round(1.5)
round(2.5)
```

**Saída:**
```
[1] 0
[1] 2
[1] 2
```

### 7. `T` e `F` podem ser sobrescritos

```r
# TRUE e FALSE são palavras reservadas; T e F são só variáveis
T <- 0
isTRUE(T)
rm(T)
isTRUE(T)
```

**Saída:**
```
[1] FALSE
[1] TRUE
```

### 8. `=` e `==`, `&` e `&&`

```r
# = atribui (ou nomeia argumento); == compara
a <- 5
a == 5
# & compara vetores posição por posição; && só um valor
c(TRUE, FALSE) & c(TRUE, TRUE)
```

**Saída:**
```
[1] TRUE
[1]  TRUE FALSE
```

### 9. Textos com acentos e codificação

```r
# nchar conta caracteres, não bytes
nchar("ação")
nchar("ação", type = "bytes")
```

**Saída:**
```
[1] 4
[1] 6
```

> ✅ Salve scripts e leia arquivos sempre em **UTF-8**. No `read.csv()`, use `fileEncoding = "UTF-8"`; no `readr`, `locale(encoding = "latin1")` resolve arquivos antigos do Excel.

### 10. Vírgula decimal

```r
# CSV brasileiro: ponto e vírgula separa colunas e vírgula separa decimais
texto <- "produto;preco\ncafé;12,50\npão;0,80"
read.csv2(text = texto)
```

**Saída:**
```
  produto preco
1    café  12.5
2     pão   0.8
```

## Mensagens de erro e o que querem dizer

| Mensagem | Causa provável |
|----------|----------------|
| `could not find function "x"` | O pacote não foi carregado com `library()` ou o nome está errado |
| `object 'x' not found` | A variável não existe (erro de digitação, ou o código que a cria não rodou) |
| `there is no package called 'x'` | Falta `install.packages("x")` |
| `non-numeric argument to binary operator` | Conta com texto: a coluna foi lida como caractere |
| `the condition has length > 1` | `if` recebeu um vetor; use `ifelse()` ou `any()`/`all()` |
| `subscript out of bounds` | Posição que não existe em uma lista ou matriz |
| `arguments imply differing number of rows` | Colunas de tamanhos diferentes no `data.frame()` |
| `unexpected symbol` / `unexpected ')'` | Erro de digitação: falta vírgula, parêntese ou aspas |

```r
# o erro mais comum de todos: nome digitado errado
media_final <- 8.5
media_fnal
```

**Saída:**
```
Error: object 'media_fnal' not found
```

## De Python para R

| Python (pandas) | R base | R tidyverse |
|-----------------|--------|-------------|
| `import pandas as pd` | (já vem) | `library(dplyr)` |
| `df = pd.read_csv("a.csv")` | `df <- read.csv("a.csv")` | `df <- readr::read_csv("a.csv")` |
| `df.head()` | `head(df)` | `head(df)` / `glimpse(df)` |
| `df.shape` | `dim(df)` | `dim(df)` |
| `df.info()` | `str(df)` | `glimpse(df)` |
| `df.describe()` | `summary(df)` | `summary(df)` |
| `df["col"]` | `df$col` | `pull(df, col)` |
| `df[df.idade > 18]` | `df[df$idade > 18, ]` | `filter(df, idade > 18)` |
| `df[["a", "b"]]` | `df[, c("a", "b")]` | `select(df, a, b)` |
| `df["nova"] = df.a * 2` | `df$nova <- df$a * 2` | `mutate(df, nova = a * 2)` |
| `df.groupby("g")["x"].mean()` | `aggregate(x ~ g, df, mean)` | `summarise(group_by(df, g), mean(x))` |
| `df.sort_values("x")` | `df[order(df$x), ]` | `arrange(df, x)` |
| `pd.merge(a, b, on="id")` | `merge(a, b, by = "id")` | `left_join(a, b, by = "id")` |
| `len(lista)` | `length(x)` | `length(x)` |
| `None` | `NULL` (e `NA` para ausente) | |
| `True` / `False` | `TRUE` / `FALSE` | |
| índice começa em `0` | índice começa em `1` | |
| `def f(x):` | `f <- function(x) {}` | |
| `[x * 2 for x in v]` | `v * 2` (vetorizado) | `purrr::map(v, \(x) x * 2)` |

## Boas práticas

- **Um projeto do RStudio por análise**, com pastas `dados/`, `scripts/` e `saidas/`.
- **Nunca altere o dado original**: leia, transforme no código e grave o resultado em outro arquivo.
- **`set.seed()`** antes de qualquer sorteio, para o resultado se repetir.
- **Nomes em `snake_case`**, sem acentos nem espaços: `receita_mensal`.
- **Comente o porquê**, não o quê: o código já diz o que faz.
- **Reinicie o R com frequência** (`Ctrl + Shift + F10`) e rode o script do zero: se só funciona na sua sessão, não funciona.
- **`renv`** para congelar as versões dos pacotes de um projeto.
- **`styler`** formata o código no estilo tidyverse; **`lintr`** aponta problemas.

## Pacotes que valem conhecer

| Para | Pacotes |
|------|---------|
| Ler dados | `readr`, `readxl`, `haven` (SPSS/Stata/SAS), `jsonlite`, `DBI` + `RSQLite`/`RPostgres` |
| Transformar | `dplyr`, `tidyr`, `stringr` (texto), `lubridate` (datas), `forcats` (fatores), `janitor` (limpar nomes) |
| Visualizar | `ggplot2`, `patchwork` (juntar gráficos), `plotly` (interativo), `scales` |
| Modelar | `tidymodels`, `broom`, `caret`, `randomForest`, `xgboost` |
| Séries temporais | `forecast`, `fable`, `tsibble` |
| Comunicar | `rmarkdown`, `quarto`, `gt` (tabelas), `shiny` (aplicativos web) |
| Programar | `purrr`, `here`, `renv`, `testthat` |

## Onde continuar

- **R for Data Science, 2ª edição** (Hadley Wickham, Mine Çetinkaya-Rundel e Garrett Grolemund), gratuito em <https://r4ds.hadley.nz/>. Existe tradução para o português em <https://cienciadedatos.github.io/pt-r4ds/>.
- **Hands-On Programming with R**, gratuito em <https://rstudio-education.github.io/hopr/>: o R base para quem está começando a programar.
- **Advanced R**, <https://adv-r.hadley.nz/>: quando quiser entender como o R funciona por dentro.
- **Tidy Modeling with R**, <https://www.tmwr.org/>: o capítulo 8 em profundidade.
- **Cheatsheets da Posit**, <https://posit.co/resources/cheatsheets/>: uma página por pacote, ótimas para imprimir.
- **CRAN Task Views**, <https://cran.r-project.org/web/views/>: os pacotes recomendados por área.
- **Curso-R**, <https://curso-r.com/material/>: material gratuito em português.

**Anterior:** [Capítulo 9](09-relatorios-rmarkdown-quarto.md) · **Início:** [índice da trilha](../README.md)
