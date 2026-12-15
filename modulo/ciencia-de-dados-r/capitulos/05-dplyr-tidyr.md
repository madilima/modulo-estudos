# Capítulo 5: manipulação de dados com `dplyr` e `tidyr`

A maior parte do tempo de uma análise vai para **arrumar os dados**: filtrar, criar colunas, agrupar, juntar tabelas e mudar o formato. O `dplyr` e o `tidyr` fazem isso com verbos que se leem quase como uma frase.

> As saídas são **reais**, do R 4.6.2 com `dplyr` 1.1 e `tidyr` 1.3. Os dados são as vendas de três lojas no 1º trimestre, em [`dados/vendas.csv`](../dados/vendas.csv), e o cadastro das lojas, em [`dados/lojas.csv`](../dados/lojas.csv).

```r
# carregando os pacotes e os dados
suppressPackageStartupMessages({
  library(readr)
  library(dplyr)
  library(tidyr)
  library(stringr)
  library(lubridate)
})
vendas <- read_csv("../dados/vendas.csv", show_col_types = FALSE)
lojas  <- read_csv("../dados/lojas.csv", show_col_types = FALSE)
glimpse(vendas)
```

**Saída:**
```
Rows: 20
Columns: 6
$ data           <date> 2026-01-05, 2026-01-05, 2026-01-08, 2026-01-12, 2026-0…
$ loja           <chr> "Centro", "Centro", "Zona Sul", "Zona Sul", "Centro", "…
$ produto        <chr> "Café 500g", "Leite 1L", "Café 500g", "Queijo 400g", "P…
$ categoria      <chr> "Mercearia", "Laticínios", "Mercearia", "Laticínios", "…
$ quantidade     <dbl> 12, 30, 8, 5, 20, 25, 10, 7, 18, 40, 15, NA, 4, 35, 9, …
$ preco_unitario <dbl> 18.90, 5.49, 18.90, 32.00, 9.99, 5.49, 19.50, 32.00, 9.…
```

## Os cinco verbos principais

| Verbo | O que faz | Em SQL |
|-------|-----------|--------|
| `filter()` | escolhe **linhas** por uma condição | `WHERE` |
| `select()` | escolhe **colunas** | `SELECT` |
| `mutate()` | cria ou altera colunas | `SELECT ... AS` |
| `arrange()` | ordena | `ORDER BY` |
| `summarise()` | resume várias linhas em uma | `SUM`, `AVG`… |

E o `group_by()`, que faz os verbos acima trabalharem **por grupo** (`GROUP BY`).

### filter

```r
# só as vendas da loja Centro
vendas |> filter(loja == "Centro")
```

**Saída:**
```
# A tibble: 8 × 6
  data       loja   produto      categoria  quantidade preco_unitario
  <date>     <chr>  <chr>        <chr>           <dbl>          <dbl>
1 2026-01-05 Centro Café 500g    Mercearia          12          18.9 
2 2026-01-05 Centro Leite 1L     Laticínios         30           5.49
3 2026-01-15 Centro Pão de forma Padaria            20           9.99
4 2026-02-02 Centro Queijo 400g  Laticínios          7          32   
5 2026-02-14 Centro Café 500g    Mercearia          15          19.5 
6 2026-03-02 Centro Biscoito     Mercearia          35           4.25
7 2026-03-16 Centro Leite 1L     Laticínios         28           5.79
8 2026-03-30 Centro Queijo 400g  Laticínios          6          33.5 
```

```r
# várias condições: vírgula é "e"; | é "ou"
vendas |> filter(categoria == "Laticínios", quantidade >= 20)
```

**Saída:**
```
# A tibble: 3 × 6
  data       loja       produto  categoria  quantidade preco_unitario
  <date>     <chr>      <chr>    <chr>           <dbl>          <dbl>
1 2026-01-05 Centro     Leite 1L Laticínios         30           5.49
2 2026-01-20 Zona Norte Leite 1L Laticínios         25           5.49
3 2026-03-16 Centro     Leite 1L Laticínios         28           5.79
```

```r
# %in% para uma lista de valores; between() para faixas
vendas |> filter(produto %in% c("Queijo 400g", "Biscoito"), between(quantidade, 5, 7))
```

**Saída:**
```
# A tibble: 3 × 6
  data       loja     produto     categoria  quantidade preco_unitario
  <date>     <chr>    <chr>       <chr>           <dbl>          <dbl>
1 2026-01-12 Zona Sul Queijo 400g Laticínios          5           32  
2 2026-02-02 Centro   Queijo 400g Laticínios          7           32  
3 2026-03-30 Centro   Queijo 400g Laticínios          6           33.5
```

```r
# linhas com ausente em uma coluna
vendas |> filter(is.na(quantidade))
```

**Saída:**
```
# A tibble: 1 × 6
  data       loja     produto  categoria  quantidade preco_unitario
  <date>     <chr>    <chr>    <chr>           <dbl>          <dbl>
1 2026-02-17 Zona Sul Leite 1L Laticínios         NA           5.49
```

### select

```r
# escolher, renomear e reordenar colunas
vendas |> select(data, produto, qtd = quantidade) |> head(3)
```

**Saída:**
```
# A tibble: 3 × 3
  data       produto     qtd
  <date>     <chr>     <dbl>
1 2026-01-05 Café 500g    12
2 2026-01-05 Leite 1L     30
3 2026-01-08 Café 500g     8
```

```r
# tirar colunas e escolher por padrão no nome
vendas |> select(-categoria, -loja) |> head(2)
vendas |> select(starts_with("p")) |> head(2)
```

**Saída:**
```
# A tibble: 2 × 4
  data       produto   quantidade preco_unitario
  <date>     <chr>          <dbl>          <dbl>
1 2026-01-05 Café 500g         12          18.9 
2 2026-01-05 Leite 1L          30           5.49
# A tibble: 2 × 2
  produto   preco_unitario
  <chr>              <dbl>
1 Café 500g          18.9 
2 Leite 1L            5.49
```

### mutate

```r
# colunas novas a partir das existentes
vendas |>
  mutate(receita = quantidade * preco_unitario,
         mes = month(data, label = TRUE, abbr = FALSE, locale = "pt_BR.UTF-8")) |>
  select(data, mes, produto, receita) |>
  head(4)
```

**Saída:**
```
# A tibble: 4 × 4
  data       mes     produto     receita
  <date>     <ord>   <chr>         <dbl>
1 2026-01-05 janeiro Café 500g      227.
2 2026-01-05 janeiro Leite 1L       165.
3 2026-01-08 janeiro Café 500g      151.
4 2026-01-12 janeiro Queijo 400g    160 
```

```r
# if_else para duas saídas; case_when para várias
vendas |>
  mutate(porte = case_when(
    quantidade >= 25 ~ "grande",
    quantidade >= 10 ~ "média",
    .default = "pequena"
  )) |>
  count(porte)
```

**Saída:**
```
# A tibble: 3 × 2
  porte       n
  <chr>   <int>
1 grande      6
2 média       7
3 pequena     7
```

### arrange

```r
# do maior para o menor com desc()
vendas |> arrange(desc(quantidade)) |> select(data, loja, produto, quantidade) |> head(3)
```

**Saída:**
```
# A tibble: 3 × 4
  data       loja       produto  quantidade
  <date>     <chr>      <chr>         <dbl>
1 2026-02-09 Zona Norte Biscoito         40
2 2026-03-02 Centro     Biscoito         35
3 2026-01-05 Centro     Leite 1L         30
```

```r
# slice_max() já devolve os N maiores
vendas |> slice_max(preco_unitario, n = 2) |> select(produto, preco_unitario)
```

**Saída:**
```
# A tibble: 2 × 2
  produto     preco_unitario
  <chr>                <dbl>
1 Queijo 400g           33.5
2 Queijo 400g           33.5
```

### summarise e group_by

```r
# um resumo da tabela inteira
vendas |>
  summarise(
    linhas = n(),
    itens = sum(quantidade, na.rm = TRUE),
    ticket_medio = mean(quantidade * preco_unitario, na.rm = TRUE)
  )
```

**Saída:**
```
# A tibble: 1 × 3
  linhas itens ticket_medio
   <int> <dbl>        <dbl>
1     20   335         184.
```

```r
# o mesmo resumo, por loja
vendas |>
  group_by(loja) |>
  summarise(
    vendas = n(),
    itens = sum(quantidade, na.rm = TRUE),
    receita = sum(quantidade * preco_unitario, na.rm = TRUE)
  ) |>
  arrange(desc(receita))
```

**Saída:**
```
# A tibble: 3 × 4
  loja       vendas itens receita
  <chr>       <int> <dbl>   <dbl>
1 Centro          8   153   1620.
2 Zona Norte      6   112   1082.
3 Zona Sul        6    70    794.
```

```r
# .by agrupa só para aquele passo, sem precisar do ungroup()
vendas |>
  summarise(receita = sum(quantidade * preco_unitario, na.rm = TRUE), .by = c(loja, categoria)) |>
  arrange(loja, desc(receita))
```

**Saída:**
```
# A tibble: 9 × 3
  loja       categoria  receita
  <chr>      <chr>        <dbl>
1 Centro     Laticínios    752.
2 Centro     Mercearia     668.
3 Centro     Padaria       200.
4 Zona Norte Mercearia     580.
5 Zona Norte Laticínios    271.
6 Zona Norte Padaria       231.
7 Zona Sul   Mercearia     454.
8 Zona Sul   Padaria       180.
9 Zona Sul   Laticínios    160 
```

```r
# count() é atalho para group_by + summarise(n())
vendas |> count(categoria, sort = TRUE)
```

**Saída:**
```
# A tibble: 3 × 2
  categoria      n
  <chr>      <int>
1 Mercearia      9
2 Laticínios     8
3 Padaria        3
```

```r
# mutate com grupo: cada linha comparada com a média da sua loja
vendas |>
  group_by(loja) |>
  mutate(media_loja = mean(quantidade, na.rm = TRUE),
         acima = quantidade > media_loja) |>
  ungroup() |>
  select(loja, produto, quantidade, media_loja, acima) |>
  head(5)
```

**Saída:**
```
# A tibble: 5 × 5
  loja     produto      quantidade media_loja acima
  <chr>    <chr>             <dbl>      <dbl> <lgl>
1 Centro   Café 500g            12       19.1 FALSE
2 Centro   Leite 1L             30       19.1 TRUE 
3 Zona Sul Café 500g             8       14   FALSE
4 Zona Sul Queijo 400g           5       14   FALSE
5 Centro   Pão de forma         20       19.1 TRUE 
```

### across: a mesma operação em várias colunas

```r
# média de todas as colunas numéricas, por categoria
vendas |>
  group_by(categoria) |>
  summarise(across(where(is.numeric), \(x) round(mean(x, na.rm = TRUE), 2)))
```

**Saída:**
```
# A tibble: 3 × 3
  categoria  quantidade preco_unitario
  <chr>           <dbl>          <dbl>
1 Laticínios       15             19.2
2 Mercearia        18.9           14.3
3 Padaria          20             10.2
```

## Juntando tabelas

| Função | Fica com |
|--------|----------|
| `left_join(x, y)` | todas as linhas de `x`, mais o que casar de `y` |
| `inner_join(x, y)` | só as linhas que existem nas duas |
| `full_join(x, y)` | todas as linhas das duas |
| `anti_join(x, y)` | as linhas de `x` que **não** estão em `y` |
| `semi_join(x, y)` | as linhas de `x` que estão em `y` (sem trazer colunas) |

```r
# trazendo a cidade e o gerente de cada venda
vendas |>
  left_join(lojas, by = "loja") |>
  select(data, loja, cidade, gerente, produto) |>
  head(4)
```

**Saída:**
```
# A tibble: 4 × 5
  data       loja     cidade       gerente produto    
  <date>     <chr>    <chr>        <chr>   <chr>      
1 2026-01-05 Centro   Porto Alegre Lúcia   Café 500g  
2 2026-01-05 Centro   Porto Alegre Lúcia   Leite 1L   
3 2026-01-08 Zona Sul Porto Alegre Rafael  Café 500g  
4 2026-01-12 Zona Sul Porto Alegre Rafael  Queijo 400g
```

```r
# receita por cidade
vendas |>
  left_join(lojas, by = "loja") |>
  summarise(receita = sum(quantidade * preco_unitario, na.rm = TRUE), .by = cidade)
```

**Saída:**
```
# A tibble: 2 × 2
  cidade       receita
  <chr>          <dbl>
1 Porto Alegre   2414.
2 Canoas         1082.
```

```r
# anti_join: produtos de um catálogo que nunca foram vendidos
catalogo <- tibble(produto = c("Café 500g", "Leite 1L", "Manteiga", "Iogurte"))
catalogo |> anti_join(vendas, by = "produto")
```

**Saída:**
```
# A tibble: 2 × 1
  produto 
  <chr>   
1 Manteiga
2 Iogurte 
```

## Dados arrumados (tidy) com `tidyr`

Uma tabela está **arrumada** quando: cada variável é uma coluna, cada observação é uma linha e cada valor está em uma célula. É o formato que o `dplyr` e o `ggplot2` esperam.

### Formato largo ↔ longo

```r
# itens vendidos por produto (linhas) e loja (colunas): formato largo
largo <- vendas |>
  summarise(itens = sum(quantidade, na.rm = TRUE), .by = c(produto, loja)) |>
  pivot_wider(names_from = loja, values_from = itens, values_fill = 0)
largo
```

**Saída:**
```
# A tibble: 5 × 4
  produto      Centro `Zona Sul` `Zona Norte`
  <chr>         <dbl>      <dbl>        <dbl>
1 Café 500g        27         17           21
2 Leite 1L         58          0           25
3 Queijo 400g      13          5            4
4 Pão de forma     20         18           22
5 Biscoito         35         30           40
```

```r
# e de volta para o longo: uma linha por produto e loja
largo |>
  pivot_longer(cols = -produto, names_to = "loja", values_to = "itens") |>
  head(6)
```

**Saída:**
```
# A tibble: 6 × 3
  produto   loja       itens
  <chr>     <chr>      <dbl>
1 Café 500g Centro        27
2 Café 500g Zona Sul      17
3 Café 500g Zona Norte    21
4 Leite 1L  Centro        58
5 Leite 1L  Zona Sul       0
6 Leite 1L  Zona Norte    25
```

### Separar e juntar colunas

```r
# separar uma coluna em várias
produtos <- tibble(item = c("Café|500g", "Queijo|400g", "Leite|1L"))
produtos |> separate_wider_delim(item, delim = "|", names = c("nome", "tamanho"))
```

**Saída:**
```
# A tibble: 3 × 2
  nome   tamanho
  <chr>  <chr>  
1 Café   500g   
2 Queijo 400g   
3 Leite  1L     
```

```r
# unir colunas em uma
lojas |> unite("descricao", loja, cidade, sep = " — ")
```

**Saída:**
```
# A tibble: 3 × 3
  descricao               gerente abertura
  <chr>                   <chr>      <dbl>
1 Centro — Porto Alegre   Lúcia       2015
2 Zona Sul — Porto Alegre Rafael      2019
3 Zona Norte — Canoas     Beatriz     2022
```

### Valores ausentes

```r
# descartar linhas com ausente
vendas |> drop_na(quantidade) |> nrow()
```

**Saída:**
```
[1] 19
```

```r
# trocar o ausente por um valor
vendas |>
  mutate(quantidade = replace_na(quantidade, 0L)) |>
  filter(produto == "Leite 1L")
```

**Saída:**
```
# A tibble: 4 × 6
  data       loja       produto  categoria  quantidade preco_unitario
  <date>     <chr>      <chr>    <chr>           <dbl>          <dbl>
1 2026-01-05 Centro     Leite 1L Laticínios         30           5.49
2 2026-01-20 Zona Norte Leite 1L Laticínios         25           5.49
3 2026-02-17 Zona Sul   Leite 1L Laticínios          0           5.49
4 2026-03-16 Centro     Leite 1L Laticínios         28           5.79
```

```r
# fill(): repetir o último valor conhecido (comum em planilhas com células mescladas)
tibble(mes = c("jan", NA, NA, "fev", NA), valor = 1:5) |> fill(mes)
```

**Saída:**
```
# A tibble: 5 × 2
  mes   valor
  <chr> <int>
1 jan       1
2 jan       2
3 jan       3
4 fev       4
5 fev       5
```

```r
# complete(): criar as combinações que faltam
vendas |>
  count(loja, categoria) |>
  complete(loja, categoria, fill = list(n = 0))
```

**Saída:**
```
# A tibble: 9 × 3
  loja       categoria      n
  <chr>      <chr>      <int>
1 Centro     Laticínios     4
2 Centro     Mercearia      3
3 Centro     Padaria        1
4 Zona Norte Laticínios     2
5 Zona Norte Mercearia      3
6 Zona Norte Padaria        1
7 Zona Sul   Laticínios     2
8 Zona Sul   Mercearia      3
9 Zona Sul   Padaria        1
```

## Texto com `stringr` e datas com `lubridate`

```r
# todas as funções do stringr começam com str_
nomes <- c("  Café 500g", "LEITE 1L ", "pão de forma")
str_trim(nomes)
str_to_title(str_trim(nomes))
str_detect(nomes, regex("leite", ignore_case = TRUE))
str_extract(nomes, "\\d+")
str_replace_all("2026-12-15", "-", "/")
```

**Saída:**
```
[1] "Café 500g"    "LEITE 1L"     "pão de forma"
[1] "Café 500g"    "Leite 1l"     "Pão De Forma"
[1] FALSE  TRUE FALSE
[1] "500" "1"   NA   
[1] "2026/12/15"
```

```r
# lubridate: ler, extrair e arredondar datas
datas <- ymd(c("2026-01-05", "2026-02-17", "2026-03-30"))
month(datas)
wday(datas, label = TRUE)
floor_date(datas, "month")
datas + days(30)
dmy("15/12/2026")
```

**Saída:**
```
[1] 1 2 3
[1] Mon Tue Mon
Levels: Sun < Mon < Tue < Wed < Thu < Fri < Sat
[1] "2026-01-01" "2026-02-01" "2026-03-01"
[1] "2026-02-04" "2026-03-19" "2026-04-29"
[1] "2026-12-15"
```

```r
# receita por mês: a combinação que mais aparece em relatórios
vendas |>
  mutate(mes = floor_date(data, "month")) |>
  summarise(receita = sum(quantidade * preco_unitario, na.rm = TRUE), .by = mes)
```

**Saída:**
```
# A tibble: 3 × 2
  mes        receita
  <date>       <dbl>
1 2026-01-01   1235.
2 2026-02-01   1000.
3 2026-03-01   1260.
```

## Um fluxo completo

```r
# qual produto mais rendeu em cada loja, e quanto ele representa da receita da loja?
vendas |>
  drop_na(quantidade) |>
  mutate(receita = quantidade * preco_unitario) |>
  summarise(receita = sum(receita), .by = c(loja, produto)) |>
  mutate(participacao = round(receita / sum(receita) * 100, 1), .by = loja) |>
  slice_max(receita, n = 1, by = loja) |>
  arrange(desc(receita))
```

**Saída:**
```
# A tibble: 3 × 4
  loja       produto   receita participacao
  <chr>      <chr>       <dbl>        <dbl>
1 Centro     Café 500g    519.         32.1
2 Zona Norte Café 500g    410.         37.9
3 Zona Sul   Café 500g    327.         41.1
```

## Resumo

- `filter`, `select`, `mutate`, `arrange` e `summarise` cobrem quase tudo; `group_by` (ou `.by`) faz por grupo.
- `count()`, `slice_max()`, `case_when()` e `across()` encurtam o código.
- `left_join()` é o join do dia a dia; `anti_join()` acha o que falta.
- `pivot_longer()` e `pivot_wider()` mudam o formato da tabela.
- `drop_na()`, `replace_na()`, `fill()` e `complete()` tratam ausentes.
- `stringr` (`str_*`) para texto; `lubridate` (`ymd`, `month`, `floor_date`) para datas.

**Anterior:** [Capítulo 4](04-importando-dados.md) · **Próximo:** [Capítulo 6: visualização com ggplot2](06-ggplot2.md)
