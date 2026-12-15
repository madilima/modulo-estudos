# Capítulo 6: visualização com `ggplot2`

O `ggplot2` monta gráficos em **camadas**, a partir de uma ideia chamada *gramática dos gráficos*: todo gráfico é a combinação de dados, um mapeamento (que coluna vai em qual eixo, cor ou tamanho) e uma forma geométrica.

> Os gráficos e as saídas são **reais**, gerados com o R 4.6.2 e o `ggplot2` 4.

```r
# a receita de todo gráfico
#   ggplot(dados, aes(x = ..., y = ...)) +   <- dados e mapeamento
#     geom_*() +                             <- a forma: pontos, barras, linhas
#     labs() + theme_*()                     <- títulos e aparência
suppressPackageStartupMessages({
  library(ggplot2)
  library(dplyr)
  library(readr)
})
vendas <- read_csv("../dados/vendas.csv", show_col_types = FALSE) |>
  mutate(receita = quantidade * preco_unitario)
packageVersion("ggplot2")
```

**Saída:**
```
[1] ‘4.0.5’
```

## Dispersão: duas variáveis numéricas

```r
# cada carro do mtcars é um ponto
ggplot(mtcars, aes(x = wt, y = mpg)) +
  geom_point()
```

![Gráfico gerado pelo código acima](img/cap06-dispersao.png)

```r
# cor, tamanho e forma também são mapeamentos
ggplot(mtcars, aes(x = wt, y = mpg, color = factor(cyl), size = hp)) +
  geom_point(alpha = 0.8) +
  labs(title = "Carros mais pesados gastam mais",
       x = "Peso (mil libras)", y = "Milhas por galão",
       color = "Cilindros", size = "Potência (hp)")
```

![Gráfico gerado pelo código acima](img/cap06-dispersao-cor.png)

```r
# geom_smooth acrescenta a tendência; method = "lm" desenha a reta da regressão
ggplot(mtcars, aes(x = wt, y = mpg)) +
  geom_point(color = "#6c44c3") +
  geom_smooth(method = "lm", formula = y ~ x, color = "#b41a6c") +
  theme_minimal()
```

![Gráfico gerado pelo código acima](img/cap06-tendencia.png)

> 💡 **`aes()` mapeia uma coluna; fora do `aes()` é um valor fixo.** `aes(color = cyl)` pinta conforme a coluna; `geom_point(color = "red")` pinta tudo de vermelho.

## Barras: categorias

```r
# geom_bar conta as linhas de cada categoria sozinho
ggplot(vendas, aes(x = categoria)) +
  geom_bar(fill = "#9e23b0")
```

![Gráfico gerado pelo código acima](img/cap06-barras-contagem.png)

```r
# quando o valor já está calculado, use geom_col
receita_loja <- vendas |>
  summarise(receita = sum(receita, na.rm = TRUE), .by = loja)

ggplot(receita_loja, aes(x = reorder(loja, receita), y = receita)) +
  geom_col(fill = "#6c44c3") +
  geom_text(aes(label = round(receita)), hjust = -0.1) +
  coord_flip() +
  expand_limits(y = max(receita_loja$receita) * 1.15) +
  labs(title = "Receita do trimestre por loja", x = NULL, y = "Receita (R$)")
```

![Gráfico gerado pelo código acima](img/cap06-barras-valor.png)

```r
# barras lado a lado: position = "dodge"
vendas |>
  summarise(receita = sum(receita, na.rm = TRUE), .by = c(loja, categoria)) |>
  ggplot(aes(x = loja, y = receita, fill = categoria)) +
  geom_col(position = "dodge") +
  scale_fill_manual(values = c("#9e23b0", "#a37cfe", "#e0599b")) +
  labs(x = NULL, y = "Receita (R$)", fill = "Categoria")
```

![Gráfico gerado pelo código acima](img/cap06-barras-empilhadas.png)

## Distribuições

```r
# histograma: quantas observações caem em cada faixa
ggplot(mtcars, aes(x = mpg)) +
  geom_histogram(binwidth = 2.5, fill = "#cbb2f5", color = "white") +
  labs(x = "Milhas por galão", y = "Carros")
```

![Gráfico gerado pelo código acima](img/cap06-histograma.png)

```r
# boxplot e os pontos por cima, um pouco espalhados (jitter)
ggplot(mtcars, aes(x = factor(cyl), y = mpg)) +
  geom_boxplot(fill = "#f5f0fc", outlier.shape = NA) +
  geom_jitter(width = 0.15, color = "#7e0090", alpha = 0.6) +
  labs(x = "Cilindros", y = "Milhas por galão")
```

![Gráfico gerado pelo código acima](img/cap06-boxplot.png)

```r
# densidade: a forma suave da distribuição, por grupo
ggplot(iris, aes(x = Petal.Length, fill = Species)) +
  geom_density(alpha = 0.5) +
  labs(x = "Comprimento da pétala (cm)", y = "Densidade", fill = "Espécie")
```

![Gráfico gerado pelo código acima](img/cap06-densidade.png)

## Linhas: evolução no tempo

```r
# receita por mês, uma linha por loja
# (a venda sem quantidade sai antes: somada como zero, ela puxaria a linha para baixo)
vendas |>
  filter(!is.na(receita)) |>
  mutate(mes = lubridate::floor_date(data, "month")) |>
  summarise(receita = sum(receita), .by = c(mes, loja)) |>
  ggplot(aes(x = mes, y = receita, color = loja)) +
  geom_line(linewidth = 1) +
  geom_point(size = 2) +
  scale_x_date(date_breaks = "1 month", date_labels = "%m/%Y") +
  labs(x = NULL, y = "Receita (R$)", color = "Loja")
```

![Gráfico gerado pelo código acima](img/cap06-linha.png)

```r
# uma série longa: desemprego nos EUA (dados que vêm com o ggplot2)
ggplot(economics, aes(x = date, y = unemploy / 1000)) +
  geom_line(color = "#6c44c3") +
  labs(title = "Desempregados nos EUA", x = NULL, y = "Milhões de pessoas")
```

![Gráfico gerado pelo código acima](img/cap06-economics.png)

## Facetas: um gráfico por grupo

```r
# facet_wrap repete o gráfico para cada valor de uma coluna
ggplot(mpg, aes(x = displ, y = hwy)) +
  geom_point(color = "#9e23b0", alpha = 0.6) +
  facet_wrap(~ drv, labeller = labeller(drv = c(`4` = "4x4", f = "Dianteira", r = "Traseira"))) +
  labs(x = "Cilindrada (litros)", y = "Milhas por galão na estrada")
```

![Gráfico gerado pelo código acima](img/cap06-facetas.png)

## Escalas, temas e rótulos

```r
# escalas formatam eixos; temas mudam a aparência inteira
vendas |>
  summarise(receita = sum(receita, na.rm = TRUE), .by = produto) |>
  ggplot(aes(x = receita, y = reorder(produto, receita))) +
  geom_col(fill = "#a37cfe") +
  scale_x_continuous(labels = scales::label_currency(prefix = "R$ ", big.mark = ".", decimal.mark = ",")) +
  labs(title = "Receita por produto", subtitle = "1º trimestre, três lojas",
       x = NULL, y = NULL, caption = "Fonte: dados/vendas.csv") +
  theme_minimal(base_size = 12) +
  theme(plot.title = element_text(face = "bold"),
        panel.grid.major.y = element_blank())
```

![Gráfico gerado pelo código acima](img/cap06-tema.png)

| Para mudar… | Use |
|-------------|-----|
| títulos, eixos e legendas | `labs(title, subtitle, x, y, color, fill, caption)` |
| cores manuais | `scale_color_manual()`, `scale_fill_manual()` |
| paletas prontas | `scale_fill_brewer(palette = "Set2")`, `scale_color_viridis_d()` |
| formato dos números | `scale_y_continuous(labels = scales::label_percent())` |
| limites | `coord_cartesian(ylim = c(0, 40))` (sem descartar dados) |
| aparência geral | `theme_minimal()`, `theme_bw()`, `theme_classic()` |
| detalhes | `theme(legend.position = "bottom")` |

## Salvando

```r
grafico <- ggplot(mtcars, aes(wt, mpg)) + geom_point()
ggsave("consumo.png", grafico, width = 8, height = 5, dpi = 300)
ggsave("consumo.pdf", grafico, width = 8, height = 5)
```

## Qual gráfico usar

| Quero mostrar… | Gráfico | Geom |
|----------------|---------|------|
| relação entre dois números | dispersão | `geom_point()` |
| comparação entre categorias | barras | `geom_col()` / `geom_bar()` |
| distribuição de um número | histograma, densidade | `geom_histogram()`, `geom_density()` |
| distribuição por grupo | boxplot, violino | `geom_boxplot()`, `geom_violin()` |
| evolução no tempo | linha | `geom_line()` |
| partes de um todo | barras empilhadas (evite pizza) | `geom_col(position = "fill")` |
| muitos grupos | facetas | `facet_wrap()` |

**Anterior:** [Capítulo 5](05-dplyr-tidyr.md) · **Próximo:** [Capítulo 7: estatística](07-estatistica.md)
