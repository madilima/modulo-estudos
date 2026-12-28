# Capítulo 13: gráficos condicionais com o lattice

O `lattice` é outro sistema de gráficos do R. O ponto forte dele é o **gráfico condicional**: o mesmo gráfico repetido em painéis, um para cada grupo, todos na mesma escala. Ele já vem com o R, então basta carregar:

```r
library(lattice)
```

> Resumo da aula "Lattice" da Formação Cientista de Dados (prof. Fernando Amaral). As saídas e os gráficos são **reais**, do R 4.6.2 com `lattice` 0.23. O script completo está em [`exemplos/graficos-lattice.R`](../exemplos/graficos-lattice.R).
>
> **Em Python:** as mesmas bases estão nos notebooks de [histograma por grupo](../../python-para-dados/visualizacao/Histograma_por_grupo_seaborn.ipynb) e [dispersão com seaborn](../../python-para-dados/visualizacao/Dispersao_seaborn.ipynb).

## A fórmula

Quase tudo no `lattice` usa uma fórmula:

```
y ~ x | grupo
```

Leia "**y** em função de **x**, separado por **grupo**". O que vem antes do `~` vai para o eixo vertical, e o que vem depois do `|` vira um painel por valor. No histograma não existe y, e a fórmula começa direto no til: `~ x | grupo`.

## Boxplot

```r
bwplot(trees$Volume)
bwplot(trees$Volume, main = "Árvores", xlab = "Volume")
```

![Boxplot do volume das árvores feito com o lattice](img/cap13-boxplot.png)

`bwplot` vem de *box-and-whisker plot* (caixa e bigodes). Duas diferenças para o `boxplot()` do [capítulo 12](12-graficos-basicos-r-base.md): ele já sai deitado, e a mediana é um **ponto**, não uma linha.

## Histograma

```r
histogram(trees$Volume, main = "Árvores", xlab = "Volume", aspect = 1,
          type = "percent", nint = 20)
```

![Histograma do volume com 20 faixas, em porcentagem](img/cap13-histograma.png)

| Argumento | O que faz |
|-----------|-----------|
| `aspect` | proporção entre altura e largura do painel; `1` deixa quadrado |
| `nint` | número de faixas (intervalos) |
| `type` | o que o eixo y mostra: `"percent"` (porcentagem), `"count"` (contagem) ou `"density"` (densidade) |

Aqui `nint = 20` gera mesmo 20 faixas, diferente do `breaks` do `hist()`, que é só uma sugestão. Para 31 árvores é faixa demais: sobram buracos no gráfico.

## Histograma condicional

`chickwts` traz o peso de 71 pintinhos, em gramas, e a alimentação que cada um recebeu:

```r
head(chickwts, 3)
histogram(chickwts$weight)   # todos juntos
```

**Saída:**
```
  weight      feed
1    179 horsebean
2    160 horsebean
3    136 horsebean
```

A aula agrega os dados com a soma:

```r
aggregate(chickwts$weight, by = list(chickwts$feed), FUN = sum)
```

**Saída:**
```
    Group.1    x
1    casein 3883
2 horsebean 1602
3   linseed 2625
4  meatmeal 3046
5   soybean 3450
6 sunflower 3947
```

> ⚠️ **Soma ou média?** Os grupos têm tamanhos diferentes (de 10 a 14 pintinhos), e a soma cresce com a quantidade. Pela soma, `soybean` (3450) ganha de `meatmeal` (3046), mas só porque tem 14 pintinhos contra 11. Para comparar alimentações, use a média:

```r
aggregate(weight ~ feed, data = chickwts, FUN = mean)
```

**Saída:**
```
       feed   weight
1    casein 323.5833
2 horsebean 160.2000
3   linseed 218.7500
4  meatmeal 276.9091
5   soybean 246.4286
6 sunflower 328.9167
```

Agora a ordem se inverte: `meatmeal` (277 g) fica na frente de `soybean` (246 g). O histograma condicional mostra a distribuição inteira de cada grupo:

```r
histogram(~ weight | feed, data = chickwts)
```

![Seis histogramas do peso, um para cada alimentação](img/cap13-histograma-condicional.png)

Como os painéis têm a mesma escala, dá para comparar direto: `horsebean` fica todo à esquerda (pintinhos leves), e `casein` e `sunflower`, à direita. O `lattice` preenche os painéis **de baixo para cima**; com `as.table = TRUE`, ele começa pelo alto.

## Dispersão condicional

`CO2` mede a absorção de CO2 (`uptake`) em várias concentrações (`conc`). São **12 plantas**: seis de Quebec e seis do Mississippi (`Type`). Em cada local, três foram refrigeradas durante a noite e três não (`Treatment`).

```r
# como na aula
xyplot(CO2$conc ~ CO2$uptake)
xyplot(CO2$conc ~ CO2$uptake | CO2$Type)        # por origem
xyplot(CO2$conc ~ CO2$uptake | CO2$Treatment)   # refrigerada ou não
```

![Concentração por absorção, com um painel por origem](img/cap13-dispersao-origem.png)

> 💡 **Qual vai em cada eixo?** Na fórmula, o y vem primeiro, então a aula põe a concentração na vertical. O costume é o contrário: a concentração foi **escolhida** no experimento (eixo x), e a absorção é o **resultado** (eixo y). Repare também que o `plot(x, y)` do R base usa a ordem inversa da fórmula.

Com a resposta no eixo y e `data = CO2`, que dispensa repetir `CO2$`, dá para cruzar as duas condições com `*`:

```r
xyplot(uptake ~ conc | Type * Treatment, data = CO2,
       xlab = "Concentração de CO2 (mL/L)", ylab = "Absorção (µmol/m² s)")
```

![Quatro painéis cruzando origem e refrigeração](img/cap13-dispersao-condicoes.png)

A absorção sobe rápido e depois estabiliza. Para comparar os tratamentos no **mesmo** painel, use `groups`, que separa por cor, e `auto.key = TRUE`, que cria a legenda:

```r
xyplot(uptake ~ conc | Type, groups = Treatment, data = CO2, auto.key = TRUE,
       xlab = "Concentração de CO2 (mL/L)", ylab = "Absorção (µmol/m² s)")
```

![Absorção por concentração, com os tratamentos em cores](img/cap13-dispersao-grupos.png)

Agora a história aparece: refrigerar quase não muda as plantas de Quebec (média de 35,3 para 31,8), mas derruba as do Mississippi (de 26,0 para 15,8).

## Câncer de esôfago

> 📌 O print da aula termina no título desta parte. O código abaixo é um exemplo meu com a mesma base, não o da aula.

`esoph` vem de um estudo na França: casos (`ncases`) e controles (`ncontrols`) por faixa de idade, de álcool (`alcgp`) e de tabaco (`tobgp`) por dia.

```r
casos <- aggregate(cbind(ncases, ncontrols) ~ alcgp + tobgp, data = esoph, FUN = sum)
casos$proporcao <- casos$ncases / (casos$ncases + casos$ncontrols)

barchart(proporcao ~ alcgp | tobgp, data = casos, ylim = c(0, 1),
         xlab = "Álcool por dia", ylab = "Proporção de casos")
```

![Proporção de casos por consumo de álcool, com um painel por consumo de tabaco](img/cap13-esofago.png)

Nos quatro painéis de tabaco, a proporção de casos cresce com o álcool.

> ⚠️ Essa proporção **não é o risco** de ter a doença. É um estudo de caso-controle: os pesquisadores escolheram quantos doentes e quantos saudáveis entrariam. Ela serve para comparar os grupos entre si. E, como a idade ficou de fora da conta, parte da diferença pode vir dela.

## O gráfico não apareceu?

As funções do `lattice` não desenham: elas **devolvem um objeto**, que o console imprime sozinho. Dentro de um laço, de uma função ou de um script rodado com `source()`, é preciso pedir com `print()`:

```r
for (coluna in names(trees)) {
  print(histogram(trees[[coluna]], xlab = coluna))
}
```

Pelo mesmo motivo, `par(mfrow = ...)` não funciona com o `lattice`.

## Resumo

| Quero… | R base | lattice |
|--------|--------|---------|
| boxplot | `boxplot(x)` | `bwplot(x)` |
| histograma | `hist(x)` | `histogram(x)` |
| dispersão | `plot(x, y)` | `xyplot(y ~ x)` |
| barras | `barplot(x)` | `barchart(y ~ x)` |
| um painel por grupo | montar à mão com `par(mfrow)` | `~ x \| grupo` |
| cores por grupo | `col = grupo` e `legend()` | `groups = grupo, auto.key = TRUE` |

No [`ggplot2`](06-ggplot2.md), os painéis são feitos com `facet_wrap(~ grupo)`.

**Anterior:** [Capítulo 12](12-graficos-basicos-r-base.md) · **Pratique:** [Lista 03: análise exploratória](../exercicios/lista-03-diarias-enunciado.md) · **Início:** [índice da trilha](../README.md)
