# Capítulo 11: limpeza e tratamento de dados

Antes de qualquer gráfico ou modelo, os dados precisam ser **confiáveis**. Base real chega com cadastro digitado de jeitos diferentes ("F", "Fem", "Feminino"), campos vazios, idades impossíveis, registros repetidos e valores com zeros a mais. Este capítulo percorre uma base de clientes de banco (*churn*: quem saiu do banco) e trata cada problema, um de cada vez.

> As saídas são **reais**, do R 4.6.2, usando só o R base (o mesmo jeito da aula de "Limpeza e Tratamento de Dados" da Formação Cientista de Dados). O script completo está em [`exemplos/limpeza-churn.R`](../exemplos/limpeza-churn.R).

> 📌 A base [`dados/Churn.csv`](../dados/Churn.csv) foi **montada para estudo** com os mesmos problemas da base do curso (mesmo cabeçalho, mesmas colunas, mesmos tipos de erro), mas com valores sintéticos, gerados por [`ferramentas/gerar-bases-limpeza.R`](../ferramentas/gerar-bases-limpeza.R). Se você tem o arquivo original da aula, os comandos funcionam igual; só os números mudam.

## O roteiro da limpeza

| Problema | Como encontrar | O que fazer |
|----------|----------------|-------------|
| Colunas com nomes sem sentido | `head()`, `colnames()` | renomear |
| Valores faltantes (`NA`) | `summary()`, `is.na()` | preencher (mediana, moda) ou remover a linha |
| Categorias sem padrão | `unique()`, `table()` | unificar os valores |
| Valores fora do domínio | `summary()`, filtros | trocar pela mediana/moda ou investigar |
| Registros duplicados | `duplicated()` | remover a cópia |
| Outliers | desvio-padrão, `boxplot()` | investigar; substituir ou manter |

**Domínio** é o conjunto de valores aceitáveis de uma coluna: idade entre 0 e 110, estado entre os que a empresa atende, gênero entre os valores padronizados.

---

## 1. Importar

```r
dados <- read.csv("dados/Churn.csv", sep = ";", na.strings = "", stringsAsFactors = TRUE)
head(dados)
```

| Argumento | Para que serve |
|-----------|----------------|
| `sep = ";"` | o arquivo usa ponto e vírgula, como é comum em CSVs feitos no Brasil |
| `na.strings = ""` | célula vazia vira `NA` (sem isso, viraria uma categoria `""`) |
| `stringsAsFactors = TRUE` | colunas de texto viram **fatores**: o R passa a tratá-las como categorias |

**Saída:**
```
  X0  X1 X2        X3 X4 X4.1       X6 X7 X8 X9      X10 X11
1  1 588 PR Masculino 45    8        0  1  0  1  6043497   1
2  2 702 PR Masculino 59    9  3623555  2  1  1 22961733   1
3  3 533 RS  Feminino 54    4        0  1  1  1  5192429   0
4  4 732 RS  Feminino 47    7 12723886  2  1  0  1068552   0
5  5 565 PR  Feminino 50    4  9595494  2  0  0  2173385   1
6  6 704 RS Masculino 35    5  3909203  1  1  0  7364623   0
```

O cabeçalho do arquivo é `0;1;2;3;4;4;6;...`. Nome de coluna não pode começar com número, então o R coloca um `X` na frente; e como o `4` aparece duas vezes, o segundo vira `X4.1`.

O `summary()` é o melhor primeiro diagnóstico: mostra estatísticas dos números, contagem das categorias e quantos `NA` cada coluna tem.

```r
summary(dados)
```

**Saída:**
```
       X0              X1         X2              X3            X4        
 Min.   :  1.0   Min.   :376.0   PR:272   F        :  2   Min.   :-20.00  
 1st Qu.:249.5   1st Qu.:590.0   RP:  1   Fem      :  1   1st Qu.: 33.00  
 Median :499.0   Median :652.0   RS:471   Feminino :452   Median : 38.00  
 Mean   :499.1   Mean   :649.3   SC:250   M        :  6   Mean   : 38.51  
 3rd Qu.:748.5   3rd Qu.:712.0   SP:  4   Masculino:530   3rd Qu.: 44.00  
 Max.   :998.0   Max.   :850.0   TD:  1   NAs      :  8   Max.   :140.00  
                                                                          
      X4.1              X6                 X7              X8        
 Min.   : 0.000   Min.   :       0   Min.   :1.000   Min.   :0.0000  
 1st Qu.: 2.000   1st Qu.:       0   1st Qu.:1.000   1st Qu.:0.0000  
 Median : 5.000   Median : 8495952   Median :1.000   Median :1.0000  
 Mean   : 4.888   Mean   : 8490235   Mean   :1.549   Mean   :0.6917  
 3rd Qu.: 8.000   3rd Qu.:14357752   3rd Qu.:2.000   3rd Qu.:1.0000  
 Max.   :10.000   Max.   :20995502   Max.   :4.000   Max.   :1.0000  
                                                                     
       X9              X10                 X11        
 Min.   :0.0000   Min.   :5.985e+05   Min.   :0.0000  
 1st Qu.:0.0000   1st Qu.:4.191e+06   1st Qu.:0.0000  
 Median :1.0000   Median :7.808e+06   Median :0.0000  
 Mean   :0.5185   Mean   :3.520e+07   Mean   :0.2092  
 3rd Qu.:1.0000   3rd Qu.:1.478e+07   3rd Qu.:0.0000  
 Max.   :1.0000   Max.   :1.193e+10   Max.   :1.0000  
                  NAs    :7                           
```

Só nesta saída já dá para listar quase todos os problemas:

- **X2 (Estado):** RP, SP e TD, quando a empresa só atende RS, SC e PR.
- **X3 (Gênero):** F, Fem e M misturados com Feminino e Masculino, e 8 `NA`.
- **X4 (Idade):** mínimo de −20 e máximo de 140.
- **X10 (Salário):** máximo de 1,193 × 10¹⁰, e a **média** (35 milhões) muito acima da **mediana** (7,8 milhões): sinal de valores extremos puxando a média. Também tem 7 `NA`.
- **X0 (Id):** 999 linhas, mas o maior Id é 998. Tem Id repetido.

## 2. Dar nomes corretos às colunas

```r
colnames(dados) <- c("Id", "Score", "Estado", "Genero", "Idade", "Patrimonio", "Saldo",
                     "Produtos", "TemCartCredito", "Ativo", "Salario", "Saiu")
head(dados, 3)
```

**Saída:**
```
  Id Score Estado    Genero Idade Patrimonio   Saldo Produtos TemCartCredito
1  1   588     PR Masculino    45          8       0        1              0
2  2   702     PR Masculino    59          9 3623555        2              1
3  3   533     RS  Feminino    54          4       0        1              1
  Ativo  Salario Saiu
1     1  6043497    1
2     1 22961733    1
3     1  5192429    0
```

💡 Nomes sem acento e sem espaço evitam ter que escrever `` dados$`Patrimônio` `` com crases.

## 3. Explorar as colunas categóricas

```r
table(dados$Estado)
table(dados$Genero, useNA = "ifany")
barplot(table(dados$Estado), main = "Estados", xlab = "Estados")
```

**Saída:**
```
 PR  RP  RS  SC  SP  TD 
272   1 471 250   4   1 

        F       Fem  Feminino         M Masculino      <NA> 
        2         1       452         6       530         8 
```

`table()` conta quantas vezes cada valor aparece; `barplot()` desenha essa contagem. O `useNA = "ifany"` faz a tabela mostrar também os `NA`, que ela esconde por padrão.

## 4. Explorar as colunas numéricas

```r
summary(dados$Score)
summary(dados$Idade)
summary(dados$Salario)
boxplot(dados$Salario, outline = FALSE)
hist(dados$Idade)
```

**Saída:**
```
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  376.0   590.0   652.0   649.3   712.0   850.0 
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
 -20.00   33.00   38.00   38.51   44.00  140.00 
     Min.   1st Qu.    Median      Mean   3rd Qu.      Max.       NAs 
5.985e+05 4.191e+06 7.808e+06 3.520e+07 1.478e+07 1.193e+10         7 
```

- **`boxplot`**: a caixa vai do 1º ao 3º quartil, com a mediana no meio; os pontos soltos são possíveis outliers. Com salários de bilhões, a caixa vira um risco achatado; `outline = FALSE` esconde os pontos para dar para ver a caixa.
- **`hist`**: a distribuição dos valores. Barras isoladas longe das outras merecem atenção.

O Score está todo dentro do esperado (de 376 a 850). Idade e Salário vão precisar de tratamento.

## 5. Valores faltantes (`NA`)

```r
colSums(is.na(dados))
dados[!complete.cases(dados), c("Id", "Genero", "Salario")]
```

**Saída:**
```
            Id          Score         Estado         Genero          Idade 
             0              0              0              8              0 
    Patrimonio          Saldo       Produtos TemCartCredito          Ativo 
             0              0              0              0              0 
       Salario           Saiu 
             7              0 

     Id    Genero  Salario
18   18  Feminino       NA
55   55      <NA>  3524822
103 102  Feminino       NA
121 120      <NA>  8113079
288 287  Feminino       NA
334 333      <NA> 22061661
405 404      <NA>  1670471
446 445 Masculino       NA
513 512  Feminino       NA
591 590      <NA>  8630076
667 666      <NA>  3059453
778 777      <NA>  1645221
804 803  Feminino       NA
912 911 Masculino       NA
951 950      <NA> 32939240
```

`is.na()` devolve `TRUE`/`FALSE` para cada célula e `colSums` soma por coluna (cada `TRUE` conta 1). `complete.cases()` diz quais linhas não têm nenhum `NA`; com o `!`, ficam as que têm algum.

### Preencher com a mediana

Remover 15 linhas de 999 seria aceitável, mas perderíamos todas as outras informações desses clientes. Para salário, preenchemos com a **mediana**:

```r
mediana_salario <- median(dados$Salario, na.rm = TRUE)
mediana_salario
dados[is.na(dados$Salario), ]$Salario <- mediana_salario
sum(is.na(dados$Salario))
```

**Saída:**
```
[1] 7807806
[1] 0
```

- `na.rm = TRUE` ignora os `NA` no cálculo. Sem ele, `median()` devolve `NA`.
- Por que **mediana** e não média? A média é puxada pelos salários de bilhões (deu 35 milhões); a mediana, não.

| Tipo de coluna | Preencher com |
|----------------|---------------|
| numérica sem outliers | média ou mediana |
| numérica com outliers / assimétrica | **mediana** |
| categórica | **moda** (o valor mais frequente) |

⚠️ Preencher é uma **suposição**. Se faltar muito (digamos, 30% de uma coluna) ou se o fato de faltar já for informação, pense duas vezes: talvez remover a coluna ou criar uma categoria "não informado" seja mais honesto.

## 6. Falta de padronização em Gênero

```r
unique(dados$Genero)
```

**Saída:**
```
[1] Masculino Feminino  M         F         <NA>      Fem      
Levels: F Fem Feminino M Masculino
```

Vamos transformar F e Fem em Feminino, e M e os `NA` em Masculino, que é a moda (530 contra 452):

```r
dados[is.na(dados$Genero) | dados$Genero == "M", ]$Genero <- "Masculino"
dados[dados$Genero == "F" | dados$Genero == "Fem", ]$Genero <- "Feminino"
summary(dados$Genero)
```

**Saída:**
```
        F       Fem  Feminino         M Masculino 
        0         0       455         0       544 
```

Os valores foram trocados, mas os **níveis** antigos do fator continuam existindo, com contagem zero. Eles atrapalham gráficos, tabelas e modelos. Recriar o fator remove os níveis sem uso:

```r
dados$Genero <- factor(dados$Genero)
summary(dados$Genero)
```

**Saída:**
```
 Feminino Masculino 
      455       544 
```

💡 Lendo o filtro `dados[condição, ]$Genero <- "Masculino"`: "nas linhas em que a condição é verdadeira, a coluna Genero recebe Masculino". A vírgula sem nada depois dentro de `[ , ]` significa "todas as colunas".

## 7. Idade fora do domínio

```r
dados[dados$Idade < 0 | dados$Idade > 110, c("Id", "Idade")]
mediana_idade <- median(dados$Idade)
dados[dados$Idade < 0 | dados$Idade > 110, ]$Idade <- mediana_idade
summary(dados$Idade)
```

**Saída:**
```
     Id Idade
86   85   -20
231 230   140
401 400   -10
641 640   120

   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  18.00   33.00   38.00   38.44   44.00   62.00 
```

Idade negativa ou de 140 anos é erro de digitação ou de sistema. Agora o mínimo é 18 e o máximo 62.

## 8. Dados duplicados

```r
x <- dados[duplicated(dados$Id), ]
x
```

**Saída:**
```
   Id Score Estado   Genero Idade Patrimonio    Saldo Produtos TemCartCredito
82 81   734     RS Feminino    43          9 12536773        2              0
   Ativo  Salario Saiu
82     0 10573703    0
```

`duplicated()` marca como `TRUE` a **segunda** ocorrência em diante de cada valor. O Id 81 aparece duas vezes (a cópia está na linha 82). Removemos só a cópia:

```r
dados <- dados[!duplicated(dados$Id), ]
dados[dados$Id == 81, c("Id", "Score", "Estado", "Genero")]
nrow(dados)
```

**Saída:**
```
   Id Score Estado   Genero
81 81   734     RS Feminino
[1] 998
```

O cliente 81 continua na base, uma vez só, e a base ficou com 998 linhas.

⚠️ **A errata da aula.** O código mostrado no vídeo era `dados <- dados[!dados$Id %in% c(x$Id), ]`. Ele remove **todas** as linhas com Id 81, inclusive a original, e o cliente some da base. A correção indicada na aula foi remover pelo número da linha (`dados <- dados[-c(82), ]`), que funciona, mas depende de saber a posição exata. O `!duplicated(dados$Id)` é a forma geral: funciona para qualquer quantidade de duplicados, sem olhar posição.

💡 Duplicado pode ser a linha inteira repetida (`duplicated(dados)`) ou só a chave repetida (`duplicated(dados$Id)`). Se dois registros têm o mesmo Id com **dados diferentes**, não é uma cópia: é um conflito, e vale investigar qual está certo antes de apagar.

## 9. Estado fora do domínio

```r
summary(dados$Estado)
dados[!dados$Estado %in% c("RS", "SC", "PR"), ]$Estado <- "RS"
dados$Estado <- factor(dados$Estado)
summary(dados$Estado)
```

**Saída:**
```
 PR  RP  RS  SC  SP  TD 
272   1 470 250   4   1 
 PR  RS  SC 
272 476 250 
```

`%in%` testa se cada valor está numa lista; com `!`, ficam os que **não** estão. Eles recebem RS, a moda. E de novo `factor()` para tirar os níveis RP, SP e TD.

⚠️ Trocar SP por RS só faz sentido se o negócio disser que SP não é possível (a empresa só atende a região Sul). Se SP for um cliente real, o certo é **acrescentar** SP ao domínio, não apagar a informação.

## 10. Outliers em Salário

Outlier é um valor muito distante dos demais. Pode ser erro (zeros a mais) ou real (um cliente muito rico). Dois critérios comuns:

**Desvio-padrão:** fora de "média ± 2 desvios".

```r
desv <- sd(dados$Salario)
desv
media <- mean(dados$Salario)
dados[dados$Salario > media + 2 * desv, c("Id", "Salario")]
```

**Saída:**
```
[1] 455404468
     Id     Salario
8     8 11934688000
301 300  6900000000
751 750  4200000000
```

**Boxplot (intervalo interquartil):** o que fica além de 1,5 × IQR dos quartis.

```r
length(boxplot.stats(dados$Salario)$out)
```

**Saída:**
```
[1] 73
```

Os critérios discordam bastante: 3 contra 73. O de desvio-padrão pegou só os salários de bilhões (claramente erros de digitação). O do boxplot também marcou salários altos mas possíveis, porque salário é uma distribuição **assimétrica**: poucas pessoas ganham muito mais que a maioria. Por isso, aqui substituímos só os 3 primeiros, pela mediana:

```r
dados[dados$Salario > media + 2 * desv, ]$Salario <- median(dados$Salario)
summary(dados$Salario)
```

**Saída:**
```
     Min.   1st Qu.    Median      Mean   3rd Qu.      Max. 
   598457   4200484   7807806  11977865  14609711 128968420 
```

A média caiu de 35 milhões para 12 milhões, bem mais perto da mediana.

⚠️ Na aula, o filtro foi `dados$Salario >= 2 * desv` (o salário maior que duas vezes o desvio, sem somar a média). Nesta base dá o mesmo resultado, porque os outliers são enormes, mas a regra estatística é **média + 2 desvios**. E calcule o desvio **depois** de tratar os `NA` (ou com `na.rm = TRUE`), senão `sd()` devolve `NA`.

💡 Outlier não é sinônimo de erro. Antes de substituir, pergunte: esse valor é **possível**? Um salário de 11 bilhões, não. Um de 120 milhões, talvez: vale confirmar com quem conhece os dados.

## 11. Conferência final

```r
str(dados)
colSums(is.na(dados))
```

**Saída:**
```
'data.frame':	998 obs. of  12 variables:
 $ Id            : int  1 2 3 4 5 6 7 8 9 10 ...
 $ Score         : int  588 702 533 732 565 704 711 605 767 619 ...
 $ Estado        : Factor w/ 3 levels "PR","RS","SC": 1 1 2 2 1 2 2 3 2 1 ...
 $ Genero        : Factor w/ 2 levels "Feminino","Masculino": 2 2 1 1 1 2 2 1 1 2 ...
 $ Idade         : int  45 59 54 47 50 35 48 33 44 40 ...
 $ Patrimonio    : int  8 9 4 7 4 5 8 7 7 3 ...
 $ Saldo         : int  0 3623555 0 12723886 9595494 3909203 5017075 0 20607587 0 ...
 $ Produtos      : int  1 2 1 2 2 1 1 4 2 2 ...
 $ TemCartCredito: int  0 1 1 1 0 1 1 1 1 1 ...
 $ Ativo         : int  1 1 1 0 0 0 1 1 1 0 ...
 $ Salario       : num  6043497 22961733 5192429 1068552 2173385 ...
 $ Saiu          : int  1 1 0 0 1 0 0 0 0 0 ...

            Id          Score         Estado         Genero          Idade 
             0              0              0              0              0 
    Patrimonio          Saldo       Produtos TemCartCredito          Ativo 
             0              0              0              0              0 
       Salario           Saiu 
             0              0 
```

998 clientes, nenhum `NA`, estados e gêneros padronizados, idades possíveis e salários sem os valores absurdos.

## O mesmo com `dplyr`

Para quem já fez o [capítulo 5](05-dplyr-tidyr.md), a limpeza toda cabe num encadeamento:

```r
library(dplyr)

limpos <- dados |>
  distinct(Id, .keep_all = TRUE) |>
  mutate(
    Genero  = case_when(Genero %in% c("F", "Fem") ~ "Feminino",
                        is.na(Genero) | Genero == "M" ~ "Masculino",
                        .default = as.character(Genero)),
    Estado  = if_else(Estado %in% c("RS", "SC", "PR"), as.character(Estado), "RS"),
    Idade   = if_else(Idade < 0 | Idade > 110, median(Idade), Idade),
    Salario = coalesce(Salario, median(Salario, na.rm = TRUE)),
    across(c(Genero, Estado), factor)
  )
```

`distinct(..., .keep_all = TRUE)` mantém a primeira ocorrência de cada Id, como o `!duplicated()`. `coalesce()` troca `NA` por um valor. O resultado tem 998 clientes, nenhum `NA` e o Feminino com 454 em vez de 455, porque aqui a cópia do cliente 81 sai **antes** da contagem. Os outliers de salário ficaram de fora do encadeamento de propósito: eles pedem a investigação da seção 10.

## Resumo

- Comece sempre com `head()` e `summary()`: eles mostram quase todos os problemas.
- `NA`: preencha com a **mediana** (números) ou a **moda** (categorias), ou remova se for pouco e não fizer falta.
- Categorias: padronize os valores e recrie o fator com `factor()` para remover níveis vazios.
- Fora do domínio: defina o que é válido para cada coluna e trate o resto.
- Duplicados: `dados[!duplicated(dados$Id), ]` remove só as cópias.
- Outliers: compare critérios (desvio-padrão, boxplot) e investigue antes de substituir.
- Registre cada decisão: quem usar os dados depois precisa saber o que foi alterado.

## Exercício

Faça você mesmo: trate a base `tempo.csv`. Enunciado em [lista-02-tempo-enunciado.md](../exercicios/lista-02-tempo-enunciado.md).

**Anterior:** [Capítulo 10](10-guia-rapido-e-armadilhas.md) · **Próximo:** [Capítulo 12: gráficos básicos com o R base](12-graficos-basicos-r-base.md)
