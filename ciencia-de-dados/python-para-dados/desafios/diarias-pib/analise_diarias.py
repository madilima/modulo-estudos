# =============================================================
# Faça você mesmo: análise exploratória de dados.csv
# Empenho em diárias e PIB dos municípios gaúchos
#
# Enunciado: ../../../linguagem-r/exercicios/lista-03-diarias-enunciado.md
# Versão em R: ../../../linguagem-r/exercicios/lista-03-diarias.R
#
# Rode a partir desta pasta, com o arquivo da aula em dados/dados.csv
# Colunas: CODIGO, MUNICIPIO, PIB, VALOREMPENHO
# =============================================================

import matplotlib.pyplot as plt
import pandas as pd

# ---- Importar ------------------------------------------------
# uma coluna só? troque o sep por ","
# acentos estranhos ou erro de leitura? acrescente encoding="latin-1"
diarias = pd.read_csv("dados/dados.csv", sep=";")
numeros = ["PIB", "VALOREMPENHO"]
assert {"CODIGO", "MUNICIPIO", *numeros} <= set(diarias.columns), "confira o sep"

# ---- 1. Conhecer a base --------------------------------------
print(diarias.shape)
diarias.info()  # PIB e VALOREMPENHO precisam ser int ou float
print(diarias.head())
for coluna in numeros:
    # números com vírgula decimal viram texto: acrescente decimal="," no read_csv
    assert pd.api.types.is_numeric_dtype(diarias[coluna]), f"{coluna} não é número"
print(diarias.isna().sum())
print("Códigos repetidos:", diarias["CODIGO"].duplicated().sum())

# ---- 2. Distribuição -----------------------------------------
print(diarias[numeros].describe())  # compare mean com 50%, que é a mediana

plt.figure(figsize=(10, 7))
for i, coluna in enumerate(numeros, 1):
    plt.subplot(2, 2, i)
    plt.hist(diarias[coluna].dropna(), bins=20)
    plt.title(coluna)
    plt.ylabel("Municípios")
    plt.subplot(2, 2, i + 2)
    plt.boxplot(diarias[coluna].dropna(), orientation="horizontal")
    plt.title(coluna)
plt.tight_layout()
plt.show()


# ---- 3. Outliers ---------------------------------------------
def fora_do_padrao(valores):
    """Marca o que fica além de 1,5 vez a distância entre os quartis."""
    q1, q3 = valores.quantile([0.25, 0.75])
    distancia = q3 - q1
    return (valores < q1 - 1.5 * distancia) | (valores > q3 + 1.5 * distancia)


fora = fora_do_padrao(diarias["PIB"]) | fora_do_padrao(diarias["VALOREMPENHO"])
print(diarias[fora])

# ---- 4. Quem mais empenha ------------------------------------
maiores = diarias.nlargest(10, "VALOREMPENHO")
print(maiores)
maiores[::-1].plot.barh(x="MUNICIPIO", y="VALOREMPENHO", legend=False)
plt.title("Maiores empenhos em diárias")
plt.xlabel("Valor")
plt.tight_layout()
plt.show()

# ---- 5. Relação entre PIB e empenho --------------------------
plt.scatter(diarias["PIB"], diarias["VALOREMPENHO"])
plt.title("PIB e empenho em diárias")
plt.xlabel("PIB")
plt.ylabel("Empenho em diárias")
plt.show()

print("Pearson:", diarias["PIB"].corr(diarias["VALOREMPENHO"]))

# Spearman usa a ordem, e não o valor: sofre menos com os outliers.
# É a correlação comum, calculada sobre as posições (rank)
completas = diarias.dropna(subset=numeros)
print("Spearman:", completas["PIB"].rank().corr(completas["VALOREMPENHO"].rank()))

# a correlação sem os outliers
sem_fora = diarias[~fora]
print("Pearson sem outliers:", sem_fora["PIB"].corr(sem_fora["VALOREMPENHO"]))

# ---- 6. Empenho em relação ao PIB ----------------------------
# confira a unidade do PIB (R$ ou mil R$) antes de ler isto como porcentagem
diarias["RAZAO"] = diarias["VALOREMPENHO"] / diarias["PIB"]
print(diarias.nlargest(10, "RAZAO"))
