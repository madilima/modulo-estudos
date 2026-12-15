# Capítulo 4: importando dados

Antes de analisar, é preciso trazer os dados para o R. Este capítulo cobre os formatos que mais aparecem: CSV, Excel, JSON, APIs e bancos de dados.

> As saídas são **reais**, do R 4.6.2 com `readr` 2, `readxl` 1 e `jsonlite` 2. Os arquivos usados estão na pasta [`dados/`](../dados/).

| Formato | Função | Pacote |
|---------|--------|--------|
| CSV (vírgula) | `read_csv()` / `read.csv()` | `readr` / R base |
| CSV brasileiro (`;` e vírgula decimal) | `read_csv2()` / `read.csv2()` | `readr` / R base |
| Excel (`.xlsx`, `.xls`) | `read_excel()` | `readxl` |
| JSON | `fromJSON()` | `jsonlite` |
| SPSS, Stata, SAS | `read_sav()`, `read_dta()`, `read_sas()` | `haven` |
| Banco de dados | `dbConnect()` + `dbGetQuery()` | `DBI` |
| Formato do próprio R | `readRDS()` / `saveRDS()` | R base |

## CSV com o R base

```r
# read.csv() já vem com o R
vendas_base <- read.csv("../dados/vendas.csv")
head(vendas_base, 3)
```

**Saída:**
```
        data     loja   produto  categoria quantidade preco_unitario
1 2026-01-05   Centro Café 500g  Mercearia         12          18.90
2 2026-01-05   Centro  Leite 1L Laticínios         30           5.49
3 2026-01-08 Zona Sul Café 500g  Mercearia          8          18.90
```

```r
# repare: a data veio como texto (chr)
str(vendas_base)
```

**Saída:**
```
'data.frame':	20 obs. of  6 variables:
 $ data          : chr  "2026-01-05" "2026-01-05" "2026-01-08" "2026-01-12" ...
 $ loja          : chr  "Centro" "Centro" "Zona Sul" "Zona Sul" ...
 $ produto       : chr  "Café 500g" "Leite 1L" "Café 500g" "Queijo 400g" ...
 $ categoria     : chr  "Mercearia" "Laticínios" "Mercearia" "Laticínios" ...
 $ quantidade    : int  12 30 8 5 20 25 10 7 18 40 ...
 $ preco_unitario: num  18.9 5.49 18.9 32 9.99 5.49 19.5 32 9.99 4.25 ...
```

## CSV com o `readr`

O `readr` é mais rápido, mostra quais tipos escolheu para cada coluna e devolve um **tibble**, a versão moderna do data frame.

```r
library(readr)
vendas <- read_csv("../dados/vendas.csv")
```

**Saída:**
```
Rows: 20 Columns: 6
── Column specification ────────────────────────────────────────────────────────
Delimiter: ","
chr  (3): loja, produto, categoria
dbl  (2): quantidade, preco_unitario
date (1): data

ℹ Use `spec()` to retrieve the full column specification for this data.
ℹ Specify the column types or set `show_col_types = FALSE` to quiet this message.
```

```r
# o tibble mostra o tipo de cada coluna e só as linhas que cabem na tela
vendas
```

**Saída:**
```
# A tibble: 20 × 6
   data       loja       produto      categoria  quantidade preco_unitario
   <date>     <chr>      <chr>        <chr>           <dbl>          <dbl>
 1 2026-01-05 Centro     Café 500g    Mercearia          12          18.9 
 2 2026-01-05 Centro     Leite 1L     Laticínios         30           5.49
 3 2026-01-08 Zona Sul   Café 500g    Mercearia           8          18.9 
 4 2026-01-12 Zona Sul   Queijo 400g  Laticínios          5          32   
 5 2026-01-15 Centro     Pão de forma Padaria            20           9.99
 6 2026-01-20 Zona Norte Leite 1L     Laticínios         25           5.49
 7 2026-01-26 Zona Norte Café 500g    Mercearia          10          19.5 
 8 2026-02-02 Centro     Queijo 400g  Laticínios          7          32   
 9 2026-02-03 Zona Sul   Pão de forma Padaria            18           9.99
10 2026-02-09 Zona Norte Biscoito     Mercearia          40           4.25
11 2026-02-14 Centro     Café 500g    Mercearia          15          19.5 
12 2026-02-17 Zona Sul   Leite 1L     Laticínios         NA           5.49
13 2026-02-23 Zona Norte Queijo 400g  Laticínios          4          33.5 
14 2026-03-02 Centro     Biscoito     Mercearia          35           4.25
15 2026-03-06 Zona Sul   Café 500g    Mercearia           9          19.5 
16 2026-03-11 Zona Norte Pão de forma Padaria            22          10.5 
17 2026-03-16 Centro     Leite 1L     Laticínios         28           5.79
18 2026-03-20 Zona Sul   Biscoito     Mercearia          30           4.25
19 2026-03-25 Zona Norte Café 500g    Mercearia          11          19.5 
20 2026-03-30 Centro     Queijo 400g  Laticínios          6          33.5 
```

```r
# o readr já reconheceu a coluna data como Date
class(vendas$data)
```

**Saída:**
```
[1] "Date"
```

```r
# problemas de leitura (valores que não bateram com o tipo)
problems(vendas)
```

**Saída:**
```
# A tibble: 0 × 5
# ℹ 5 variables: row <int>, col <int>, expected <chr>, actual <chr>, file <chr>
```

```r
# definir os tipos na mão e esconder a mensagem
vendas <- read_csv(
  "../dados/vendas.csv",
  col_types = cols(
    data = col_date(),
    loja = col_character(),
    produto = col_character(),
    categoria = col_factor(),
    quantidade = col_integer(),
    preco_unitario = col_double()
  )
)
levels(vendas$categoria)
```

**Saída:**
```
[1] "Mercearia"  "Laticínios" "Padaria"   
```

```r
# ler só algumas colunas
read_csv("../dados/vendas.csv", col_select = c(data, produto, quantidade), show_col_types = FALSE) |>
  head(4)
```

**Saída:**
```
# A tibble: 4 × 3
  data       produto     quantidade
  <date>     <chr>            <dbl>
1 2026-01-05 Café 500g           12
2 2026-01-05 Leite 1L            30
3 2026-01-08 Café 500g            8
4 2026-01-12 Queijo 400g          5
```

### Opções que resolvem quase todo problema

```r
read_csv("arquivo.csv",
  skip = 2,                    # pula as 2 primeiras linhas (títulos do Excel)
  n_max = 1000,                # lê só as primeiras 1000 linhas
  na = c("", "NA", "-", "?"),  # o que conta como ausente
  locale = locale(encoding = "latin1", decimal_mark = ",", grouping_mark = ".")
)
read_csv2("arquivo_br.csv")    # já assume ; e vírgula decimal
read_delim("arquivo.txt", delim = "|")
```

```r
# CSV brasileiro direto de um texto: I() avisa que é o conteúdo, não um caminho
read_csv2(I("produto;preco\ncafé;12,50\npão;0,80"), show_col_types = FALSE)
```

**Saída:**
```
ℹ Using "','" as decimal and "'.'" as grouping mark. Use `read_delim()` for more control.
# A tibble: 2 × 2
  produto preco
  <chr>   <dbl>
1 café     12.5
2 pão       0.8
```

## Excel

```r
library(readxl)

# o readxl traz planilhas de exemplo; na prática, use o caminho do seu arquivo
arquivo <- readxl_example("datasets.xlsx")
excel_sheets(arquivo)
```

**Saída:**
```
[1] "mtcars"   "chickwts" "quakes"  
```

```r
# escolha a aba pelo nome ou pela posição
read_excel(arquivo, sheet = "mtcars", n_max = 4)
```

**Saída:**
```
# A tibble: 4 × 11
    mpg   cyl  disp    hp  drat    wt  qsec    vs    am  gear  carb
  <dbl> <dbl> <dbl> <dbl> <dbl> <dbl> <dbl> <dbl> <dbl> <dbl> <dbl>
1  21       6   160   110  3.9   2.62  16.5     0     1     4     4
2  21       6   160   110  3.9   2.88  17.0     0     1     4     4
3  22.8     4   108    93  3.85  2.32  18.6     1     1     4     1
4  21.4     6   258   110  3.08  3.22  19.4     1     0     3     1
```

```r
# um pedaço da planilha, no estilo do Excel
read_excel(arquivo, sheet = "quakes", range = "A1:C4")
```

**Saída:**
```
# A tibble: 3 × 3
    lat  long depth
  <dbl> <dbl> <dbl>
1 -20.4  182.   562
2 -20.6  181.   650
3 -26    184.    42
```

> 💡 Para **escrever** Excel, use `writexl::write_xlsx(dados, "saida.xlsx")` ou o pacote `openxlsx`, que também formata células.

## JSON

```r
library(jsonlite)

# JSON vira lista ou data frame, conforme a estrutura
clientes <- fromJSON("../dados/clientes.json")
clientes
```

**Saída:**
```
  id  nome       cidade              compras
1  1   Ana Porto Alegre          120.5, 89.9
2  2 Bruno       Canoas                   45
3  3 Carla Porto Alegre 210.00, 33.40, 18.75
```

```r
# a coluna compras é uma lista: cada cliente tem um vetor
str(clientes)
sapply(clientes$compras, sum)
```

**Saída:**
```
'data.frame':	3 obs. of  4 variables:
 $ id     : int  1 2 3
 $ nome   : chr  "Ana" "Bruno" "Carla"
 $ cidade : chr  "Porto Alegre" "Canoas" "Porto Alegre"
 $ compras:List of 3
  ..$ : num  120.5 89.9
  ..$ : num 45
  ..$ : num  210 33.4 18.8
[1] 210.40  45.00 262.15
```

```r
# e o caminho de volta: R para JSON
toJSON(head(vendas, 2), pretty = TRUE)
```

**Saída:**
```
[
  {
    "data": "2026-01-05",
    "loja": "Centro",
    "produto": "Café 500g",
    "categoria": "Mercearia",
    "quantidade": 12,
    "preco_unitario": 18.9
  },
  {
    "data": "2026-01-05",
    "loja": "Centro",
    "produto": "Leite 1L",
    "categoria": "Laticínios",
    "quantidade": 30,
    "preco_unitario": 5.49
  }
] 
```

## APIs na web

Uma API devolve dados, quase sempre em JSON, a partir de um endereço. O `jsonlite` lê direto da URL; o `httr2` dá controle sobre cabeçalhos, autenticação e erros.

```r
# o jeito simples: a URL devolve JSON
cotacoes <- jsonlite::fromJSON("https://economia.awesomeapi.com.br/json/last/USD-BRL")
cotacoes$USDBRL$bid

# com httr2: montar a requisição, enviar e ler a resposta
library(httr2)
resposta <- request("https://api.github.com/users/madilima") |>
  req_headers(Accept = "application/vnd.github+json") |>
  req_perform()
resp_status(resposta)          # 200 = deu certo
perfil <- resp_body_json(resposta)
perfil$public_repos
```

> ⚠️ Chaves de API **não** vão no código. Guarde no arquivo `.Renviron` (`MINHA_CHAVE=abc123`) e leia com `Sys.getenv("MINHA_CHAVE")`. Coloque o `.Renviron` no `.gitignore`.

## Bancos de dados

O pacote `DBI` é a interface comum; cada banco tem o seu driver (`RSQLite`, `RPostgres`, `RMariaDB`, `odbc`).

```r
library(DBI)
con <- dbConnect(RSQLite::SQLite(), "loja.sqlite")

dbWriteTable(con, "vendas", vendas)          # grava um data frame como tabela
dbListTables(con)
dbGetQuery(con, "
  SELECT loja, SUM(quantidade) AS itens
  FROM vendas
  GROUP BY loja
")

dbDisconnect(con)                            # sempre feche a conexão
```

> 💡 Com o pacote `dbplyr`, dá para escrever o código em `dplyr` (capítulo 5) e ele vira SQL sozinho.

## Gravando dados

```r
# CSV: tabela para qualquer programa ler
arquivo_csv <- tempfile(fileext = ".csv")
write_csv(vendas, arquivo_csv)
file.exists(arquivo_csv)
```

**Saída:**
```
[1] TRUE
```

```r
# RDS: guarda o objeto do R exatamente como está (tipos, fatores, datas)
arquivo_rds <- tempfile(fileext = ".rds")
saveRDS(vendas, arquivo_rds)
identical(readRDS(arquivo_rds), vendas)
```

**Saída:**
```
[1] FALSE
```

```r
write_csv2(vendas, "vendas_br.csv")   # ; e vírgula decimal, para abrir no Excel em português
```

## Primeira olhada nos dados

Toda leitura termina com uma conferência:

```r
# ao carregar, o dplyr avisa quais funções de mesmo nome ele "cobre" (capítulo 3)
library(dplyr)
```

**Saída:**
```
Attaching package: ‘dplyr’

The following objects are masked from ‘package:stats’:

    filter, lag

The following objects are masked from ‘package:base’:

    intersect, setdiff, setequal, union
```

```r
# glimpse(): uma linha por coluna, com o tipo e os primeiros valores
glimpse(vendas)
```

**Saída:**
```
Rows: 20
Columns: 6
$ data           <date> 2026-01-05, 2026-01-05, 2026-01-08, 2026-01-12, 2026-0…
$ loja           <chr> "Centro", "Centro", "Zona Sul", "Zona Sul", "Centro", "…
$ produto        <chr> "Café 500g", "Leite 1L", "Café 500g", "Queijo 400g", "P…
$ categoria      <fct> Mercearia, Laticínios, Mercearia, Laticínios, Padaria, …
$ quantidade     <int> 12, 30, 8, 5, 20, 25, 10, 7, 18, 40, 15, NA, 4, 35, 9, …
$ preco_unitario <dbl> 18.90, 5.49, 18.90, 32.00, 9.99, 5.49, 19.50, 32.00, 9.…
```

```r
# quantos ausentes por coluna
colSums(is.na(vendas))
```

**Saída:**
```
          data           loja        produto      categoria     quantidade 
             0              0              0              0              1 
preco_unitario 
             0 
```

```r
# valores distintos de uma coluna
unique(vendas$loja)
```

**Saída:**
```
[1] "Centro"     "Zona Sul"   "Zona Norte"
```

## Resumo

- `readr::read_csv()` para CSV; `read_csv2()` para o padrão brasileiro.
- `readxl::read_excel()` para planilhas, com `sheet` e `range`.
- `jsonlite::fromJSON()` para JSON, de arquivo ou de URL.
- `DBI` para bancos de dados; feche a conexão no fim.
- `saveRDS()` guarda um objeto do R sem perder nada.
- Depois de ler: `glimpse()`, ausentes e valores distintos.

**Anterior:** [Capítulo 3](03-fluxo-funcoes-pacotes.md) · **Próximo:** [Capítulo 5: dplyr e tidyr](05-dplyr-tidyr.md)
