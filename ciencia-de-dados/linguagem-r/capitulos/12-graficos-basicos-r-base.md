# Capítulo 12: gráficos básicos com o R base

O R já vem com funções de gráfico: `hist()`, `plot()`, `lines()`, `legend()`. Não precisa instalar nada, e uma linha basta para **olhar os dados** durante a análise. Para gráficos de apresentação, o [`ggplot2`](06-ggplot2.md) costuma ser mais prático.

> Resumo da aula "Gráficos Básicos" da Formação Cientista de Dados (prof. Fernando Amaral). As saídas e os gráficos são **reais**, do R 4.6.2. O script completo está em [`exemplos/graficos-basicos.R`](../exemplos/graficos-basicos.R).
>
> **Para praticar:** no jogo [Ateliê R](../../../jogos/atelie-r/README.md), você escreve estes comandos no navegador e vê o gráfico na hora.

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

## Resumo

| Quero… | Código |
|--------|--------|
| ver a distribuição | `hist(x)` |
| ver a distribuição suave | `plot(density(x))` |
| juntar as duas | `hist(x, freq = FALSE)` e `lines(density(x))` |
| ver a relação entre dois números | `plot(x, y)` |
| diminuir a sobreposição | `plot(jitter(x), y)` |
| colorir por categoria | `col = fator` e `legend()` |

| Argumento | Muda |
|-----------|------|
| `main`, `xlab`, `ylab` | título e rótulos dos eixos |
| `col` | cor |
| `pch` | símbolo do ponto |
| `type` | pontos, linha, os dois… |
| `lwd` | espessura da linha |
| `xlim`, `ylim` | limites dos eixos |

**Anterior:** [Capítulo 11](11-limpeza-e-tratamento-de-dados.md) · **Veja também:** [Capítulo 6: `ggplot2`](06-ggplot2.md) · **Início:** [índice da trilha](../README.md)
