# Capítulo 2: tipos, vetores, listas, data frames e fatores

Tudo no R é um **objeto**, e quase tudo é um **vetor**. Entender as estruturas deste capítulo é o que separa "copiar código" de "saber o que o código faz".

> As saídas são **reais**, do R 4.6.2.

| Estrutura | Dimensões | Tipos misturados? | Exemplo |
|-----------|-----------|-------------------|---------|
| vetor | 1 | não | `c(1, 2, 3)` |
| matriz | 2 | não | `matrix(1:6, nrow = 2)` |
| lista | 1 | **sim** | `list(1, "a", TRUE)` |
| data frame | 2 | sim, **um tipo por coluna** | `data.frame(x = 1:2, y = c("a", "b"))` |
| fator | 1 | categorias | `factor(c("baixo", "alto"))` |

## Tipos básicos

```r
# os cinco tipos que você mais vai ver
class(3.14)       # numérico (decimal)
class(42L)        # inteiro: o L força o tipo integer
class("texto")    # caractere
class(TRUE)       # lógico
class(2 + 3i)     # complexo
```

**Saída:**
```
[1] "numeric"
[1] "integer"
[1] "character"
[1] "logical"
[1] "complex"
```

```r
# typeof() mostra como o R guarda o valor por dentro
typeof(3.14)
typeof(42L)
```

**Saída:**
```
[1] "double"
[1] "integer"
```

```r
# perguntando o tipo
is.numeric(10)
is.character(10)
```

**Saída:**
```
[1] TRUE
[1] FALSE
```

```r
# convertendo de um tipo para outro
as.numeric("3.5")
as.integer(7.9)        # corta a parte decimal
as.character(100)
as.logical(c("TRUE", "false", "T", "sim"))
```

**Saída:**
```
[1] 3.5
[1] 7
[1] "100"
[1]  TRUE FALSE  TRUE    NA
```

```r
# texto que não é número vira NA, com aviso
as.numeric("abc")
```

**Saída:**
```
[1] NA
Warning message:
NAs introduced by coercion
```

## Valores especiais

```r
# NA: dado ausente. NULL: nada. NaN: conta inválida. Inf: infinito
c(1, NA, 3)
length(NULL)
0 / 0
1 / 0
```

**Saída:**
```
[1]  1 NA  3
[1] 0
[1] NaN
[1] Inf
```

```r
# qualquer conta com NA dá NA
NA + 1
mean(c(10, NA, 20))
```

**Saída:**
```
[1] NA
[1] NA
```

```r
# na.rm = TRUE ignora os ausentes
mean(c(10, NA, 20), na.rm = TRUE)
```

**Saída:**
```
[1] 15
```

```r
# para testar NA use is.na(), nunca == NA
x <- c(4, NA, 7)
x == NA
is.na(x)
```

**Saída:**
```
[1] NA NA NA
[1] FALSE  TRUE FALSE
```

## Vetores

```r
# c() combina valores em um vetor
notas <- c(7.5, 8.0, 6.5, 9.0, 5.5)
notas
```

**Saída:**
```
[1] 7.5 8.0 6.5 9.0 5.5
```

```r
# sequências e repetições
1:5
seq(0, 1, by = 0.25)
seq(10, 50, length.out = 5)
rep("a", 3)
rep(c(1, 2), times = 3)
rep(c(1, 2), each = 3)
```

**Saída:**
```
[1] 1 2 3 4 5
[1] 0.00 0.25 0.50 0.75 1.00
[1] 10 20 30 40 50
[1] "a" "a" "a"
[1] 1 2 1 2 1 2
[1] 1 1 1 2 2 2
```

```r
# um vetor só guarda um tipo: misturando, tudo vira texto
c(1, "dois", TRUE)
```

**Saída:**
```
[1] "1"    "dois" "TRUE"
```

```r
# lógico misturado com número vira 0 e 1
c(TRUE, FALSE, 10)
```

**Saída:**
```
[1]  1  0 10
```

### Indexação: a posição começa em 1

```r
# pega um elemento pela posição
notas[1]
notas[c(1, 3)]
notas[2:4]
```

**Saída:**
```
[1] 7.5
[1] 7.5 6.5
[1] 8.0 6.5 9.0
```

```r
# índice negativo REMOVE a posição
notas[-1]
notas[-c(1, 2)]
```

**Saída:**
```
[1] 8.0 6.5 9.0 5.5
[1] 6.5 9.0 5.5
```

```r
# indexação lógica: fica só onde é TRUE
notas >= 7
notas[notas >= 7]
```

**Saída:**
```
[1]  TRUE  TRUE FALSE  TRUE FALSE
[1] 7.5 8.0 9.0
```

```r
# vetores com nomes
precos <- c(cafe = 5.5, pao = 0.8, leite = 4.2)
precos["cafe"]
names(precos)
```

**Saída:**
```
cafe 
 5.5 
[1] "cafe"  "pao"   "leite"
```

```r
# altera um elemento
notas[5] <- 6
notas
```

**Saída:**
```
[1] 7.5 8.0 6.5 9.0 6.0
```

### Vetorização: a conta vale para o vetor inteiro

```r
# sem for: cada elemento é multiplicado
notas * 10
notas + 1
```

**Saída:**
```
[1] 75 80 65 90 60
[1]  8.5  9.0  7.5 10.0  7.0
```

```r
# dois vetores do mesmo tamanho: posição com posição
c(1, 2, 3) + c(10, 20, 30)
```

**Saída:**
```
[1] 11 22 33
```

```r
# tamanhos diferentes: o menor é reciclado
c(1, 2, 3, 4) + c(10, 100)
```

**Saída:**
```
[1]  11 102  13 104
```

### Funções de vetor que você vai usar sempre

```r
# tamanho, soma, média e extremos
length(notas)
sum(notas)
mean(notas)
min(notas); max(notas)
range(notas)
```

**Saída:**
```
[1] 5
[1] 37
[1] 7.4
[1] 6
[1] 9
[1] 6 9
```

```r
# ordenar
sort(notas)
sort(notas, decreasing = TRUE)
order(notas)          # as POSIÇÕES em ordem crescente
rev(notas)
```

**Saída:**
```
[1] 6.0 6.5 7.5 8.0 9.0
[1] 9.0 8.0 7.5 6.5 6.0
[1] 5 3 1 2 4
[1] 6.0 9.0 6.5 8.0 7.5
```

```r
# valores únicos e contagem
cores <- c("azul", "verde", "azul", "roxo", "azul")
unique(cores)
table(cores)
```

**Saída:**
```
[1] "azul"  "verde" "roxo" 
cores
 azul  roxo verde 
    3     1     1 
```

```r
# onde está, e se está
which(cores == "azul")
"roxo" %in% cores
c("azul", "rosa") %in% cores
```

**Saída:**
```
[1] 1 3 5
[1] TRUE
[1]  TRUE FALSE
```

```r
# acumulados e diferenças
cumsum(1:5)
diff(c(10, 13, 19, 20))
```

**Saída:**
```
[1]  1  3  6 10 15
[1] 3 6 1
```

## Texto (strings)

```r
# juntar textos
paste("Olá", "Maria")
paste0("arquivo_", 1:3, ".csv")
paste(c("a", "b", "c"), collapse = "-")
```

**Saída:**
```
[1] "Olá Maria"
[1] "arquivo_1.csv" "arquivo_2.csv" "arquivo_3.csv"
[1] "a-b-c"
```

```r
# medir, mudar caixa e recortar
nchar("estatística")
toupper("r é legal")
substr("Ciência de Dados", 1, 7)
```

**Saída:**
```
[1] 11
[1] "R É LEGAL"
[1] "Ciência"
```

```r
# procurar e trocar
grepl("dados", c("análise de dados", "gráficos"))
sub("a", "A", "banana")    # troca a primeira
gsub("a", "A", "banana")   # troca todas
strsplit("2026-12-15", "-")
```

**Saída:**
```
[1]  TRUE FALSE
[1] "bAnana"
[1] "bAnAnA"
[[1]]
[1] "2026" "12"   "15"  
```

```r
# formatar números dentro de um texto
sprintf("Média: %.2f", 7.4567)
sprintf("%s tem %d anos", "Ana", 8L)
format(1234567.891, big.mark = ".", decimal.mark = ",", nsmall = 2)
```

**Saída:**
```
[1] "Média: 7.46"
[1] "Ana tem 8 anos"
[1] "1.234.567,89"
```

## Matrizes

```r
# matriz: vetor com duas dimensões, preenchido por coluna
m <- matrix(1:6, nrow = 2)
m
dim(m)
```

**Saída:**
```
     [,1] [,2] [,3]
[1,]    1    3    5
[2,]    2    4    6
[1] 2 3
```

```r
# linha, coluna; vazio quer dizer "todas"
m[2, 3]
m[1, ]
m[, 2]
```

**Saída:**
```
[1] 6
[1] 1 3 5
[1] 3 4
```

```r
# transposta e multiplicação de matrizes
t(m)
m %*% t(m)
```

**Saída:**
```
     [,1] [,2]
[1,]    1    2
[2,]    3    4
[3,]    5    6
     [,1] [,2]
[1,]   35   44
[2,]   44   56
```

## Listas

Uma lista guarda **qualquer coisa**, inclusive outras listas. É a estrutura por trás de resultados de modelos, JSON e configurações.

```r
# uma lista com tipos diferentes
aluna <- list(nome = "Ana", idade = 20, notas = c(8, 9, 7.5))
aluna
```

**Saída:**
```
$nome
[1] "Ana"

$idade
[1] 20

$notas
[1] 8.0 9.0 7.5
```

```r
# [[ ]] ou $ tiram o elemento; [ ] devolve uma lista menor
aluna$nome
aluna[["notas"]]
aluna["idade"]
```

**Saída:**
```
[1] "Ana"
[1] 8.0 9.0 7.5
$idade
[1] 20
```

```r
# str() mostra a estrutura de qualquer objeto
str(aluna)
```

**Saída:**
```
List of 3
 $ nome : chr "Ana"
 $ idade: num 20
 $ notas: num [1:3] 8 9 7.5
```

```r
# acrescentar e remover elementos
aluna$curso <- "ADS"
aluna$idade <- NULL
names(aluna)
```

**Saída:**
```
[1] "nome"  "notas" "curso"
```

## Data frames

O data frame é **a** estrutura da análise de dados: uma tabela em que cada coluna é um vetor (com um tipo só) e todas têm o mesmo tamanho.

```r
# criando um data frame
alunos <- data.frame(
  nome  = c("Ana", "Bruno", "Carla", "Davi"),
  idade = c(20, 23, 21, 25),
  nota  = c(8.5, 6.0, 9.2, 7.1),
  curso = c("ADS", "SI", "ADS", "CC")
)
alunos
```

**Saída:**
```
   nome idade nota curso
1   Ana    20  8.5   ADS
2 Bruno    23  6.0    SI
3 Carla    21  9.2   ADS
4  Davi    25  7.1    CC
```

```r
# estrutura e resumo
str(alunos)
summary(alunos)
```

**Saída:**
```
'data.frame':	4 obs. of  4 variables:
 $ nome : chr  "Ana" "Bruno" "Carla" "Davi"
 $ idade: num  20 23 21 25
 $ nota : num  8.5 6 9.2 7.1
 $ curso: chr  "ADS" "SI" "ADS" "CC"
        nome       idade            nota             curso  
 Length   :4   Min.   :20.00   Min.   :6.000   Length   :4  
 N.unique :4   1st Qu.:20.75   1st Qu.:6.825   N.unique :3  
 N.blank  :0   Median :22.00   Median :7.800   N.blank  :0  
 Min.nchar:3   Mean   :22.25   Mean   :7.700   Min.nchar:2  
 Max.nchar:5   3rd Qu.:23.50   3rd Qu.:8.675   Max.nchar:3  
               Max.   :25.00   Max.   :9.200                
```

```r
# uma coluna é um vetor
alunos$nota
mean(alunos$nota)
```

**Saída:**
```
[1] 8.5 6.0 9.2 7.1
[1] 7.7
```

```r
# [linhas, colunas], como na matriz
alunos[2, ]
alunos[, c("nome", "nota")]
alunos[alunos$nota >= 7, ]
```

**Saída:**
```
   nome idade nota curso
2 Bruno    23    6    SI
   nome nota
1   Ana  8.5
2 Bruno  6.0
3 Carla  9.2
4  Davi  7.1
   nome idade nota curso
1   Ana    20  8.5   ADS
3 Carla    21  9.2   ADS
4  Davi    25  7.1    CC
```

```r
# subset() é um jeito mais legível de filtrar
subset(alunos, curso == "ADS", select = c(nome, nota))
```

**Saída:**
```
   nome nota
1   Ana  8.5
3 Carla  9.2
```

```r
# criar coluna nova a partir de outras
alunos$aprovado <- alunos$nota >= 7
alunos
```

**Saída:**
```
   nome idade nota curso aprovado
1   Ana    20  8.5   ADS     TRUE
2 Bruno    23  6.0    SI    FALSE
3 Carla    21  9.2   ADS     TRUE
4  Davi    25  7.1    CC     TRUE
```

```r
# ordenar pela nota, da maior para a menor
alunos[order(alunos$nota, decreasing = TRUE), ]
```

**Saída:**
```
   nome idade nota curso aprovado
3 Carla    21  9.2   ADS     TRUE
1   Ana    20  8.5   ADS     TRUE
4  Davi    25  7.1    CC     TRUE
2 Bruno    23  6.0    SI    FALSE
```

```r
# juntar duas tabelas pela coluna em comum
cursos <- data.frame(curso = c("ADS", "SI", "CC"),
                     turno = c("noite", "manhã", "tarde"))
merge(alunos, cursos, by = "curso")
```

**Saída:**
```
  curso  nome idade nota aprovado turno
1   ADS   Ana    20  8.5     TRUE noite
2   ADS Carla    21  9.2     TRUE noite
3    CC  Davi    25  7.1     TRUE tarde
4    SI Bruno    23  6.0    FALSE manhã
```

```r
# acrescentar linhas: rbind(); colunas: cbind()
nova <- data.frame(nome = "Eva", idade = 22, nota = 8.8, curso = "SI", aprovado = TRUE)
nrow(rbind(alunos, nova))
```

**Saída:**
```
[1] 5
```

## Fatores

Um **fator** é uma variável categórica: o R guarda os valores possíveis (os **níveis**) e usa isso em tabelas, gráficos e modelos.

```r
# fator a partir de um vetor de texto
tamanho <- factor(c("M", "P", "G", "M", "M", "P"))
tamanho
levels(tamanho)
table(tamanho)
```

**Saída:**
```
[1] M P G M M P
Levels: G M P
[1] "G" "M" "P"
tamanho
G M P 
1 3 2 
```

```r
# a ordem dos níveis é alfabética, a não ser que você diga outra
tamanho <- factor(tamanho, levels = c("P", "M", "G"))
table(tamanho)
```

**Saída:**
```
tamanho
P M G 
2 3 1 
```

```r
# fator ordenado permite comparar
satisfacao <- factor(c("baixa", "alta", "média"),
                     levels = c("baixa", "média", "alta"), ordered = TRUE)
satisfacao
satisfacao > "baixa"
```

**Saída:**
```
[1] baixa alta  média
Levels: baixa < média < alta
[1] FALSE  TRUE  TRUE
```

```r
# ⚠️ armadilha: fator com números
f <- factor(c("10", "20", "10"))
as.numeric(f)                  # devolve os códigos internos!
as.numeric(as.character(f))    # o certo
```

**Saída:**
```
[1] 1 2 1
[1] 10 20 10
```

## Datas

```r
# texto no formato ano-mês-dia vira Date
inicio <- as.Date("2026-03-02")
fim <- as.Date("2026-12-15")
fim - inicio
as.numeric(fim - inicio)
```

**Saída:**
```
Time difference of 288 days
[1] 288
```

```r
# partes de uma data e formatos (os nomes saem no idioma do sistema)
format(fim, "%d/%m/%Y")
format(fim, "%B")
weekdays(fim)
seq(inicio, by = "month", length.out = 4)
```

**Saída:**
```
[1] "15/12/2026"
[1] "December"
[1] "Tuesday"
[1] "2026-03-02" "2026-04-02" "2026-05-02" "2026-06-02"
```

```r
# datas em outro formato precisam do molde
as.Date("15/12/2026", format = "%d/%m/%Y")
```

**Saída:**
```
[1] "2026-12-15"
```

## Resumo

- Vetores guardam um tipo só; misturar converte tudo para o tipo "mais geral".
- Índices começam em **1**; negativo remove; lógico filtra.
- Operações são **vetorizadas**: quase nunca é preciso `for`.
- Listas guardam qualquer coisa; `str()` mostra a estrutura.
- Data frame = colunas (vetores) do mesmo tamanho; filtre com `[linhas, colunas]` ou `subset()`.
- Fatores representam categorias; para converter para número, passe antes por `as.character()`.

**Anterior:** [Capítulo 1](01-o-que-e-r.md) · **Próximo:** [Capítulo 3: controle de fluxo, funções e pacotes](03-fluxo-funcoes-pacotes.md)
