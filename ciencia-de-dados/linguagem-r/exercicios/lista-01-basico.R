# =============================================================
# Lista 01 - Primeiros passos em R
# Explicação de cada exercício: lista-01-basico.md
# Dica: no RStudio, coloque o cursor numa linha e aperte
# Ctrl + Enter (Windows) ou Cmd + Enter (Mac) para rodar só ela.
# =============================================================


# -------------------------------------------------------------
# Exercício 1: idades de Ana e Paulo (inteiros) + teste lógico
# -------------------------------------------------------------

# O "L" depois do número diz ao R que o valor é inteiro (integer).
# Sem o L, o R guardaria 8 como número decimal (numeric/double).
Ana <- 8L
Paulo <- 12L

# Conferindo o tipo das variáveis
class(Ana)    # "integer"
class(Paulo)  # "integer"

# Teste lógico: Ana é mais velha que Paulo?
if (Ana > Paulo) {
  print("A menina é mais velha")
} else {
  print("O menino é mais velho")
}
# Resultado: "O menino é mais velho"


# -------------------------------------------------------------
# Exercício 2: classe do objeto BOD
# -------------------------------------------------------------

# BOD já vem com o R (pacote "datasets"), não precisa carregar nada.
class(BOD)  # "data.frame"

# Opcional: ver o conteúdo para entender o que é
BOD


# -------------------------------------------------------------
# Exercício 3: vetor de 1 a 10 e imprimir só os pares
# -------------------------------------------------------------

numeros <- 1:10   # o ":" cria a sequência 1, 2, 3, ..., 10
numeros

# %% é o operador de RESTO da divisão.
# Um número é par quando o resto da divisão por 2 é zero.
numeros %% 2 == 0   # mostra TRUE/FALSE para cada posição

# Usando esse TRUE/FALSE entre colchetes, ficam só os TRUE
pares <- numeros[numeros %% 2 == 0]
print(pares)  # 2 4 6 8 10


# -------------------------------------------------------------
# Exercício 4: as 10 últimas linhas do data frame women
# -------------------------------------------------------------

# head() mostra o começo; tail() mostra o final.
# O segundo argumento diz quantas linhas queremos.
tail(women, 10)


# -------------------------------------------------------------
# Exercício 5: gráfico de Sepal.Width x Petal.Length (iris),
# usando só as linhas 50 até 100
# -------------------------------------------------------------

# iris[linhas, colunas] -> deixar a parte das colunas vazia
# significa "todas as colunas".
iris_parte <- iris[50:100, ]

plot(
  x    = iris_parte$Sepal.Width,    # eixo horizontal
  y    = iris_parte$Petal.Length,   # eixo vertical
  main = "Iris: linhas 50 a 100",   # título
  xlab = "Sepal.Width (largura da sépala)",
  ylab = "Petal.Length (comprimento da pétala)",
  pch  = 19,                        # bolinha preenchida
  col  = "darkgreen"
)


# -------------------------------------------------------------
# Exercício 6: somar dois vetores do mesmo tamanho
# -------------------------------------------------------------

vetor_a <- c(1, 2, 3, 4, 5)
vetor_b <- c(10, 20, 30, 40, 50)

# Conferindo se os tamanhos são iguais
length(vetor_a) == length(vetor_b)  # TRUE

# No R, a soma de vetores já acontece posição por posição
soma <- vetor_a + vetor_b
print(soma)  # 11 22 33 44 55


# -------------------------------------------------------------
# Exercício 7: informações do conjunto de dados CO2
# -------------------------------------------------------------

nrow(CO2)       # número de linhas: 84
ncol(CO2)       # número de colunas: 5
rownames(CO2)   # nomes das linhas: "1", "2", ..., "84"
colnames(CO2)   # nomes das colunas: "Plant" "Type" "Treatment" "conc" "uptake"

# Atalho: dim() mostra linhas e colunas de uma vez
dim(CO2)        # 84 5
