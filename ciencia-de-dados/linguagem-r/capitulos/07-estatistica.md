# Capítulo 7: estatística descritiva e inferencial

Foi para isso que o R nasceu. Quase tudo deste capítulo vem do pacote `stats`, que já está carregado: não precisa instalar nada.

> As saídas são **reais**, do R 4.6.2. Os dados são do `mtcars` (32 carros de 1974) e do `ToothGrowth` (crescimento dos dentes de porquinhos-da-índia com vitamina C), que vêm com o R.

## Descrever os dados

### Medidas de centro e de dispersão

```r
# consumo em milhas por galão
mpg <- mtcars$mpg
mean(mpg)
median(mpg)
```

**Saída:**
```
[1] 20.09062
[1] 19.2
```

```r
# dispersão: variância, desvio padrão, amplitude e intervalo interquartil
var(mpg)
sd(mpg)
range(mpg)
IQR(mpg)
```

**Saída:**
```
[1] 36.3241
[1] 6.026948
[1] 10.4 33.9
[1] 7.375
```

```r
# quantis: 25%, 50% e 75%, ou os que você pedir
quantile(mpg)
quantile(mpg, probs = c(0.1, 0.9))
```

**Saída:**
```
    0%    25%    50%    75%   100% 
10.400 15.425 19.200 22.800 33.900 
  10%   90% 
14.34 30.09 
```

```r
# summary() junta tudo de uma vez
summary(mpg)
```

**Saída:**
```
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  10.40   15.43   19.20   20.09   22.80   33.90 
```

```r
# coeficiente de variação: desvio em relação à média
round(sd(mpg) / mean(mpg) * 100, 1)
```

**Saída:**
```
[1] 30
```

```r
# o R não tem função de moda; uma forma simples
moda <- function(x) {
  contagem <- table(x)
  names(contagem)[contagem == max(contagem)]
}
moda(mtcars$cyl)
```

**Saída:**
```
[1] "8"
```

### Variáveis categóricas

```r
# frequência absoluta e relativa
table(mtcars$cyl)
prop.table(table(mtcars$cyl))
round(prop.table(table(mtcars$cyl)) * 100, 1)
```

**Saída:**
```
 4  6  8 
11  7 14 

      4       6       8 
0.34375 0.21875 0.43750 

   4    6    8 
34.4 21.9 43.8 
```

```r
# tabela cruzada: câmbio (am: 0 = automático, 1 = manual) por cilindros
tabela <- table(cambio = mtcars$am, cilindros = mtcars$cyl)
tabela
addmargins(tabela)
```

**Saída:**
```
      cilindros
cambio  4  6  8
     0  3  4 12
     1  8  3  2
      cilindros
cambio  4  6  8 Sum
   0    3  4 12  19
   1    8  3  2  13
   Sum 11  7 14  32
```

### Por grupo

```r
# média de consumo por número de cilindros
aggregate(mpg ~ cyl, data = mtcars, FUN = mean)
```

**Saída:**
```
  cyl      mpg
1   4 26.66364
2   6 19.74286
3   8 15.10000
```

```r
# várias medidas por grupo
aggregate(mpg ~ am, data = mtcars, FUN = function(x) c(media = mean(x), dp = sd(x)))
```

**Saída:**
```
  am mpg.media    mpg.dp
1  0 17.147368  3.833966
2  1 24.392308  6.166504
```

### Correlação

```r
# correlação de Pearson: de -1 a 1
cor(mtcars$wt, mtcars$mpg)
```

**Saída:**
```
[1] -0.8676594
```

```r
# matriz de correlação de algumas colunas
round(cor(mtcars[, c("mpg", "wt", "hp", "qsec")]), 2)
```

**Saída:**
```
       mpg    wt    hp  qsec
mpg   1.00 -0.87 -0.78  0.42
wt   -0.87  1.00  0.66 -0.17
hp   -0.78  0.66  1.00 -0.71
qsec  0.42 -0.17 -0.71  1.00
```

> ⚠️ Correlação mede **associação linear**, não causa. Carros mais pesados gastam mais, mas o peso pode estar só acompanhando o motor maior.

### Gráficos rápidos do R base

```r
# histograma: a forma da distribuição
hist(mpg, breaks = 8, col = "#cbb2f5", border = "white",
     main = "Consumo dos carros do mtcars", xlab = "Milhas por galão")
abline(v = mean(mpg), col = "#7e0090", lwd = 2)
```

![Gráfico gerado pelo código acima](img/cap07-histograma.png)

```r
# boxplot: mediana, quartis e valores fora da curva, por grupo
boxplot(mpg ~ cyl, data = mtcars, col = c("#f5f0fc", "#e2d4fb", "#cbb2f5"),
        main = "Consumo por número de cilindros", xlab = "Cilindros", ylab = "Milhas por galão")
```

![Gráfico gerado pelo código acima](img/cap07-boxplot.png)

## Probabilidade e distribuições

No R, cada distribuição tem quatro funções, com a mesma lógica de prefixo:

| Prefixo | O que devolve | Normal | Binomial |
|---------|---------------|--------|----------|
| `d` | densidade / probabilidade de um ponto | `dnorm()` | `dbinom()` |
| `p` | probabilidade acumulada (até o valor) | `pnorm()` | `pbinom()` |
| `q` | o valor para uma probabilidade (quantil) | `qnorm()` | `qbinom()` |
| `r` | sorteia valores aleatórios | `rnorm()` | `rbinom()` |

```r
# altura ~ Normal(média 165, desvio 7): chance de alguém ter até 172 cm
pnorm(172, mean = 165, sd = 7)
```

**Saída:**
```
[1] 0.8413447
```

```r
# chance de passar de 180 cm
1 - pnorm(180, mean = 165, sd = 7)
```

**Saída:**
```
[1] 0.01606229
```

```r
# a altura que separa os 5% mais altos
qnorm(0.95, mean = 165, sd = 7)
```

**Saída:**
```
[1] 176.514
```

```r
# o famoso 1,96 do intervalo de 95%
qnorm(0.975)
```

**Saída:**
```
[1] 1.959964
```

```r
# binomial: chance de exatamente 3 caras em 10 lançamentos
dbinom(3, size = 10, prob = 0.5)
```

**Saída:**
```
[1] 0.1171875
```

```r
# sorteios: set.seed() faz o "aleatório" se repetir igual
set.seed(123)
rnorm(5, mean = 165, sd = 7)
sample(1:60, 6)
```

**Saída:**
```
[1] 161.0767 163.3888 175.9110 165.4936 165.9050
[1] 52 14 54 25 26 27
```

```r
# amostra com reposição: simulando 1000 lançamentos de dado
set.seed(1)
lancamentos <- sample(1:6, 1000, replace = TRUE)
table(lancamentos)
```

**Saída:**
```
lancamentos
  1   2   3   4   5   6 
170 164 152 174 176 164 
```

## Inferência: testes de hipóteses

Todo teste segue o mesmo roteiro:

1. **H₀** (hipótese nula): "não há diferença / efeito".
2. **H₁** (alternativa): o que você quer mostrar.
3. Escolhe o nível de significância, em geral **α = 0,05**.
4. O teste devolve o **p-valor**: a chance de ver dados tão extremos quanto os seus **se H₀ fosse verdade**.
5. p-valor < α → rejeita H₀. p-valor ≥ α → não há evidência suficiente para rejeitar (o que é diferente de provar H₀).

### Teste t para uma média

```r
# a média de consumo é diferente de 20 mpg?
t.test(mtcars$mpg, mu = 20)
```

**Saída:**
```
	One Sample t-test

data:  mtcars$mpg
t = 0.08506, df = 31, p-value = 0.9328
alternative hypothesis: true mean is not equal to 20
95 percent confidence interval:
 17.91768 22.26357
sample estimates:
mean of x 
 20.09062 
```

O p-valor (0,93) é bem maior que 0,05: não há evidência de que a média seja diferente de 20. Repare no **intervalo de confiança de 95%**, que contém o 20.

### Teste t para duas médias

```r
# carros manuais (am = 1) gastam diferente dos automáticos (am = 0)?
t.test(mpg ~ am, data = mtcars)
```

**Saída:**
```
	Welch Two Sample t-test

data:  mpg by am
t = -3.7671, df = 18.332, p-value = 0.001374
alternative hypothesis: true difference in means between group 0 and group 1 is not equal to 0
95 percent confidence interval:
 -11.280194  -3.209684
sample estimates:
mean in group 0 mean in group 1 
       17.14737        24.39231 
```

Agora o p-valor é 0,0014: os manuais fazem, em média, cerca de 7 milhas por galão a mais, e a diferença dificilmente é acaso.

### Antes do teste t: a normalidade

```r
# Shapiro-Wilk: H0 = os dados vêm de uma distribuição normal
shapiro.test(mtcars$mpg)
```

**Saída:**
```
	Shapiro-Wilk normality test

data:  mtcars$mpg
W = 0.94756, p-value = 0.1229
```

```r
# sem normalidade, o teste de Wilcoxon (não paramétrico) é a alternativa
wilcox.test(mpg ~ am, data = mtcars, exact = FALSE)
```

**Saída:**
```
	Wilcoxon rank sum test with continuity correction

data:  mpg by am
W = 42, p-value = 0.001871
alternative hypothesis: true location shift is not equal to 0
```

### Teste t pareado

```r
# o mesmo indivíduo medido duas vezes: antes e depois
antes  <- c(72, 80, 65, 90, 77, 84, 69, 74)
depois <- c(70, 76, 66, 85, 72, 80, 68, 71)
t.test(antes, depois, paired = TRUE)
```

**Saída:**
```
	Paired t-test

data:  antes and depois
t = 3.8719, df = 7, p-value = 0.006116
alternative hypothesis: true mean difference is not equal to 0
95 percent confidence interval:
 1.119214 4.630786
sample estimates:
mean difference 
          2.875 
```

### Qui-quadrado: duas variáveis categóricas

```r
# o tipo de câmbio depende do número de cilindros?
chisq.test(table(mtcars$am, mtcars$cyl))
```

**Saída:**
```
	Pearson's Chi-squared test

data:  table(mtcars$am, mtcars$cyl)
X-squared = 8.7407, df = 2, p-value = 0.01265

Warning message:
In chisq.test(table(mtcars$am, mtcars$cyl)) :
  Chi-squared approximation may be incorrect
```

O aviso *"Chi-squared approximation may be incorrect"* aparece porque algumas casas da tabela têm menos de 5 carros. Com tabelas pequenas assim, use o teste exato de Fisher:

```r
fisher.test(table(mtcars$am, mtcars$cyl))
```

**Saída:**
```
	Fisher's Exact Test for Count Data

data:  table(mtcars$am, mtcars$cyl)
p-value = 0.009105
alternative hypothesis: two.sided
```

### Teste de correlação

```r
# a correlação entre peso e consumo é diferente de zero?
cor.test(mtcars$wt, mtcars$mpg)
```

**Saída:**
```
	Pearson's product-moment correlation

data:  mtcars$wt and mtcars$mpg
t = -9.559, df = 30, p-value = 1.294e-10
alternative hypothesis: true correlation is not equal to 0
95 percent confidence interval:
 -0.9338264 -0.7440872
sample estimates:
       cor 
-0.8676594 
```

### ANOVA: mais de dois grupos

```r
# o comprimento do dente muda com a dose de vitamina C (0,5, 1 e 2 mg)?
dentes <- ToothGrowth
dentes$dose <- factor(dentes$dose)
modelo_anova <- aov(len ~ dose, data = dentes)
summary(modelo_anova)
```

**Saída:**
```
            Df Sum Sq Mean Sq F value   Pr(>F)    
dose         2   2426    1213   67.42 9.53e-16 ***
Residuals   57   1026      18                     
---
Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1
```

```r
# quais pares de doses diferem? Tukey compara todos os pares
TukeyHSD(modelo_anova)
```

**Saída:**
```
  Tukey multiple comparisons of means
    95% family-wise confidence level

Fit: aov(formula = len ~ dose, data = dentes)

$dose
        diff       lwr       upr    p adj
1-0.5  9.130  5.901805 12.358195 0.00e+00
2-0.5 15.495 12.266805 18.723195 0.00e+00
2-1    6.365  3.136805  9.593195 4.25e-05
```

## Regressão linear simples

```r
# consumo explicado pelo peso (wt, em milhares de libras)
modelo <- lm(mpg ~ wt, data = mtcars)
coef(modelo)
```

**Saída:**
```
(Intercept)          wt 
  37.285126   -5.344472 
```

A cada 1.000 libras a mais, o consumo cai cerca de 5,3 milhas por galão.

```r
# o resumo completo: coeficientes, p-valores e R²
summary(modelo)
```

**Saída:**
```
Call:
lm(formula = mpg ~ wt, data = mtcars)

Residuals:
    Min      1Q  Median      3Q     Max 
-4.5432 -2.3647 -0.1252  1.4096  6.8727 

Coefficients:
            Estimate Std. Error t value Pr(>|t|)    
(Intercept)  37.2851     1.8776  19.858  < 2e-16 ***
wt           -5.3445     0.5591  -9.559 1.29e-10 ***
---
Signif. codes:  0 ‘***’ 0.001 ‘**’ 0.01 ‘*’ 0.05 ‘.’ 0.1 ‘ ’ 1

Residual standard error: 3.046 on 30 degrees of freedom
Multiple R-squared:  0.7528,	Adjusted R-squared:  0.7446 
F-statistic: 91.38 on 1 and 30 DF,  p-value: 1.294e-10
```

```r
# prever o consumo de carros com 2,5 e 3,5 mil libras
predict(modelo, newdata = data.frame(wt = c(2.5, 3.5)))
```

**Saída:**
```
       1        2 
23.92395 18.57948 
```

```r
# os pontos e a reta ajustada
plot(mpg ~ wt, data = mtcars, pch = 19, col = "#6c44c3",
     main = "Consumo × peso", xlab = "Peso (mil libras)", ylab = "Milhas por galão")
abline(modelo, col = "#b41a6c", lwd = 2)
```

![Gráfico gerado pelo código acima](img/cap07-regressao.png)

O capítulo 8 vai além: vários preditores, classificação e como avaliar um modelo com dados que ele nunca viu.

## Qual teste usar

| Pergunta | Dados | Teste |
|----------|-------|-------|
| A média é igual a um valor? | 1 grupo numérico | `t.test(x, mu = valor)` |
| Duas médias são iguais? | 2 grupos independentes | `t.test(y ~ grupo)` ou `wilcox.test()` |
| Mudou do antes para o depois? | mesmas pessoas, 2 medidas | `t.test(antes, depois, paired = TRUE)` |
| Três ou mais médias são iguais? | 3+ grupos | `aov()` + `TukeyHSD()` ou `kruskal.test()` |
| Duas categorias estão associadas? | tabela de contagens | `chisq.test()` ou `fisher.test()` |
| Duas variáveis numéricas andam juntas? | 2 colunas numéricas | `cor.test()` |
| Os dados são normais? | 1 coluna numérica | `shapiro.test()` |

**Anterior:** [Capítulo 6](06-ggplot2.md) · **Próximo:** [Capítulo 8: modelos com tidymodels](08-modelos-tidymodels.md)
