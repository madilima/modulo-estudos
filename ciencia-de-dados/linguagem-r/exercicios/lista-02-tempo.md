# Lista 02: tratar os dados de `tempo.csv` (solução)

Solução comentada do [enunciado](lista-02-tempo-enunciado.md). O código completo, pronto para rodar, está em [lista-02-tempo.R](lista-02-tempo.R). A teoria está no [capítulo 11](../capitulos/11-limpeza-e-tratamento-de-dados.md).

As saídas mostradas aqui são as **saídas reais**, do R 4.6.2. Rode a partir da pasta `linguagem-r`.

---

## 1. Importar e diagnosticar

```r
tempo <- read.csv("dados/tempo.csv", sep = ";", na.strings = "", stringsAsFactors = TRUE)
head(tempo)
summary(tempo)
```

**Saída:**
```
  Aparencia Temperatura Umidade      Vento Jogar
1       sol          85      85      FALSO   nao
2       sol          80      90 VERDADEIRO   nao
3   nublado          83      86      FALSO   sim
4     chuva          70      NA      FALSO   sim
5     chuva          68      80      FALSO   sim
6     chuva          65      70 VERDADEIRO   nao

   Aparencia  Temperatura         Umidade              Vento   Jogar  
 chuva  :5   Min.   :  64.00   Min.   : 65.00   FALSO     :7   nao:5  
 menos  :1   1st Qu.:  69.25   1st Qu.: 70.00   VERDADEIRO:6   sim:9  
 nublado:4   Median :  73.50   Median : 80.00   NAs       :1          
 sol    :4   Mean   : 155.64   Mean   : 88.92                         
             3rd Qu.:  80.75   3rd Qu.: 90.00                         
             Max.   :1220.00   Max.   :200.00                         
                               NAs    :1                              
```

Problemas encontrados:

| Coluna | Problema |
|--------|----------|
| Aparência | um valor "menos", fora do domínio |
| Temperatura | máximo de 1220 °F (o domínio vai até 130) |
| Umidade | máximo de 200 (o domínio vai até 100) e um `NA` |
| Vento | um `NA` |
| Jogar | ok: só "sim" e "nao" |

---

## 2. Aparência fora do domínio

Aparência é categórica: trocamos o valor inválido pela **moda**.

```r
summary(tempo$Aparencia)
moda_aparencia <- names(which.max(table(tempo$Aparencia)))
moda_aparencia
tempo[!tempo$Aparencia %in% c("sol", "nublado", "chuva"), ]$Aparencia <- moda_aparencia
tempo$Aparencia <- factor(tempo$Aparencia)
summary(tempo$Aparencia)
```

**Saída:**
```
  chuva   menos nublado     sol 
      5       1       4       4 
[1] "chuva"
  chuva nublado     sol 
      6       4       4 
```

- `table()` conta cada valor, `which.max()` acha a posição do maior e `names()` devolve o nome: é o jeito de calcular a moda no R (não existe uma função `moda()` pronta; a `mode()` do R diz o tipo do objeto, não a moda estatística).
- `factor()` recria o fator para o nível "menos", agora vazio, sumir.

---

## 3. Temperatura fora do domínio

```r
summary(tempo$Temperatura)
tempo[tempo$Temperatura < -130 | tempo$Temperatura > 130, ]
mediana_temp <- median(tempo$Temperatura[tempo$Temperatura >= -130 & tempo$Temperatura <= 130])
mediana_temp
tempo[tempo$Temperatura < -130 | tempo$Temperatura > 130, ]$Temperatura <- mediana_temp
summary(tempo$Temperatura)
```

**Saída:**
```
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  64.00   69.25   73.50  155.64   80.75 1220.00 
   Aparencia Temperatura Umidade      Vento Jogar
14     chuva        1220     200 VERDADEIRO   nao
[1] 72
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  64.00   69.25   72.00   73.64   78.75   85.00 
```

💡 A mediana foi calculada **só com os valores válidos**. Com o 1220 junto, ela daria 73,5; não muda muito aqui, mas em bases com muitos valores errados a diferença aparece. Repare também na média: 155,64 antes, 73,64 depois. Um único valor absurdo dobrava a média.

---

## 4. Umidade: fora do domínio e `NA`

Os dois problemas recebem o mesmo tratamento, então tratamos juntos.

```r
summary(tempo$Umidade)
validas <- !is.na(tempo$Umidade) & tempo$Umidade >= 0 & tempo$Umidade <= 100
mediana_umid <- median(tempo$Umidade[validas])
mediana_umid
tempo[!validas, ]$Umidade <- mediana_umid
summary(tempo$Umidade)
```

**Saída:**
```
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max.     NAs 
  65.00   71.25   80.00   88.92   90.00  200.00       1 
[1] 80
   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. 
  65.00   71.25   80.00   79.71   85.75   95.00 
```

⚠️ O `!is.na(...)` precisa vir **primeiro** no teste. Comparar `NA >= 0` dá `NA`, e um `NA` dentro de um filtro de linhas gera uma linha cheia de `NA` no resultado. Com `!is.na(tempo$Umidade) & ...`, o `FALSE` do início já decide o resultado para as linhas sem valor.

---

## 5. Vento: `NA`

Vento é categórico: preenchemos com a moda.

```r
summary(tempo$Vento)
tempo[is.na(tempo$Vento), ]$Vento <- names(which.max(table(tempo$Vento)))
summary(tempo$Vento)
```

**Saída:**
```
     FALSO VERDADEIRO        NAs 
         7          6          1 
     FALSO VERDADEIRO 
         8          6 
```

---

## 6. Jogar

```r
summary(tempo$Jogar)
```

**Saída:**
```
nao sim 
  5   9 
```

Só "sim" e "nao", sem `NA`: nada a fazer.

---

## 7. Conferência final

```r
colSums(is.na(tempo))
summary(tempo)
```

**Saída:**
```
  Aparencia Temperatura     Umidade       Vento       Jogar 
          0           0           0           0           0 

   Aparencia  Temperatura       Umidade             Vento   Jogar  
 chuva  :6   Min.   :64.00   Min.   :65.00   FALSO     :8   nao:5  
 nublado:4   1st Qu.:69.25   1st Qu.:71.25   VERDADEIRO:6   sim:9  
 sol    :4   Median :72.00   Median :80.00                         
             Mean   :73.64   Mean   :79.71                         
             3rd Qu.:78.75   3rd Qu.:85.75                         
             Max.   :85.00   Max.   :95.00                         
```

Nenhum `NA`, todas as colunas dentro do domínio e nenhum nível vazio nos fatores.

## Para ir além

1. A linha 14 tinha temperatura **e** umidade erradas ao mesmo tempo. Quando vários campos de uma mesma linha estão errados, às vezes é melhor **remover a linha** do que inventar dois valores. Refaça o exercício removendo-a e compare os resumos.
2. Em vez da mediana geral, preencha a umidade com a mediana **dos dias de mesma Aparência** (dica: `ave()` no R base ou `group_by()` + `mutate()` no `dplyr`).
3. Converta a temperatura para Celsius numa coluna nova: `(F − 32) × 5 / 9`.
