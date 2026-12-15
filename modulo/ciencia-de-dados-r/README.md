# Ciência de Dados: programação em R

Material de estudo de ciência de dados com a linguagem **R**: teoria, exemplos que rodam, exercícios e projetos.

> Já estudou o material de [analytics com Python](../analytics/)? Boa parte dos conceitos (estatística, limpeza de dados, visualização, modelos) é a mesma; aqui muda a ferramenta.

## Estrutura da pasta

| Pasta | O que guarda |
|-------|--------------|
| [exemplos/](exemplos/) | Scripts `.R` e notebooks `.Rmd`/`.qmd` usados nos capítulos |
| [dados/](dados/) | Bases de dados (CSV, Excel etc.) usadas nos exemplos |
| [exercicios/](exercicios/) | Exercícios e gabaritos |

## Exercícios

| Lista | Enunciado | Solução comentada | Código |
|-------|-----------|-------------------|--------|
| 01: primeiros passos (variáveis, vetores, data frames, `plot`) | [enunciado](exercicios/lista-01-enunciado.md) | [solução](exercicios/lista-01-basico.md) | [lista-01-basico.R](exercicios/lista-01-basico.R) |

## Índice (ordem sugerida de estudo)

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é R, instalação do R e do RStudio/Positron | _a fazer_ |
| 2 | Tipos, vetores, listas, data frames e fatores | _a fazer_ |
| 3 | Controle de fluxo, funções e pacotes | _a fazer_ |
| 4 | Importando dados (`readr`, `readxl`, APIs) | _a fazer_ |
| 5 | Manipulação de dados com `dplyr` e `tidyr` | _a fazer_ |
| 6 | Visualização com `ggplot2` | _a fazer_ |
| 7 | Estatística descritiva e inferencial | _a fazer_ |
| 8 | Modelos (regressão, classificação) com `tidymodels` | _a fazer_ |
| 9 | Relatórios com R Markdown / Quarto | _a fazer_ |

## Preparando o ambiente

1. Instalar o R: <https://cran.r-project.org/>
2. Instalar uma IDE: [RStudio](https://posit.co/download/rstudio-desktop/) ou [Positron](https://positron.posit.co/)
3. Instalar os pacotes básicos, no console do R:

```r
install.packages(c("tidyverse", "readxl", "tidymodels", "rmarkdown"))
```
