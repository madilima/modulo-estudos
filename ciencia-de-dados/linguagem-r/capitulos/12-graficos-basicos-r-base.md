# Capítulo 12: gráficos básicos com o R base

O R já vem com funções de gráfico: `hist()`, `plot()`, `boxplot()`, `barplot()`, `pie()`. Não precisa instalar nada, e uma linha basta para **olhar os dados** durante a análise. Para gráficos de apresentação, o [`ggplot2`](06-ggplot2.md) costuma ser mais prático.

> Resumo das aulas "Gráficos Básicos" e "Gráficos Básicos - Continuação" da Formação Cientista de Dados (prof. Fernando Amaral). As saídas e os gráficos são **reais**, do R 4.6.2. O script completo está em [`exemplos/graficos-basicos.R`](../exemplos/graficos-basicos.R).
>
> **Para praticar:** no jogo [Ateliê R](../../../jogos/atelie-r/README.md), você escreve estes comandos no navegador e vê o gráfico na hora.
>
> **Em Python:** as mesmas ideias estão nos notebooks de [histograma](../../python-para-dados/visualizacao/Histograma_matplotlib.ipynb), [densidade](../../python-para-dados/visualizacao/Densidade_seaborn.ipynb), [dispersão com legenda](../../python-para-dados/visualizacao/Dispersao_com_legenda_matplotlib.ipynb), [divisão da tela](../../python-para-dados/visualizacao/Divisao_da_tela_matplotlib.ipynb), [boxplot](../../python-para-dados/visualizacao/Boxplot_matplotlib.ipynb) e [barras e pizza](../../python-para-dados/visualizacao/Barras_e_pizza_pandas.ipynb).

## Os dados

`trees` vem com o R e traz as medidas de 31 cerejeiras cortadas:

```r
head(trees, 3)
dim(trees)
```

**Saída:**
```
  Girth Height Volume
1   8.3     70   10.3
2   8.6     65   10.3
3   8.8     63   10.2
[1] 31  3
```

> ⚠️ *Girth* quer dizer circunferência, mas a própria ajuda do R (`?trees`) avisa que o nome está errado: a coluna guarda o **diâmetro**, em polegadas. A altura está em pés, e o volume, em pés cúbicos.

## Histograma

```r
# o mais simples: uma linha
hist(trees$Height)

# com título, rótulos e cor
hist(trees$Height, main = "Árvores", xlab = "Altura (pés)", ylab = "Frequência", col = "blue")
```

![Histograma da altura das árvores, em azul](img/cap12-histograma.png)

```r
# density = hachura no lugar da cor cheia; breaks = número de faixas
hist(trees$Height, main = "Árvores", xlab = "Altura (pés)", ylab = "Frequência", col = "blue",
     density = 20, breaks = 20)
```

![Histograma da altura com hachuras e mais faixas](img/cap12-histograma-faixas.png)

- **`breaks` é uma sugestão.** O R arredonda para limites "bonitos": aqui, pedindo 20, ele criou 24 faixas. Com só 31 árvores, tantas faixas mostram mais ruído do que forma.
- **`density` aqui é a hachura** (linhas por polegada), e não a curva de densidade da próxima seção. Hachuras também cansam o olho: é o *moiré vibration* do [checklist de visualização](../../fundamentos/visualizacao-graficos-dashboards.md).

## Densidade

A curva de densidade é uma versão suave do histograma: mostra onde os valores se concentram sem depender das faixas.

```r
densidade <- density(trees$Height)
plot(densidade, main = "Densidade da altura", xlab = "Altura (pés)", ylab = "Densidade")
```

![Curva de densidade da altura das árvores](img/cap12-densidade.png)

## Densidade sobre o histograma

Na aula, a sobreposição usa `par(new = TRUE)`, que manda o próximo gráfico ser desenhado **por cima** do atual:

```r
# no RStudio, execute o bloco inteiro de uma vez (Ctrl+Shift+Enter)
hist(trees$Height, main = NULL, xlab = NULL)
par(new = TRUE)
plot(densidade)
```

![Densidade sobre o histograma com par(new = TRUE): os números dos eixos se sobrepõem](img/cap12-par-new.png)

> ⚠️ Os eixos ficam embolados porque são **dois gráficos com escalas diferentes**: o histograma vai de 60 a 90 e conta árvores; a densidade vai de 55 a 95 e tem outra unidade. A curva parece encaixar, mas não está alinhada com as barras.

O jeito mais seguro é desenhar o histograma já em densidade (`freq = FALSE`) e acrescentar a curva com `lines()`, que usa o **mesmo eixo**:

```r
hist(trees$Height, freq = FALSE, ylim = c(0, 0.07), col = "#cbb2f5", border = "white",
     main = "Altura das árvores", xlab = "Altura (pés)", ylab = "Densidade")
lines(densidade, col = "#7e0090", lwd = 2)
```

![Histograma em densidade com a curva alinhada por cima](img/cap12-densidade-histograma.png)

## Dispersão

`plot(x, y)` recebe primeiro o eixo **x** e depois o **y**:

```r
plot(trees$Girth, trees$Volume)

# pch muda o símbolo do ponto (20 = bolinha cheia pequena)
plot(trees$Girth, trees$Volume, main = "Árvores", col = "blue", pch = 20,
     xlab = "Diâmetro (polegadas)", ylab = "Volume (pés cúbicos)")
```

![Dispersão do diâmetro pelo volume das árvores](img/cap12-dispersao.png)

Quanto maior o diâmetro, maior o volume: a correlação é de 0,97.

> ⚠️ **Confira os rótulos.** No código da aula eles estão trocados: `Girth` está no eixo x, mas o `xlab` diz "Volume". O R não avisa, porque rótulo é só texto, e o gráfico passa a dizer o contrário do que mostra.

## Mudando o tipo

O argumento `type` muda a forma de desenhar os mesmos dados:

```r
plot(trees$Girth, trees$Volume, main = "Árvores", col = "blue", type = "l",
     xlab = "Diâmetro (polegadas)", ylab = "Volume (pés cúbicos)")
```

![Os mesmos dados ligados por uma linha](img/cap12-linha.png)

| `type` | Desenha |
|--------|---------|
| `"p"` | pontos (o padrão) |
| `"l"` | linha |
| `"b"` | pontos e linha |
| `"h"` | linhas verticais, como barras finas |
| `"s"` | degraus |
| `"n"` | nada: só os eixos, para acrescentar o resto depois |

> 💡 A linha liga os pontos **na ordem em que estão na tabela**. Aqui funciona porque `trees` já vem ordenada pelo diâmetro; em dados fora de ordem, ela vira um rabisco. Use linha quando o eixo x tem uma sequência, como o tempo.

## Tremulação (`jitter`)

Quando valores se repetem, os pontos caem uns sobre os outros. `jitter()` soma um pequeno deslocamento sorteado, que diminui a sobreposição:

```r
set.seed(42)   # o deslocamento é sorteado: a semente deixa o gráfico reproduzível
plot(jitter(trees$Girth), trees$Volume, main = "Árvores", col = "blue", pch = 20,
     xlab = "Diâmetro (polegadas)", ylab = "Volume (pés cúbicos)")
```

![Dispersão com um pequeno deslocamento nos pontos](img/cap12-jitter.png)

Em `trees` quase não há diferença, porque nenhum ponto está exatamente sobre outro. O ganho aparece em dados com muitas repetições, como notas de 1 a 5. E use `jitter()` **só no gráfico**: ele altera os valores, então as contas continuam com os dados originais.

## Legenda com dimensão categórica

`col` aceita um **fator**: cada categoria recebe uma cor. Os dados agora são do `CO2`, que mede a absorção de gás carbônico em plantas resfriadas (`chilled`) e não resfriadas (`nonchilled`):

```r
plot(CO2$conc, CO2$uptake, pch = 20, col = CO2$Treatment,
     main = "Absorção de CO2", xlab = "Concentração de CO2 (mL/L)", ylab = "Absorção (µmol/m² s)")
legend("topleft", legend = levels(CO2$Treatment), col = seq_along(levels(CO2$Treatment)), pch = 20)
```

![Dispersão do CO2 com uma cor por tratamento e legenda](img/cap12-legenda.png)

No R base a legenda **não é automática**: sem o `legend()`, ninguém sabe o que cada cor significa. As cores seguem a ordem de `levels()`, por isso a legenda usa a mesma ordem.

Na aula, a legenda usa quadradinhos coloridos (`fill`) e o tamanho do texto (`cex`):

```r
legend("bottomright", legend = c("nonchilled", "chilled"), cex = 1, fill = c("black", "red"))
```

> ⚠️ Repare nas cores. Desde o R 4.0, a cor 2 da paleta padrão não é `"red"`, e sim um tom rosado (`palette()[2]` é `"#DF536B"`). Com `fill = c("black", "red")`, a legenda fica com um vermelho diferente do dos pontos. Usar os **números** da paleta, como `fill = 1:2`, garante que as cores sejam as mesmas. Na posição `"bottomright"`, a caixa também cobre um ponto em 1000; `"topleft"` fica livre.

| Argumento de `legend()` | Para quê |
|-------------------------|----------|
| `"topleft"`, `"bottomright"`… | onde a legenda fica |
| `legend` | os textos |
| `col` + `pch` | mostra o símbolo do ponto |
| `fill` | mostra um quadradinho cheio, bom para barras e pizzas |
| `cex` | tamanho: `1` é o normal, `0.8` é menor |

## Todas as combinações: `plot()` de uma tabela

Com a tabela inteira, o `plot()` desenha a dispersão de **cada par de colunas**, a chamada matriz de dispersão:

```r
plot(trees)
```

![Matriz de dispersão das três colunas de trees](img/cap12-matriz.png)

Cada quadro cruza a coluna da sua linha com a da sua coluna. É um jeito rápido de procurar relações numa base nova: diâmetro e volume formam quase uma reta; a altura se relaciona com os dois, mas com mais espalhamento.

## Dividindo a tela

`split.screen()` divide a área do gráfico, e `screen(n)` escolhe em que pedaço desenhar:

```r
# no RStudio, execute o bloco inteiro de uma vez (Ctrl+Shift+Enter)
split.screen(figs = c(2, 2))   # 2 linhas e 2 colunas
screen(1)
plot(trees$Girth, trees$Volume)
screen(2)
plot(trees$Girth, trees$Height)
screen(3)
plot(trees$Height, trees$Volume)
screen(4)
hist(trees$Volume)
close.screen(all = TRUE)       # desfaz a divisão
```

![Quatro gráficos de trees em uma grade de 2 por 2](img/cap12-split-screen.png)

O mesmo resultado sai com `par(mfrow = c(2, 2))`, que preenche os espaços na ordem, sem precisar do `screen()`:

```r
par(mfrow = c(2, 2))
plot(trees$Girth, trees$Volume)
plot(trees$Girth, trees$Height)
plot(trees$Height, trees$Volume)
hist(trees$Volume)
par(mfrow = c(1, 1))           # volta a um gráfico por vez
```

Os dois mudam a tela para os gráficos seguintes, por isso terminam desfazendo a divisão. O `split.screen()` serve quando a ordem de desenho é outra, ou para voltar a um pedaço já desenhado.

## Boxplot

O boxplot resume uma distribuição em cinco números: a caixa vai do 1º ao 3º quartil, a linha grossa é a mediana, e as hastes vão até o último valor que não é *outlier*. Os pontos soltos são os possíveis *outliers*.

```r
boxplot(trees$Volume, main = "Árvores", xlab = "Volume")
```

![Boxplot do volume com um outlier em 77](img/cap12-boxplot.png)

O ponto solto é a árvore com 77 pés cúbicos. Pela regra de 1,5 × IQR, o limite é 37,3 + 1,5 × (37,3 − 19,4) ≈ 64, e 77 passa dele. É o mesmo gráfico da questão 10 do [quiz de visualização](../../fundamentos/quiz_visualizacao_dashboards.md).

```r
# deitado
boxplot(trees$Volume, main = "Árvores", xlab = "Volume", col = "blue", horizontal = TRUE)
```

![O mesmo boxplot na horizontal, em azul](img/cap12-boxplot-horizontal.png)

```r
# sem desenhar os outliers
boxplot(trees$Volume, main = "Árvores", xlab = "Volume", col = "blue", outline = FALSE)
```

> 💡 `outline = FALSE` só **esconde** o ponto: ele continua nos dados e nas contas. Use para ver melhor a caixa, nunca para fingir que o *outlier* não existe. A aula escreve `outline = F`; prefira `FALSE`, porque `F` é uma variável comum, e alguém pode ter guardado outro valor nela.

### O entalhe (`notch`)

```r
boxplot(trees$Height, main = "Árvores", xlab = "Altura", col = "blue", notch = TRUE)
```

![Boxplot da altura com o entalhe em volta da mediana](img/cap12-boxplot-notch.png)

O entalhe é um intervalo de confiança da mediana: aqui, de 73,7 a 78,3 pés. Ele serve para **comparar** caixas: quando os entalhes de dois grupos não se sobrepõem, é um bom sinal de que as medianas são diferentes de verdade.

### Os números por trás da caixa

```r
boxplot.stats(trees$Height)
```

**Saída:**
```
$stats
[1] 63 72 76 80 87

$n
[1] 31

$conf
[1] 73.72979 78.27021

$out
numeric(0)
```

| Parte | O que é |
|-------|---------|
| `$stats` | os cinco números: fim da haste de baixo, 1º quartil, mediana, 3º quartil e fim da haste de cima |
| `$n` | quantos valores |
| `$conf` | os limites do entalhe |
| `$out` | os *outliers*; aqui, nenhum |

Para ler uma parte só, use `$`, como em `boxplot.stats(trees$Height)$stats`. Os quartis do boxplot são as *dobradiças* de Tukey e podem diferir um pouco dos de `quantile()`, que usa outra regra de cálculo.

### Várias caixas de uma vez

```r
boxplot(trees)
```

![Um boxplot para cada coluna de trees, na mesma escala](img/cap12-boxplot-trees.png)

Cada coluna vira uma caixa, todas no **mesmo eixo**. Funciona bem aqui, mas cuidado: diâmetro em polegadas, altura em pés e volume em pés cúbicos não são comparáveis. Para comparar grupos de verdade, use uma variável dividida por categoria, como em `boxplot(mpg ~ cyl, data = mtcars)`.

## Agregação e barras

A tabela `InsectSprays` tem 72 contagens de insetos (`count`), com 12 parcelas para cada um de seis inseticidas (`spray`, de A a F). Antes de desenhar, é preciso **somar** as contagens de cada inseticida:

```r
spray <- aggregate(. ~ spray, data = InsectSprays, sum)
spray
```

**Saída:**
```
  spray count
1     A   174
2     B   184
3     C    25
4     D    59
5     E    42
6     F   200
```

Leia `. ~ spray` como "todas as outras colunas, por spray". O terceiro argumento é a conta: `sum` soma, `mean` tira a média.

```r
# no RStudio, execute o bloco inteiro de uma vez (Ctrl+Shift+Enter)
barplot(spray$count, col = gray.colors(6), xlab = "Spray", ylab = "Total",
        names.arg = spray$spray)
box()
```

![Barras com o total de insetos por inseticida, em tons de cinza](img/cap12-barras.png)

- `names.arg` põe o nome embaixo de cada barra.
- `gray.colors(6)` gera seis tons de cinza.
- `box()` desenha uma moldura em volta do gráfico.
- Repare que a barra do F encosta no topo da moldura: o eixo termina exatamente no maior valor. `ylim = c(0, 220)` dá uma folga.

> 💡 Os tons de cinza aqui **não significam nada**: são só seis cores diferentes. Pelo *data-ink ratio* de Tufte, uma cor só bastaria, e o destaque ficaria para o que importa. Ordenar as barras com `order(spray$count)` também ajuda a achar o maior e o menor.

## Pizza

```r
pie(spray$count, labels = spray$spray, main = "Spray", col = c(1:6))
```

![Pizza com o total de insetos por inseticida](img/cap12-pizza.png)

Para trocar os rótulos ao redor por uma legenda, apague os rótulos com `labels = NA`:

```r
pie(spray$count, labels = NA, main = "Spray", col = c(1:6))
legend("bottomright", legend = spray$spray, cex = 1, fill = c(1:6))
```

![Pizza sem rótulos, com a legenda no canto](img/cap12-pizza-legenda.png)

Aqui as cores da legenda batem com as fatias, porque as duas usam os **números** 1 a 6 da paleta.

Compare com as barras: qual fatia é maior, a do C (3,7% do total) ou a do E (6,1%)? E entre A, B e F? Na pizza comparamos ângulos; nas barras, comprimentos, que lemos com bem mais precisão. A pizza serve para mostrar uma parte grande contra o resto, com poucas fatias.

## Resumo

| Quero… | Código |
|--------|--------|
| ver a distribuição | `hist(x)` |
| ver a distribuição suave | `plot(density(x))` |
| juntar as duas | `hist(x, freq = FALSE)` e `lines(density(x))` |
| ver a relação entre dois números | `plot(x, y)` |
| diminuir a sobreposição | `plot(jitter(x), y)` |
| colorir por categoria | `col = fator` e `legend()` |
| ver todas as relações de uma tabela | `plot(tabela)` |
| vários gráficos na mesma tela | `par(mfrow = c(2, 2))` ou `split.screen(c(2, 2))` |
| resumir uma distribuição | `boxplot(x)` e `boxplot.stats(x)` |
| comparar grupos | `boxplot(numero ~ grupo, data = tabela)` |
| somar por grupo | `aggregate(. ~ grupo, data = tabela, sum)` |
| comparar categorias | `barplot(valores, names.arg = nomes)` |
| mostrar partes de um todo | `pie(valores, labels = nomes)` |

| Argumento | Muda |
|-----------|------|
| `main`, `xlab`, `ylab` | título e rótulos dos eixos |
| `col` | cor |
| `pch` | símbolo do ponto |
| `type` | pontos, linha, os dois… |
| `lwd` | espessura da linha |
| `xlim`, `ylim` | limites dos eixos |
| `horizontal`, `outline`, `notch` | boxplot deitado, sem os pontos soltos, com entalhe |
| `cex` | tamanho do texto ou do símbolo |

**Anterior:** [Capítulo 11](11-limpeza-e-tratamento-de-dados.md) · **Próximo:** [Capítulo 13: `lattice`](13-graficos-lattice.md) · **Veja também:** [Capítulo 6: `ggplot2`](06-ggplot2.md) e [glossário de R](../glossario.md) · **Início:** [índice da trilha](../README.md)
