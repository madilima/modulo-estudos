# Capítulo 8: modelos com `tidymodels`

O capítulo 7 ajustou uma reta com `lm()`. Aqui o objetivo muda: **prever** bem dados que o modelo nunca viu. O `tidymodels` organiza esse trabalho em etapas com a mesma cara para qualquer algoritmo.

> As saídas são **reais**, do R 4.6.2 com `tidymodels` 1. Como alguns passos sorteiam linhas, todo bloco usa `set.seed()` para o resultado se repetir.

| Etapa | Pacote | Função principal |
|-------|--------|------------------|
| separar treino e teste | `rsample` | `initial_split()`, `vfold_cv()` |
| preparar as variáveis | `recipes` | `recipe()`, `step_*()` |
| escolher o modelo | `parsnip` | `linear_reg()`, `logistic_reg()`, `decision_tree()` |
| juntar receita e modelo | `workflows` | `workflow()` |
| medir o desempenho | `yardstick` | `metrics()`, `rmse()`, `accuracy()`, `roc_auc()` |
| tabela de resultados | `broom` | `tidy()`, `glance()` |

```r
# um library() carrega todos os pacotes da família
suppressPackageStartupMessages(library(tidymodels))
tidymodels_prefer()   # em conflito de nomes, prefere as funções do tidymodels
```

## Regressão: prever o preço de casas

Os dados `ames` (pacote `modeldata`) têm 2.930 casas vendidas em Ames, Iowa, com 74 colunas.

```r
# poucas colunas para começar
casas <- ames |>
  select(Sale_Price, Gr_Liv_Area, Year_Built, Overall_Cond, Neighborhood, Garage_Cars) |>
  mutate(Sale_Price = log10(Sale_Price))   # preço em escala log: a distribuição fica simétrica
glimpse(casas)
```

**Saída:**
```
Rows: 2,930
Columns: 6
$ Sale_Price   <dbl> 5.332438, 5.021189, 5.235528, 5.387390, 5.278525, 5.29114…
$ Gr_Liv_Area  <int> 1656, 896, 1329, 2110, 1629, 1604, 1338, 1280, 1616, 1804…
$ Year_Built   <int> 1960, 1961, 1958, 1968, 1997, 1998, 2001, 1992, 1995, 199…
$ Overall_Cond <fct> Average, Above_Average, Above_Average, Average, Average, …
$ Neighborhood <fct> North_Ames, North_Ames, North_Ames, North_Ames, Gilbert, …
$ Garage_Cars  <dbl> 2, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 2, 3, 2, …
```

### 1. Separar treino e teste

```r
# 75% para treinar e 25% guardados para a prova final
set.seed(2026)
divisao <- initial_split(casas, prop = 0.75, strata = Sale_Price)
treino <- training(divisao)
teste  <- testing(divisao)
c(treino = nrow(treino), teste = nrow(teste))
```

**Saída:**
```
treino  teste 
  2197    733 
```

> ⚠️ O conjunto de **teste** só é usado **uma vez**, no fim. Se você olhar para ele enquanto ajusta o modelo, a nota final fica otimista demais.

### 2. A receita: como preparar as variáveis

```r
# cada step é uma transformação, aprendida só com o treino
receita <- recipe(Sale_Price ~ ., data = treino) |>
  step_log(Gr_Liv_Area, base = 10) |>
  step_other(Neighborhood, threshold = 0.02) |>   # bairros raros viram "other"
  step_dummy(all_nominal_predictors()) |>          # categorias viram colunas 0/1
  step_zv(all_predictors())                        # remove colunas sem variação
tidy(receita)
```

**Saída:**
```
# A tibble: 4 × 6
  number operation type  trained skip  id         
   <int> <chr>     <chr> <lgl>   <lgl> <chr>      
1      1 step      log   FALSE   FALSE log_obi9H  
2      2 step      other FALSE   FALSE other_CAxmX
3      3 step      dummy FALSE   FALSE dummy_baqHs
4      4 step      zv    FALSE   FALSE zv_fBHO4   
```

### 3. O modelo e o workflow

```r
# o tipo do modelo e o "motor" que faz a conta
modelo_linear <- linear_reg() |> set_engine("lm")

fluxo <- workflow() |>
  add_recipe(receita) |>
  add_model(modelo_linear)

ajuste <- fit(fluxo, data = treino)
```

```r
# os coeficientes em formato de tabela (broom::tidy)
ajuste |>
  extract_fit_parsnip() |>
  tidy() |>
  filter(term %in% c("(Intercept)", "Gr_Liv_Area", "Year_Built", "Garage_Cars"))
```

**Saída:**
```
# A tibble: 4 × 5
  term        estimate std.error statistic   p.value
  <chr>          <dbl>     <dbl>     <dbl>     <dbl>
1 (Intercept) -1.24     0.229        -5.42 6.77e-  8
2 Gr_Liv_Area  0.608    0.0142       42.8  2.89e-290
3 Year_Built   0.00217  0.000113     19.3  2.18e- 76
4 Garage_Cars  0.0411   0.00289      14.2  5.35e- 44
```

### 4. Avaliar no teste

```r
# previsões para as casas do teste
previsoes <- predict(ajuste, teste) |>
  bind_cols(teste |> select(Sale_Price))
head(previsoes)
```

**Saída:**
```
# A tibble: 6 × 2
  .pred Sale_Price
  <dbl>      <dbl>
1  5.05       5.02
2  5.31       5.39
3  5.28       5.33
4  5.30       5.28
5  5.23       5.27
6  5.00       5.15
```

```r
# RMSE (erro típico), R² e MAE
metrics(previsoes, truth = Sale_Price, estimate = .pred)
```

**Saída:**
```
# A tibble: 3 × 3
  .metric .estimator .estimate
  <chr>   <chr>          <dbl>
1 rmse    standard      0.0795
2 rsq     standard      0.800 
3 mae     standard      0.0545
```

Em escala log10, um RMSE de 0,08 quer dizer que o preço previsto costuma errar por um fator de cerca de 10^0,08 ≈ 1,20, ou seja, uns 20% para cima ou para baixo. O R² de 0,80 diz que o modelo explica 80% da variação dos preços.

### Validação cruzada

Testar uma vez só depende da sorte da divisão. A **validação cruzada** divide o treino em *k* partes, treina em *k − 1* e avalia na que sobrou, *k* vezes.

```r
# 5 dobras; o modelo é ajustado 5 vezes
set.seed(2026)
dobras <- vfold_cv(treino, v = 5, strata = Sale_Price)
resultado_cv <- fit_resamples(fluxo, resamples = dobras)
collect_metrics(resultado_cv)
```

**Saída:**
```
# A tibble: 2 × 6
  .metric .estimator   mean     n std_err .config        
  <chr>   <chr>       <dbl> <int>   <dbl> <chr>          
1 rmse    standard   0.0762     5 0.00193 pre0_mod0_post0
2 rsq     standard   0.814      5 0.00758 pre0_mod0_post0
```

### Comparando com outro algoritmo

```r
# trocar o modelo não muda o resto do código
arvore <- decision_tree(tree_depth = 6) |> set_engine("rpart") |> set_mode("regression")

set.seed(2026)
fluxo |>
  update_model(arvore) |>
  fit_resamples(resamples = dobras) |>
  collect_metrics()
```

**Saída:**
```
# A tibble: 2 × 6
  .metric .estimator  mean     n std_err .config        
  <chr>   <chr>      <dbl> <int>   <dbl> <chr>          
1 rmse    standard   0.101     5 0.00295 pre0_mod0_post0
2 rsq     standard   0.675     5 0.0142  pre0_mod0_post0
```

A árvore erra mais que a regressão linear nestes dados (RMSE maior, R² menor): mais complexo não quer dizer melhor.

## Classificação: prever o sexo de pinguins

Os dados `penguins` têm medidas de 344 pinguins de três espécies.

> ⚠️ Desde o R 4.5, o pacote `datasets` também traz um `penguins`, com nomes de colunas diferentes. Com dois objetos de mesmo nome, diga de qual pacote é o seu: `modeldata::penguins`.

```r
# 11 pinguins sem sexo registrado saem da análise
pinguins <- modeldata::penguins |>
  filter(!is.na(sex)) |>
  select(sex, species, bill_length_mm, bill_depth_mm, flipper_length_mm, body_mass_g)
count(pinguins, sex)
```

**Saída:**
```
# A tibble: 2 × 2
  sex        n
  <fct>  <int>
1 female   165
2 male     168
```

```r
set.seed(42)
divisao_p <- initial_split(pinguins, prop = 0.75, strata = sex)
treino_p <- training(divisao_p)
teste_p  <- testing(divisao_p)

receita_p <- recipe(sex ~ ., data = treino_p) |>
  step_dummy(species) |>
  step_normalize(all_numeric_predictors())   # média 0 e desvio 1: as variáveis ficam comparáveis

fluxo_p <- workflow() |>
  add_recipe(receita_p) |>
  add_model(logistic_reg() |> set_engine("glm"))

ajuste_p <- fit(fluxo_p, data = treino_p)
```

```r
# a classe prevista e a probabilidade de cada classe
previsoes_p <- bind_cols(
  teste_p |> select(sex),
  predict(ajuste_p, teste_p),
  predict(ajuste_p, teste_p, type = "prob")
)
head(previsoes_p)
```

**Saída:**
```
# A tibble: 6 × 4
  sex    .pred_class .pred_female .pred_male
  <fct>  <fct>              <dbl>      <dbl>
1 male   male             0.00544     0.995 
2 female female           0.506       0.494 
3 female female           0.987       0.0129
4 male   male             0.374       0.626 
5 female female           0.618       0.382 
6 female female           0.915       0.0855
```

```r
# matriz de confusão: linhas = previsto, colunas = verdade
conf_mat(previsoes_p, truth = sex, estimate = .pred_class)
```

**Saída:**
```
          Truth
Prediction female male
    female     40    3
    male        2   39
```

```r
# acurácia, sensibilidade e especificidade
medidas <- metric_set(accuracy, sens, spec)
medidas(previsoes_p, truth = sex, estimate = .pred_class)
```

**Saída:**
```
# A tibble: 3 × 3
  .metric  .estimator .estimate
  <chr>    <chr>          <dbl>
1 accuracy binary         0.940
2 sens     binary         0.952
3 spec     binary         0.929
```

```r
# área sob a curva ROC: 0,5 é chute; 1 é perfeito
roc_auc(previsoes_p, truth = sex, .pred_female)
```

**Saída:**
```
# A tibble: 1 × 3
  .metric .estimator .estimate
  <chr>   <chr>          <dbl>
1 roc_auc binary         0.988
```

```r
# a curva ROC
previsoes_p |>
  roc_curve(truth = sex, .pred_female) |>
  autoplot()
```

![Gráfico gerado pelo código acima](img/cap08-roc.png)

## Métricas: qual usar

| Tipo | Métrica | Lê-se como |
|------|---------|------------|
| regressão | `rmse()` | erro típico, na unidade da variável (menor é melhor) |
| regressão | `mae()` | erro médio absoluto (menos sensível a erros grandes) |
| regressão | `rsq()` | quanto da variação o modelo explica (0 a 1) |
| classificação | `accuracy()` | proporção de acertos (enganosa com classes desbalanceadas) |
| classificação | `sens()` / `spec()` | acerto entre os positivos / entre os negativos |
| classificação | `roc_auc()` | separa bem as classes, em qualquer ponto de corte? |
| classificação | `f_meas()` | equilíbrio entre precisão e sensibilidade |

## Próximos passos

- **Ajuste de hiperparâmetros:** `tune()` no lugar de um valor, e `tune_grid()` testa as combinações com validação cruzada.
- **Outros modelos:** `rand_forest()` (motor `ranger`), `boost_tree()` (motor `xgboost`), `nearest_neighbor()`. É só instalar o motor e trocar a linha do modelo.
- **Leitura:** *Tidy Modeling with R*, gratuito em <https://www.tmwr.org/>.

## Resumo

- Separe treino e teste **antes** de tudo, e use o teste uma vez só.
- A receita (`recipes`) prepara as variáveis; o modelo (`parsnip`) é trocável; o `workflow` junta os dois.
- Avalie com validação cruzada (`vfold_cv` + `fit_resamples`) para escolher entre modelos.
- Regressão: RMSE e R². Classificação: matriz de confusão, sensibilidade, especificidade e AUC.

**Anterior:** [Capítulo 7](07-estatistica.md) · **Próximo:** [Capítulo 9: relatórios com R Markdown e Quarto](09-relatorios-rmarkdown-quarto.md)
