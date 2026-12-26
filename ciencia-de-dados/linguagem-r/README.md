# Ciência de Dados: programação em R

Material de estudo de ciência de dados com a linguagem **R**: teoria, exemplos que rodam, exercícios e projetos.

> Já estudou o material de [analytics com Python](../fundamentos/)? Boa parte dos conceitos (estatística, limpeza de dados, visualização, modelos) é a mesma; aqui muda a ferramenta.

## Estrutura da pasta

| Pasta | O que guarda |
|-------|--------------|
| [capitulos/](capitulos/) | O conteúdo, em treze capítulos, quase sempre com a saída real de cada bloco de código |
| [exemplos/](exemplos/) | Arquivos completos usados nos capítulos, como o relatório [`relatorio-vendas.Rmd`](exemplos/relatorio-vendas.Rmd) |
| [dados/](dados/) | Bases pequenas usadas nos exemplos: vendas de três lojas, cadastro das lojas, clientes em JSON e as bases de estudo de limpeza (`Churn.csv` e `tempo.csv`) |
| [exercicios/](exercicios/) | Exercícios e gabaritos |

## Exercícios

| Lista | Enunciado | Solução comentada | Código |
|-------|-----------|-------------------|--------|
| 01: primeiros passos (variáveis, vetores, data frames, `plot`) | [enunciado](exercicios/lista-01-enunciado.md) | [solução](exercicios/lista-01-basico.md) | [lista-01-basico.R](exercicios/lista-01-basico.R) |
| 02: tratar os dados de `tempo.csv` (domínio, `NA`, moda e mediana) | [enunciado](exercicios/lista-02-tempo-enunciado.md) | [solução](exercicios/lista-02-tempo.md) | [lista-02-tempo.R](exercicios/lista-02-tempo.R) |
| 03: análise exploratória de `dados.csv` (diárias e PIB de municípios gaúchos) | [enunciado](exercicios/lista-03-diarias-enunciado.md) | a fazer, com o arquivo da aula | [lista-03-diarias.R](exercicios/lista-03-diarias.R) |

## Glossário

Não lembra o que é `hist`, `sd` ou `lwd`? O [glossário de R](glossario.md) explica cada termo das aulas: o que significa e para que serve. Há também o [glossário de Python para dados](../python-para-dados/resumos/glossario.md).

## Índice (ordem sugerida de estudo)

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é R, instalação do R e do RStudio/Positron | [01-o-que-e-r.md](capitulos/01-o-que-e-r.md) |
| 2 | Tipos, vetores, listas, data frames e fatores | [02-tipos-e-estruturas.md](capitulos/02-tipos-e-estruturas.md) |
| 3 | Controle de fluxo, funções e pacotes | [03-fluxo-funcoes-pacotes.md](capitulos/03-fluxo-funcoes-pacotes.md) |
| 4 | Importando dados (`readr`, `readxl`, JSON, APIs, bancos) | [04-importando-dados.md](capitulos/04-importando-dados.md) |
| 5 | Manipulação de dados com `dplyr` e `tidyr` | [05-dplyr-tidyr.md](capitulos/05-dplyr-tidyr.md) |
| 6 | Visualização com `ggplot2` | [06-ggplot2.md](capitulos/06-ggplot2.md) |
| 7 | Estatística descritiva e inferencial | [07-estatistica.md](capitulos/07-estatistica.md) |
| 8 | Modelos (regressão, classificação) com `tidymodels` | [08-modelos-tidymodels.md](capitulos/08-modelos-tidymodels.md) |
| 9 | Relatórios com R Markdown / Quarto e tabelas com `stargazer` | [09-relatorios-rmarkdown-quarto.md](capitulos/09-relatorios-rmarkdown-quarto.md) |
| 10 | Guia rápido: atalhos, armadilhas, R para quem vem do Python, onde continuar | [10-guia-rapido-e-armadilhas.md](capitulos/10-guia-rapido-e-armadilhas.md) |
| 11 | **Limpeza e tratamento de dados**: `NA`, padronização de categorias, domínio, duplicados e outliers (base Churn) | [11-limpeza-e-tratamento-de-dados.md](capitulos/11-limpeza-e-tratamento-de-dados.md) |
| 12 | Gráficos básicos com o R base (`hist`, `density`, `plot`, `jitter`, `legend`, `boxplot`, `barplot`, `pie`, divisão da tela) | [12-graficos-basicos-r-base.md](capitulos/12-graficos-basicos-r-base.md) |
| 13 | Gráficos condicionais com o `lattice` (`bwplot`, `histogram`, `xyplot`, um painel por grupo) | [13-graficos-lattice.md](capitulos/13-graficos-lattice.md) |

As saídas mostradas nos capítulos são reais: os blocos foram executados no R 4.6.2, com `dplyr` 1.1, `ggplot2` 4 e `tidymodels` 1.

## Preparando o ambiente

1. Instalar o R: <https://cran.r-project.org/>
2. Instalar uma IDE: [RStudio](https://posit.co/download/rstudio-desktop/) ou [Positron](https://positron.posit.co/)
3. Instalar os pacotes básicos, no console do R:

```r
install.packages(c("tidyverse", "readxl", "tidymodels", "rmarkdown"))
```

> ⚠️ No R instalado pelo Homebrew (macOS), o pacote `tidyverse` pode falhar ao compilar o `ragg` e o `textshaping`, que precisam de bibliotecas do sistema: `brew install harfbuzz fribidi freetype libpng`. Os pacotes do tidyverse instalados um a um (`dplyr`, `ggplot2`, `readr`…) funcionam sem elas, e são os que os capítulos carregam.
