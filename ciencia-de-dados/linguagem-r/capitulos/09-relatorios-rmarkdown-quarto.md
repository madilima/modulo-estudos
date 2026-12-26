# Capítulo 9: relatórios com R Markdown e Quarto

Uma análise só termina quando alguém consegue lê-la. Com **R Markdown** e **Quarto**, texto, código, tabelas e gráficos ficam no mesmo arquivo, e o relatório é gerado de novo com um clique sempre que os dados mudam. Nada de copiar número para o Word.

> As saídas são **reais**, do R 4.6.2 com `knitr` e `rmarkdown`. O relatório de exemplo está em [`exemplos/relatorio-vendas.Rmd`](../exemplos/relatorio-vendas.Rmd).

## Como funciona

```
relatorio.Rmd  ──knitr──▶  relatorio.md  ──pandoc──▶  relatorio.html / .pdf / .docx
 (texto + código)          (texto + saídas)           (o documento final)
```

1. O **knitr** roda cada bloco de código e troca o código pelo resultado.
2. O **pandoc** converte o markdown no formato final.

No RStudio, o botão **Knit** (ou `Ctrl + Shift + K`) faz as duas etapas. O RStudio já traz o pandoc; fora dele, instale em <https://pandoc.org/>.

## A anatomia de um `.Rmd`

Um arquivo R Markdown tem três partes:

1. o **cabeçalho YAML**, entre `---`, com título, autoria e formato de saída;
2. o **texto** em markdown;
3. os **blocos de código** (*chunks*), entre ` ```{r} ` e ` ``` `.

````markdown
---
title: "Vendas do 1º trimestre"
author: "Maria Pereira"
date: "2026-04-01"
output: html_document
---

```{r setup, include=FALSE}
knitr::opts_chunk$set(echo = FALSE, message = FALSE, warning = FALSE)
library(readr)
library(dplyr)
library(ggplot2)
vendas <- read_csv("../dados/vendas.csv", show_col_types = FALSE) |>
  mutate(receita = quantidade * preco_unitario)
```

## Resumo

No trimestre foram registradas `r nrow(vendas)` vendas em
`r n_distinct(vendas$loja)` lojas, com receita total de
R$ `r format(sum(vendas$receita, na.rm = TRUE), big.mark = ".", decimal.mark = ",", nsmall = 2)`.

## Receita por loja

```{r tabela}
vendas |>
  summarise(receita = sum(receita, na.rm = TRUE), .by = loja) |>
  arrange(desc(receita)) |>
  knitr::kable(digits = 2, col.names = c("Loja", "Receita (R$)"))
```
````

> 💡 `` `r expressão` `` no meio do texto é **código em linha**: o número é calculado na hora de gerar o relatório. Se os dados mudarem, o texto muda junto.

## Gerando o relatório

```r
# a primeira etapa, feita pelo knitr: o .Rmd vira um .md com as saídas no lugar do código
saida <- tempfile(fileext = ".md")
knitr::opts_chunk$set(fig.path = file.path(tempdir(), "figura-"))
invisible(knitr::knit("../exemplos/relatorio-vendas.Rmd", output = saida, quiet = TRUE))

# as linhas do resumo e da tabela, já com os números calculados
resultado <- readLines(saida)
inicio <- grep("^## Resumo", resultado)
cat(resultado[inicio:(inicio + 15)], sep = "\n")
```

**Saída:**
```
## Resumo

No trimestre foram registradas 20 vendas em
3 lojas, com receita total de
R$ 3.495,22.

## Receita por loja


|Loja       | Receita (R$)|
|:----------|------------:|
|Centro     |      1619.67|
|Zona Norte |      1081.53|
|Zona Sul   |       794.02|

## Evolução mensal
```

O texto *"`r nrow(vendas)` vendas"* virou *"20 vendas"*, e o bloco da tabela virou uma tabela de verdade. Com o pandoc instalado, o caminho completo é uma linha:

```r
rmarkdown::render("relatorio-vendas.Rmd")                          # HTML, conforme o YAML
rmarkdown::render("relatorio-vendas.Rmd", output_format = "word_document")
rmarkdown::render("relatorio-vendas.Rmd", output_format = "pdf_document")   # precisa de LaTeX: tinytex::install_tinytex()
```

## Opções dos blocos

| Opção | O que faz |
|-------|-----------|
| `echo = FALSE` | esconde o código e mostra só o resultado |
| `eval = FALSE` | mostra o código sem rodar |
| `include = FALSE` | roda, mas não mostra nada (bom para o bloco de configuração) |
| `message = FALSE`, `warning = FALSE` | esconde mensagens e avisos dos pacotes |
| `fig.width = 7`, `fig.height = 4` | tamanho do gráfico, em polegadas |
| `fig.cap = "Legenda"` | legenda da figura |
| `cache = TRUE` | guarda o resultado de blocos demorados |

```r
# echo vem ligado por padrão: sem mudar nada, o código aparece no relatório
knitr::opts_chunk$get("echo")
```

**Saída:**
```
[1] TRUE
```

## Tabelas bonitas

```r
# knitr::kable() transforma um data frame em tabela markdown
knitr::kable(head(mtcars[, 1:4], 3), digits = 1)
```

**Saída:**
```
|              |  mpg| cyl| disp|  hp|
|:-------------|----:|---:|----:|---:|
|Mazda RX4     | 21.0|   6|  160| 110|
|Mazda RX4 Wag | 21.0|   6|  160| 110|
|Datsun 710    | 22.8|   4|  108|  93|
```

Para tabelas com formatação (cores, grupos, notas de rodapé), use o pacote **`gt`** ou o **`kableExtra`**.

## Quarto: a nova geração

O **Quarto** é o sucessor do R Markdown, da mesma empresa (Posit). A ideia é igual, com três diferenças:

- é um programa separado (<https://quarto.org/>), e não um pacote do R;
- funciona com **R, Python e Julia**, inclusive no mesmo documento;
- as opções dos blocos ficam **dentro** do bloco, com `#|`.

````markdown
---
title: "Vendas do 1º trimestre"
format: html
---

```{r}
#| label: grafico
#| echo: false
#| fig-cap: "Receita mensal por loja"
library(ggplot2)
ggplot(mtcars, aes(wt, mpg)) + geom_point()
```
````

```bash
# no terminal
quarto render relatorio.qmd
quarto render relatorio.qmd --to pdf
quarto preview relatorio.qmd   # abre e atualiza a cada vez que você salva
```

| Formato do Quarto | Para |
|-------------------|------|
| `format: html` | página única, com sumário e código recolhível |
| `format: pdf` / `docx` | documentos para entregar |
| `format: revealjs` | apresentação de slides |
| `format: dashboard` | painel com cartões e gráficos |
| projeto `website` / `book` | sites e livros inteiros (como o *R for Data Science*) |

> ✅ **Qual escolher?** Para começar hoje, Quarto. R Markdown continua funcionando e aparece em muito material antigo; a sintaxe é quase a mesma, então aprender um é aprender o outro.

## Tabelas prontas com o stargazer

O pacote `stargazer` transforma um data frame (ou um modelo, como o do `lm()`) em uma tabela formatada, em LaTeX, HTML ou texto. As saídas abaixo são reais, da versão 5.2.3.

```r
# install.packages("stargazer")   # só na primeira vez
library(stargazer)

stargazer(iris, type = "text")   # texto, bom para conferir no console
```

**Saída:**
```
===========================================
Statistic     N  Mean  St. Dev.  Min   Max 
-------------------------------------------
Sepal.Length 150 5.843  0.828   4.300 7.900
Sepal.Width  150 3.057  0.436   2.000 4.400
Petal.Length 150 3.758  1.765   1.000 6.900
Petal.Width  150 1.199  0.762   0.100 2.500
-------------------------------------------
```

**O padrão é o resumo**, não os dados: uma linha por coluna numérica, com quantidade, média, desvio padrão, mínimo e máximo. `Species` fica de fora por ser categórica.

### LaTeX e HTML

```r
stargazer(iris)                  # LaTeX, o padrão
stargazer(iris, type = "html")   # HTML
```

**Saída do LaTeX** (sem os comentários do início):
```
\begin{table}[!htbp] \centering 
  \caption{} 
  \label{} 
\begin{tabular}{@{\extracolsep{5pt}}lccccc} 
\\[-1.8ex]\hline 
\hline \\[-1.8ex] 
Statistic & \multicolumn{1}{c}{N} & \multicolumn{1}{c}{Mean} & \multicolumn{1}{c}{St. Dev.} & \multicolumn{1}{c}{Min} & \multicolumn{1}{c}{Max} \\ 
\hline \\[-1.8ex] 
Sepal.Length & 150 & 5.843 & 0.828 & 4.300 & 7.900 \\ 
Sepal.Width & 150 & 3.057 & 0.436 & 2.000 & 4.400 \\ 
Petal.Length & 150 & 3.758 & 1.765 & 1.000 & 6.900 \\ 
Petal.Width & 150 & 1.199 & 0.762 & 0.100 & 2.500 \\ 
\hline \\[-1.8ex] 
\end{tabular} 
\end{table} 
```

O HTML traz a mesma tabela em `<table>`, `<tr>` e `<td>`. No R Markdown, use a opção `results = "asis"` no bloco: sem ela, esse código aparece escrito no relatório em vez de virar tabela. Combine também o `type` com a saída: `"html"` para HTML e `"latex"` para PDF.

### Salvar em disco

```r
# summary = FALSE mostra os dados, e não o resumo
stargazer(women, out = "women.tex", summary = FALSE)
```

O arquivo `women.tex` sai na pasta de trabalho, e a tabela também aparece no console. A extensão escolhe o formato: com `out = "women.txt"`, o arquivo sai em texto, e começa assim:

```
================
   height weight
----------------
1    58    115  
2    59    117  
3    60    120  
```

> ⚠️ **Cuidado com tibble.** Com `stargazer(tibble::as_tibble(iris), type = "text")`, a tabela sai só com o cabeçalho, sem nenhuma linha e **sem erro**. Quem lê os dados com `read_csv()` recebe um tibble: converta antes com `as.data.frame()`.

## Resumo

- `.Rmd` e `.qmd` juntam texto, código e resultados; o relatório é refeito a cada execução.
- O knitr roda o código; o pandoc gera HTML, Word ou PDF.
- `` `r ...` `` põe números calculados no meio do texto.
- Opções dos blocos controlam o que aparece: `echo`, `include`, `message`, `fig.*`.
- Quarto é o sucessor do R Markdown e também serve para slides, sites e painéis.

**Anterior:** [Capítulo 8](08-modelos-tidymodels.md) · **Próximo:** [Capítulo 10: guia rápido e armadilhas](10-guia-rapido-e-armadilhas.md)
