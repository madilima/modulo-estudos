# Lista 01: primeiros passos em R

Soluções comentadas, em nível inicial. O código completo, pronto para rodar, está em [lista-01-basico.R](lista-01-basico.R).

As saídas mostradas aqui são as **saídas reais**, de um teste com o R 4.6.2.

> 💡 Os conjuntos de dados usados aqui (`BOD`, `women`, `iris`, `CO2`) **já vêm com o R**, no pacote `datasets`. Não precisa baixar nem carregar nada.

Conceitos que aparecem na lista:

| Símbolo / função | Para que serve |
|------------------|----------------|
| `<-` | Atribuição: guarda um valor numa variável (`x <- 5`) |
| `class()` | Diz o tipo/classe de um objeto |
| `if / else` | Executa um bloco ou outro, dependendo de um teste lógico |
| `1:10` | Cria a sequência de 1 até 10 |
| `%%` | Resto da divisão (`7 %% 2` dá `1`) |
| `vetor[condição]` | Filtra um vetor, ficando só com as posições `TRUE` |
| `tabela[linhas, colunas]` | Seleciona partes de um data frame |
| `$` | Pega uma coluna do data frame (`iris$Sepal.Width`) |
| `head()` / `tail()` | Primeiras / últimas linhas |
| `nrow()`, `ncol()`, `rownames()`, `colnames()` | Informações sobre a tabela |

---

## Exercício 1: idades de Ana e Paulo

> Crie duas variáveis Ana e Paulo com as idades 8 e 12. As variáveis devem ser do tipo inteiro. Imprima "A menina é mais velha" ou "O menino é mais velho" como resultado de um teste lógico.

```r
Ana <- 8L
Paulo <- 12L

class(Ana)    # "integer"

if (Ana > Paulo) {
  print("A menina é mais velha")
} else {
  print("O menino é mais velho")
}
```

**Saída:**
```
[1] "O menino é mais velho"
```

**Explicação**

- `<-` é o jeito tradicional de atribuir valores no R. (`=` também funciona, mas `<-` é o mais usado.)
- ⚠️ **O `L` é o detalhe importante.** Se você escrever só `8`, o R guarda como `numeric` (número decimal). Com `8L`, ele guarda como `integer`, que é o que o exercício pede. Você confere com `class(Ana)`.
- `Ana > Paulo` é o **teste lógico**: o resultado é `TRUE` ou `FALSE`. Como 8 não é maior que 12, dá `FALSE`, e o R executa o bloco do `else`.

---

## Exercício 2: classe do objeto BOD

> BOD é um objeto existente no R. Verifique qual a classe deste objeto.

```r
class(BOD)
```

**Saída:**
```
[1] "data.frame"
```

**Explicação**

- `class()` responde "que tipo de coisa é essa?".
- **data.frame** é uma tabela: linhas e colunas, como uma planilha. O `BOD` tem 6 linhas e 2 colunas (`Time` e `demand`). Digite `BOD` no console para ver a tabela.

---

## Exercício 3: vetor de 1 a 10, só os pares

> Crie um vetor com os números de 1 a 10 e imprima os valores pares.

```r
numeros <- 1:10
pares <- numeros[numeros %% 2 == 0]
print(pares)
```

**Saída:**
```
[1]  2  4  6  8 10
```

**Explicação, passo a passo**

1. `1:10` cria o vetor `1 2 3 4 5 6 7 8 9 10`. (Também daria para usar `c(1, 2, 3, ..., 10)` ou `seq(1, 10)`.)
2. `numeros %% 2` calcula o **resto da divisão por 2** de cada número: `1 0 1 0 1 0 1 0 1 0`.
3. `numeros %% 2 == 0` compara cada resto com zero: `FALSE TRUE FALSE TRUE ...`.
4. Colocando esse resultado entre colchetes, `numeros[...]`, o R devolve **só as posições que deram `TRUE`**, ou seja, os pares.

> 💡 Isso se chama **indexação lógica**. É um dos recursos mais usados no R, e repare que não foi preciso nenhum `for`: o R aplica a operação no vetor inteiro de uma vez.

---

## Exercício 4: as 10 últimas linhas de `women`

> women é um dataframe existente no R. Imprima as 10 últimas linhas.

```r
tail(women, 10)
```

**Saída:**
```
   height weight
6      63    129
7      64    132
8      65    135
9      66    139
10     67    142
11     68    146
12     69    150
13     70    154
14     71    159
15     72    164
```

**Explicação**

- `tail()` mostra o **final** da tabela; `head()` mostra o **começo**. Sem o número, os dois mostram 6 linhas por padrão.
- O `women` tem 15 linhas (altura e peso de 15 mulheres), então as 10 últimas vão da linha 6 até a 15.

---

## Exercício 5: gráfico do `iris`, linhas 50 a 100

> Use a função plot para produzir um gráfico dos atributos Sepal.Width e Petal.Length do conjunto Iris, apenas das linhas 50 até 100.

```r
iris_parte <- iris[50:100, ]

plot(
  x    = iris_parte$Sepal.Width,
  y    = iris_parte$Petal.Length,
  main = "Iris: linhas 50 a 100",
  xlab = "Sepal.Width (largura da sépala)",
  ylab = "Petal.Length (comprimento da pétala)",
  pch  = 19,
  col  = "darkgreen"
)
```

**Explicação**

- `iris[50:100, ]` usa o formato **`tabela[linhas, colunas]`**. Antes da vírgula vão as linhas (50 até 100); depois da vírgula, nada, o que significa "todas as colunas".
- `iris_parte$Sepal.Width` pega só a coluna `Sepal.Width`. O `$` é o jeito de acessar uma coluna pelo nome.
- `plot(x, y)` faz um **gráfico de dispersão**: cada flor vira um ponto. Os outros argumentos são opcionais e só deixam o gráfico mais legível:
  - `main`: título; `xlab` e `ylab`: nomes dos eixos;
  - `pch = 19`: formato do ponto (bolinha cheia);
  - `col`: cor.
- No RStudio, o gráfico aparece na aba **Plots**.

**Resultado:**

![Gráfico de dispersão de Sepal.Width por Petal.Length, linhas 50 a 100 do iris](img/lista-01-ex5-iris.png)

> 📌 Está vendo o ponto isolado lá embaixo, à direita (largura 3.3, pétala 1.4)? É a **linha 50**, a última flor da espécie *setosa*, que tem pétalas bem menores. As linhas 51 a 100 são todas da espécie *versicolor*.

> ✅ Versão mais curta, que também resolve: `plot(iris$Sepal.Width[50:100], iris$Petal.Length[50:100])`

---

## Exercício 6: somar dois vetores

> Crie dois vetores de tamanhos iguais, some as posições equivalentes e imprima o resultado.

```r
vetor_a <- c(1, 2, 3, 4, 5)
vetor_b <- c(10, 20, 30, 40, 50)

soma <- vetor_a + vetor_b
print(soma)
```

**Saída:**
```
[1] 11 22 33 44 55
```

**Explicação**

- `c()` ("combine") junta valores num vetor.
- No R, `vetor_a + vetor_b` **já soma posição por posição**: 1+10, 2+20, 3+30... Isso se chama **operação vetorizada**. Em outras linguagens você precisaria de um laço `for`.
- `length(vetor_a) == length(vetor_b)` confirma que os tamanhos são iguais (`TRUE`).

> ⚠️ Se os vetores tiverem tamanhos diferentes, o R **repete o menor** para completar e mostra um aviso (*warning*). Por isso o exercício pede tamanhos iguais.

---

## Exercício 7: informações do `CO2`

> Imprima o número de linhas, de colunas, nomes das linhas e nomes das colunas do conjunto CO2.

```r
nrow(CO2)
ncol(CO2)
rownames(CO2)
colnames(CO2)
```

**Saída:**
```
[1] 84
[1] 5
 [1] "1"  "2"  "3"  ... "84"
[1] "Plant"     "Type"      "Treatment" "conc"      "uptake"
```

(A saída de `rownames()` foi encurtada aqui: ela lista os 84 nomes, de `"1"` a `"84"`.)

**Explicação**

| Função | Responde |
|--------|----------|
| `nrow()` | Quantas linhas? |
| `ncol()` | Quantas colunas? |
| `rownames()` | Como as linhas se chamam? |
| `colnames()` | Como as colunas se chamam? |

- Quando uma tabela não tem nomes próprios nas linhas, o R usa os números delas como nomes, em texto: `"1"`, `"2"`... É o caso do `CO2`.
- 💡 `dim(CO2)` devolve linhas e colunas de uma vez: `84 5`. E `names(CO2)` é sinônimo de `colnames(CO2)` para data frames.
