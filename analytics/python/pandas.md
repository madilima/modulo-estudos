# Pandas

> **Módulo:** Pandas — leitura, limpeza, transformação e combinação de dados tabulares

---

## 1. Introdução ao Pandas

**Pandas** é a biblioteca de manipulação e análise de dados tabulares em Python. É construída em cima do NumPy, mas trabalha com **rótulos** (nomes de colunas e índices) em vez de apenas posições numéricas.

| NumPy | Pandas |
|---|---|
| Array homogêneo (um `dtype`) | Cada coluna pode ter seu tipo |
| Acesso por posição | Acesso por **rótulo** e por posição |
| Sem cabeçalho | Colunas e índice nomeados |
| Cálculo numérico puro | Dados reais: texto, datas, faltantes |

As duas estruturas centrais:

- **Series** → uma coluna (vetor 1D rotulado)
- **DataFrame** → uma tabela (conjunto de Series compartilhando o mesmo índice)

```python
import pandas as pd
import numpy as np

print(pd.__version__)
```

> O apelido `pd` é convenção universal — use sempre.

---

## 2. Séries

Uma `Series` é um array 1D com **índice**.

```python
s = pd.Series([10, 20, 30, 40])
print(s)
# 0    10
# 1    20
# 2    30
# 3    40
# dtype: int64
```

### Índice personalizado

```python
vendas = pd.Series([120, 340, 90],
                   index=["Mouse", "Teclado", "Cabo"])

vendas["Teclado"]        # 340   → por rótulo
vendas.iloc[1]           # 340   → por posição
```

### A partir de um dicionário

```python
s = pd.Series({"Ana": 8.5, "Bruno": 7.0, "Carla": 9.2})
# as chaves viram o índice
```

### Atributos e operações

```python
vendas.values        # array([120, 340,  90])  → o array NumPy por baixo
vendas.index         # Index(['Mouse', 'Teclado', 'Cabo'], dtype='object')
vendas.dtype         # int64
vendas.size          # 3
vendas.name = "vendas_jan"

vendas * 2           # vetorizado, mantém o índice
vendas[vendas > 100] # filtro booleano → Mouse e Teclado
vendas.sum()         # 550
vendas.mean()        # 183.33
```

### Alinhamento por índice

Esta é a diferença mais importante em relação ao NumPy: operações entre Series **alinham pelos rótulos**, não pela posição.

```python
a = pd.Series([1, 2, 3], index=["x", "y", "z"])
b = pd.Series([10, 20, 30], index=["z", "y", "x"])

a + b
# x    31    → 1 + 30 (casou pelo rótulo 'x', não pela posição)
# y    22
# z    13
```

Rótulos sem par viram `NaN`:

```python
c = pd.Series([1, 2], index=["x", "w"])
a + c
# w    NaN
# x      2.0
# y    NaN
# z    NaN
```

---

## 3. DataFrames

Um `DataFrame` é uma tabela: linhas (índice) × colunas (rótulos).

### A partir de dicionário de listas — a forma mais comum

```python
df = pd.DataFrame({
    "produto": ["Mouse", "Teclado", "Monitor", "Cabo"],
    "preco":   [45.0, 120.0, 890.0, 15.0],
    "estoque": [30, 12, 5, 100],
    "setor":   ["Perif", "Perif", "Tela", "Acess"]
})
print(df)
#    produto  preco  estoque  setor
# 0    Mouse   45.0       30  Perif
# 1  Teclado  120.0       12  Perif
# 2  Monitor  890.0        5   Tela
# 3     Cabo   15.0      100  Acess
```

### Outras formas de criar

```python
# lista de dicionários (cada dict é uma linha)
pd.DataFrame([{"a": 1, "b": 2}, {"a": 3, "b": 4}])

# lista de listas + nomes de colunas
pd.DataFrame([[1, 2], [3, 4]], columns=["a", "b"])

# a partir de array NumPy
pd.DataFrame(np.random.rand(3, 2), columns=["x", "y"])
```

### Selecionar colunas

```python
df["preco"]                  # Series (uma coluna)
df[["produto", "preco"]]     # DataFrame (colchete duplo!)
df.preco                     # funciona, mas evite: quebra com espaços/nomes reservados
```

### Criar e remover colunas

```python
df["total"] = df["preco"] * df["estoque"]        # nova coluna calculada
df["ativo"] = True                               # valor único → broadcast
df["faixa"] = np.where(df["preco"] > 100, "Alto", "Baixo")

df = df.drop(columns=["ativo"])                  # remove coluna
df = df.drop(index=[0])                          # remove linha
```

### Índice

```python
df.set_index("produto")          # usa a coluna como índice
df.reset_index()                 # devolve o índice para coluna e recria 0..n
df.set_index("produto", inplace=True)
```

> Prefira `df = df.metodo(...)` a `inplace=True` — encadeia melhor e é o caminho que o pandas está favorecendo.

---

## 4. Ler e Salvar no Pandas

### Leitura

```python
df = pd.read_csv("dados.csv")
df = pd.read_excel("planilha.xlsx", sheet_name="Vendas")
df = pd.read_json("dados.json")
df = pd.read_parquet("dados.parquet")
df = pd.read_sql("SELECT * FROM vendas", conexao)
df = pd.read_clipboard()                   # cola o que estiver copiado
```

### Parâmetros que resolvem 90% dos problemas de CSV

```python
df = pd.read_csv(
    "dados.csv",
    sep=";",                  # separador (padrão é ',')
    decimal=",",              # vírgula decimal (padrão brasileiro)
    encoding="latin-1",       # quando aparece caractere estranho (ou "utf-8")
    thousands=".",            # separador de milhar
    parse_dates=["data"],     # já converte para datetime
    dayfirst=True,            # 01/02/2024 = 1 de fevereiro
    na_values=["-", "N/A", "sem dados"],   # o que tratar como faltante
    usecols=["data", "valor"],             # lê só essas colunas
    nrows=1000,               # lê só as primeiras linhas (teste rápido)
    index_col=0               # usa a 1ª coluna como índice
)
```

| Erro comum | Causa | Solução |
|---|---|---|
| Tudo em uma coluna só | Separador errado | `sep=";"` |
| `UnicodeDecodeError` | Encoding | `encoding="latin-1"` |
| Número virou texto | Vírgula decimal | `decimal=","` |
| Data como string | Não convertida | `parse_dates=[...]` |

### Escrita

```python
df.to_csv("saida.csv", index=False)                   # index=False evita coluna extra
df.to_csv("saida.csv", index=False, sep=";", decimal=",", encoding="utf-8-sig")
df.to_excel("saida.xlsx", index=False, sheet_name="Resultado")
df.to_json("saida.json", orient="records", force_ascii=False)
df.to_parquet("saida.parquet")                        # rápido e comprimido
```

> `index=False` é quase sempre o que você quer ao salvar CSV — senão o índice vira uma coluna `Unnamed: 0` na próxima leitura.

---

## 5. Head, Tail, Shape, Info e Describe

O primeiro contato com qualquer base nova:

```python
df.head()          # 5 primeiras linhas (df.head(10) para 10)
df.tail(3)         # 3 últimas
df.sample(5)       # 5 aleatórias — melhor para detectar problemas espalhados
df.shape           # (4, 5) → (linhas, colunas)
df.columns         # nomes das colunas
df.index           # o índice
df.dtypes          # tipo de cada coluna
```

### `info()` — o raio-x

```python
df.info()
# <class 'pandas.core.frame.DataFrame'>
# RangeIndex: 4 entries, 0 to 3
# Data columns (total 5 columns):
#  #   Column   Non-Null Count  Dtype
# ---  ------   --------------  -----
#  0   produto  4 non-null      object
#  1   preco    4 non-null      float64
#  2   estoque  4 non-null      int64
# dtypes: float64(1), int64(1), object(1)
# memory usage: 224.0 bytes
```

Leia o `Non-Null Count`: se for menor que o total de linhas, **há valores faltantes**.

### `describe()` — estatística descritiva

```python
df.describe()             # só colunas numéricas: count, mean, std, min, quartis, max
df.describe(include="object")   # colunas de texto: count, unique, top, freq
df.describe(include="all")      # tudo
```

### Contagens e valores únicos

```python
df["setor"].value_counts()                  # frequência de cada categoria
df["setor"].value_counts(normalize=True)    # em proporção (0 a 1)
df["setor"].unique()                        # array com os valores distintos
df["setor"].nunique()                       # quantos distintos
df.duplicated().sum()                       # quantas linhas duplicadas
df.isna().sum()                             # faltantes por coluna
```

---

## 6. Loc e Iloc

| | `.loc` | `.iloc` |
|---|---|---|
| Seleciona por | **Rótulo** (nome) | **Posição** (número) |
| Fim do slice | **Inclusivo** | Exclusivo |
| Aceita booleano | Sim | Não (só array puro) |

### `.loc` — por rótulo

```python
df.loc[0]                          # linha de rótulo 0 (Series)
df.loc[0:2]                        # linhas 0, 1 E 2 → o fim ENTRA
df.loc[0, "preco"]                 # valor único
df.loc[:, "preco"]                 # coluna inteira
df.loc[0:2, ["produto", "preco"]]  # recorte de linhas e colunas
df.loc[df["preco"] > 100]          # filtro booleano
df.loc[df["preco"] > 100, "estoque"]   # filtra linhas e escolhe a coluna
```

### `.iloc` — por posição

```python
df.iloc[0]              # 1ª linha
df.iloc[0:2]            # linhas 0 e 1 → o fim NÃO entra
df.iloc[0, 1]           # 1ª linha, 2ª coluna
df.iloc[:, 0]           # 1ª coluna inteira
df.iloc[-1]             # última linha
df.iloc[[0, 2], [0, 1]] # linhas 0 e 2, colunas 0 e 1
```

### A diferença na prática

```python
df2 = df.set_index("produto")

df2.loc["Teclado"]      # funciona → busca pelo nome
df2.iloc[1]             # funciona → segunda linha
df2.loc[1]              # KeyError: 1 não é um rótulo do índice
```

### Atribuição segura

Sempre use `.loc` para alterar valores — evita o `SettingWithCopyWarning`.

```python
df.loc[df["estoque"] < 10, "status"] = "Repor"     # correto
df[df["estoque"] < 10]["status"] = "Repor"         # ERRADO: altera uma cópia
```

---

## 7. Filtrando Dados

### Filtro booleano

```python
df[df["preco"] > 100]
df[df["setor"] == "Perif"]
df[df["produto"].str.startswith("M")]
```

### Combinando condições

Use `&`, `|`, `~` **com parênteses** — `and`/`or` não funcionam.

```python
df[(df["preco"] > 50) & (df["estoque"] < 30)]      # E
df[(df["setor"] == "Tela") | (df["preco"] < 20)]   # OU
df[~(df["setor"] == "Perif")]                      # NÃO
```

### `isin` — vários valores de uma vez

```python
df[df["setor"].isin(["Perif", "Tela"])]
df[~df["setor"].isin(["Acess"])]        # tudo menos Acess
```

### `between`

```python
df[df["preco"].between(50, 500)]        # inclusivo nas duas pontas
```

### Filtros de texto

```python
df[df["produto"].str.contains("o", case=False, na=False)]
df[df["produto"].str.len() > 5]
df[df["produto"].str.endswith("r")]
```

> `na=False` evita erro quando a coluna tem valores faltantes.

### `query` — sintaxe em string

```python
df.query("preco > 100")
df.query("preco > 100 and estoque < 20")
df.query("setor in ['Perif', 'Tela']")

limite = 100
df.query("preco > @limite")             # @ referencia variável Python
```

### Maiores e menores

```python
df.nlargest(3, "preco")        # 3 mais caros
df.nsmallest(2, "estoque")     # 2 com menos estoque
```

---

## 8. Sort Values

```python
df.sort_values("preco")                          # crescente (padrão)
df.sort_values("preco", ascending=False)         # decrescente
df.sort_values(["setor", "preco"])               # por várias colunas, na ordem
df.sort_values(["setor", "preco"], ascending=[True, False])   # critério por coluna
df.sort_values("preco", na_position="first")     # onde ficam os NaN (padrão: 'last')
```

### Ordenar pelo índice

```python
df.sort_index()                     # pelo índice das linhas
df.sort_index(axis=1)               # ordena os NOMES das colunas
```

### Reiniciar o índice depois de ordenar

Ordenar **não renumera** o índice — ele acompanha a linha:

```python
ranking = df.sort_values("preco", ascending=False).reset_index(drop=True)
# drop=True descarta o índice antigo em vez de virar coluna
```

### Ranking

```python
df["posicao"] = df["preco"].rank(ascending=False)              # 1.0, 2.0...
df["posicao"] = df["preco"].rank(method="dense").astype(int)   # sem pular números
```

---

## 9. Formatando Colunas

### Renomear

```python
df = df.rename(columns={"preco": "preco_unitario", "setor": "categoria"})
df.columns = ["produto", "preco", "estoque", "setor", "total"]   # substitui todas
```

### Padronizar nomes (limpeza inicial recomendada)

```python
df.columns = (df.columns
              .str.strip()          # tira espaços das pontas
              .str.lower()          # minúsculas
              .str.replace(" ", "_")
              .str.normalize("NFKD").str.encode("ascii", "ignore").str.decode("utf-8"))
# "Valor Total (R$) " → "valor_total_(r$)"
```

### Reordenar colunas

```python
df = df[["produto", "setor", "preco", "estoque"]]
```

### Métodos `.str` (só em colunas de texto)

```python
df["produto"].str.upper()
df["produto"].str.lower()
df["produto"].str.title()            # Primeira Letra Maiúscula
df["produto"].str.strip()            # remove espaços das bordas
df["produto"].str.replace("-", " ")
df["produto"].str.slice(0, 3)        # 3 primeiros caracteres
df["produto"].str[:3]                # equivalente
df["email"].str.split("@").str[1]    # domínio do email
df["cpf"].str.zfill(11)              # completa com zeros à esquerda
```

### Formatação de exibição

```python
pd.set_option("display.float_format", "R$ {:,.2f}".format)
pd.set_option("display.max_columns", None)      # mostra todas as colunas
pd.set_option("display.max_rows", 100)

# formatar só para visualizar (não altera os dados)
df.style.format({"preco": "R$ {:,.2f}", "margem": "{:.1%}"})
```

### Arredondar de verdade

```python
df["preco"] = df["preco"].round(2)
df = df.round({"preco": 2, "margem": 3})
```

---

## 10. Astype, Isna, Fillna e Dropna

### `astype` — converter tipos

```python
df["estoque"] = df["estoque"].astype(float)
df["codigo"] = df["codigo"].astype(str)
df["setor"] = df["setor"].astype("category")     # economiza muita memória
df = df.astype({"preco": float, "estoque": int})  # várias de uma vez
```

Quando o texto não é limpo, `astype` quebra — use `to_numeric`:

```python
pd.to_numeric(df["valor"], errors="coerce")    # o que não converter vira NaN
pd.to_numeric(df["valor"], errors="ignore")    # deixa como está
```

Caso clássico brasileiro:

```python
df["valor"] = (df["valor"].astype(str)
               .str.replace("R$", "", regex=False)
               .str.replace(".", "", regex=False)     # milhar
               .str.replace(",", ".", regex=False)    # decimal
               .str.strip()
               .astype(float))
# "R$ 1.250,50" → 1250.50
```

### Detectar faltantes

```python
df.isna()                     # DataFrame de True/False
df.isna().sum()               # total por coluna
df.isna().sum().sum()         # total geral
df.isna().mean() * 100        # percentual por coluna
df["preco"].notna()           # o inverso
df[df["preco"].isna()]        # as linhas com faltante
```

> `isna()` e `isnull()` são idênticos — o mesmo vale para `notna()`/`notnull()`.

### `fillna` — preencher

```python
df["preco"].fillna(0)
df["preco"].fillna(df["preco"].mean())      # média
df["preco"].fillna(df["preco"].median())    # mediana — melhor com outliers
df["setor"].fillna("Não informado")
df["setor"].fillna(df["setor"].mode()[0])   # valor mais frequente

df.fillna({"preco": 0, "setor": "Outro"})   # regra por coluna

df["temperatura"].ffill()      # repete o último valor válido (séries temporais)
df["temperatura"].bfill()      # usa o próximo valor válido
df["temperatura"].interpolate()  # interpola linearmente
```

### `dropna` — remover

```python
df.dropna()                              # remove linha com QUALQUER NaN
df.dropna(how="all")                     # só se a linha estiver toda vazia
df.dropna(subset=["preco"])              # só olha essa coluna
df.dropna(axis=1)                        # remove COLUNAS com NaN
df.dropna(thresh=3)                      # mantém linhas com pelo menos 3 preenchidas
```

### Duplicados

```python
df.duplicated().sum()                              # quantas duplicadas
df.drop_duplicates()                               # remove linhas idênticas
df.drop_duplicates(subset=["cpf"], keep="last")    # por coluna-chave
```

| Situação | Estratégia |
|---|---|
| Poucos faltantes (<5%) | `dropna()` |
| Coluna numérica | `fillna(mediana)` |
| Coluna categórica | `fillna("Não informado")` |
| Série temporal | `ffill()` ou `interpolate()` |
| Coluna quase toda vazia | remover a coluna |

---

## 11. Apply e Map

### `map` — só em Series

```python
# com dicionário: substituição/tradução
df["setor"] = df["setor"].map({"Perif": "Periféricos", "Tela": "Monitores"})
# valores fora do dicionário viram NaN

# com função
df["preco_com_imposto"] = df["preco"].map(lambda p: p * 1.1)
```

### `apply` em Series

```python
def classificar(preco):
    if preco > 500:
        return "Premium"
    elif preco > 100:
        return "Intermediário"
    return "Básico"

df["faixa"] = df["preco"].apply(classificar)
df["faixa"] = df["preco"].apply(lambda p: "Caro" if p > 100 else "Barato")
```

### `apply` em DataFrame

```python
df[["preco", "estoque"]].apply(sum)              # padrão axis=0 → por coluna
df[["preco", "estoque"]].apply(sum, axis=1)      # por linha

# usando várias colunas na mesma regra
df["valor_estoque"] = df.apply(lambda linha: linha["preco"] * linha["estoque"], axis=1)
```

> `apply(axis=1)` é o mais lento do pandas. Se a operação for vetorizável, prefira `df["preco"] * df["estoque"]` — pode ser 100x mais rápido.

### `replace`

```python
df["setor"].replace("Perif", "Periféricos")
df.replace({"Sim": True, "Não": False})
df["nota"].replace(-1, np.nan)                  # marca sentinela como faltante
```

### `np.where` e `pd.cut`

```python
df["status"] = np.where(df["estoque"] < 10, "Repor", "OK")

df["faixa"] = pd.cut(df["preco"],
                     bins=[0, 100, 500, np.inf],
                     labels=["Baixo", "Médio", "Alto"])

df["quartil"] = pd.qcut(df["preco"], 4, labels=["Q1", "Q2", "Q3", "Q4"])
```

| Método | Onde usa | Quando |
|---|---|---|
| `map` | Series | Dicionário de tradução, função simples |
| `apply` | Series/DataFrame | Lógica com `if/else`, várias colunas |
| `replace` | Ambos | Trocar valores pontuais |
| `np.where` | Ambos | Condição binária vetorizada |
| `pd.cut` | Series | Transformar numérico em faixas |

---

## 12. Funções de Agregação

### Direto na coluna

```python
df["preco"].sum()      df["preco"].mean()     df["preco"].median()
df["preco"].min()      df["preco"].max()      df["preco"].std()
df["preco"].count()    # ignora NaN
df["preco"].quantile(0.75)
```

### `groupby` — a ferramenta principal

O padrão é **dividir → aplicar → combinar**.

```python
df.groupby("setor")["preco"].mean()
# setor
# Acess     15.0
# Perif     82.5
# Tela     890.0

df.groupby("setor")["preco"].agg(["count", "mean", "sum", "max"])
df.groupby(["setor", "faixa"])["preco"].sum()     # agrupamento múltiplo
```

### `agg` com regras por coluna

```python
df.groupby("setor").agg({
    "preco": ["mean", "max"],
    "estoque": "sum"
})
```

### Nomeando as colunas do resultado (named aggregation)

```python
resumo = df.groupby("setor").agg(
    qtd_produtos=("produto", "count"),
    preco_medio=("preco", "mean"),
    estoque_total=("estoque", "sum")
).reset_index()
#    setor  qtd_produtos  preco_medio  estoque_total
# 0  Acess             1         15.0            100
# 1  Perif             2         82.5             42
# 2   Tela             1        890.0              5
```

> `reset_index()` depois do `groupby` transforma o grupo de volta em coluna — quase sempre é o que você quer.

### `transform` — devolve no formato original

```python
df["media_setor"] = df.groupby("setor")["preco"].transform("mean")
df["desvio_da_media"] = df["preco"] - df["media_setor"]
# transform mantém uma linha por registro; agg reduz o grupo a uma linha
```

### `pivot_table`

```python
pd.pivot_table(df,
               values="preco",
               index="setor",
               columns="faixa",
               aggfunc="mean",
               fill_value=0,
               margins=True)          # adiciona totais
```

### `crosstab` — tabela de frequência

```python
pd.crosstab(df["setor"], df["faixa"])
pd.crosstab(df["setor"], df["faixa"], normalize="index")   # em percentual por linha
```

---

## 13. Funções de Data

### Converter para datetime

```python
df["data"] = pd.to_datetime(df["data"])
df["data"] = pd.to_datetime(df["data"], format="%d/%m/%Y")   # explícito é mais rápido e seguro
df["data"] = pd.to_datetime(df["data"], dayfirst=True, errors="coerce")
# errors="coerce" → o que não converter vira NaT (o NaN das datas)
```

### O acessador `.dt`

```python
df["ano"]      = df["data"].dt.year
df["mes"]      = df["data"].dt.month
df["dia"]      = df["data"].dt.day
df["hora"]     = df["data"].dt.hour
df["dia_sem"]  = df["data"].dt.dayofweek          # 0 = segunda
df["nome_dia"] = df["data"].dt.day_name()         # 'Monday'
df["nome_mes"] = df["data"].dt.month_name()
df["trimestre"]= df["data"].dt.quarter
df["semana"]   = df["data"].dt.isocalendar().week
df["fim_semana"] = df["data"].dt.dayofweek >= 5
df["mes_ano"]  = df["data"].dt.to_period("M")     # 2024-03
df["so_data"]  = df["data"].dt.date
```

### Formatar

```python
df["data"].dt.strftime("%d/%m/%Y")       # '15/03/2024'
df["data"].dt.strftime("%Y-%m")          # '2024-03'
```

### Aritmética com datas

```python
hoje = pd.Timestamp.today()

df["dias_desde"] = (hoje - df["data"]).dt.days
df["vencimento"] = df["data"] + pd.Timedelta(days=30)
df["proximo_mes"] = df["data"] + pd.DateOffset(months=1)
df["idade"] = ((hoje - df["nascimento"]).dt.days / 365.25).astype(int)
```

### Filtrar por período

```python
df[df["data"].dt.year == 2024]
df[df["data"] > "2024-01-01"]
df[df["data"].between("2024-01-01", "2024-03-31")]

df = df.set_index("data")
df.loc["2024"]              # o ano inteiro
df.loc["2024-03"]           # só março
df.loc["2024-01":"2024-06"] # intervalo
```

### `resample` — agregar por período (exige índice datetime)

```python
df = df.set_index("data")

df["valor"].resample("D").sum()      # por dia
df["valor"].resample("W").mean()     # por semana
df["valor"].resample("ME").sum()     # por mês (fim do mês)
df["valor"].resample("QE").sum()     # por trimestre
df["valor"].resample("YE").sum()     # por ano
```

### Gerar sequências de datas

```python
pd.date_range("2024-01-01", periods=12, freq="ME")
pd.date_range("2024-01-01", "2024-12-31", freq="D")
```

---

## 14. Concat

`concat` **empilha** DataFrames — não cruza chaves.

### Vertical (mais linhas) — `axis=0`, o padrão

```python
jan = pd.DataFrame({"produto": ["Mouse"], "vendas": [120]})
fev = pd.DataFrame({"produto": ["Mouse"], "vendas": [150]})

pd.concat([jan, fev])                          # índices repetidos: 0, 0
pd.concat([jan, fev], ignore_index=True)       # renumera: 0, 1
```

### Identificando a origem

```python
pd.concat([jan, fev], keys=["jan", "fev"])     # cria índice hierárquico

# ou uma coluna explícita, mais prático:
jan["mes"] = "jan"; fev["mes"] = "fev"
pd.concat([jan, fev], ignore_index=True)
```

### Horizontal (mais colunas) — `axis=1`

```python
pd.concat([df_a, df_b], axis=1)      # alinha pelo ÍNDICE
```

### Colunas diferentes

```python
pd.concat([df1, df2])                 # padrão join="outer": une tudo, falta vira NaN
pd.concat([df1, df2], join="inner")   # mantém só as colunas comuns
```

### Lendo vários arquivos de uma vez

```python
import glob

arquivos = glob.glob("dados/*.csv")
df = pd.concat([pd.read_csv(f) for f in arquivos], ignore_index=True)
```

---

## 15. Merge

`merge` é o **JOIN do SQL**: combina tabelas por uma chave em comum.

```python
clientes = pd.DataFrame({
    "id_cliente": [1, 2, 3],
    "nome": ["Ana", "Bruno", "Carla"]
})

pedidos = pd.DataFrame({
    "id_pedido": [10, 11, 12],
    "id_cliente": [1, 1, 4],
    "valor": [250, 90, 400]
})
```

### Tipos de junção

```python
pd.merge(clientes, pedidos, on="id_cliente", how="inner")
# só id_cliente 1 → 2 linhas (Ana com seus 2 pedidos)

pd.merge(clientes, pedidos, on="id_cliente", how="left")
# todos os clientes; Bruno e Carla ficam com NaN em valor

pd.merge(clientes, pedidos, on="id_cliente", how="right")
# todos os pedidos; o pedido do cliente 4 fica sem nome

pd.merge(clientes, pedidos, on="id_cliente", how="outer")
# tudo dos dois lados
```

| `how` | Mantém | Equivalente SQL |
|---|---|---|
| `inner` (padrão) | Só as chaves em ambos | `INNER JOIN` |
| `left` | Todas da esquerda | `LEFT JOIN` |
| `right` | Todas da direita | `RIGHT JOIN` |
| `outer` | Todas de ambos | `FULL OUTER JOIN` |

### Nomes de chave diferentes

```python
pd.merge(clientes, pedidos,
         left_on="id_cliente",
         right_on="cod_cliente",
         how="left")
```

### Várias chaves

```python
pd.merge(a, b, on=["loja", "data"], how="inner")
```

### Colunas com o mesmo nome

```python
pd.merge(a, b, on="id", suffixes=("_2023", "_2024"))
# valor → valor_2023 e valor_2024
```

### `indicator` — auditar o resultado

```python
res = pd.merge(clientes, pedidos, on="id_cliente", how="outer", indicator=True)
res["_merge"].value_counts()
# both / left_only / right_only → mostra o que não casou
```

### ⚠️ Duplicação de linhas

Se a chave se repetir nos dois lados, o merge multiplica as linhas. Confira antes:

```python
clientes["id_cliente"].duplicated().sum()      # deve ser 0 do lado "1" da relação
print(len(clientes), len(pedidos), len(resultado))
```

Use `validate` para o pandas travar se a relação for diferente do esperado:

```python
pd.merge(clientes, pedidos, on="id_cliente", how="left", validate="one_to_many")
```

---

## 16. Join

`join` combina **pelo índice** — é um atalho do merge para esse caso.

```python
a = pd.DataFrame({"nome": ["Ana", "Bruno"]}, index=[1, 2])
b = pd.DataFrame({"cidade": ["Recife", "Olinda"]}, index=[1, 3])

a.join(b)                    # how='left' é o PADRÃO aqui (no merge é 'inner')
#      nome  cidade
# 1     Ana  Recife
# 2   Bruno     NaN

a.join(b, how="inner")       # só o índice 1
a.join(b, how="outer")       # índices 1, 2 e 3
```

### Coluna da esquerda × índice da direita

```python
df.join(outro.set_index("id"), on="id_cliente")
```

### Juntar vários de uma vez

```python
a.join([b, c, d])            # join aceita lista; merge só combina dois por vez
```

### Quando usar cada um

| Função | Combina por | Padrão | Melhor para |
|---|---|---|---|
| `concat` | Índice/posição | `outer` | Empilhar tabelas de mesma estrutura |
| `merge` | Colunas (chaves) | `inner` | Relacionar tabelas por ID |
| `join` | Índice | `left` | Atalho quando a chave já é o índice |

---

## 17. Encerramento — Resumo Rápido

| Preciso... | Uso |
|---|---|
| Ler arquivo | `pd.read_csv(..., sep, decimal, encoding, parse_dates)` |
| Conhecer a base | `.head()`, `.info()`, `.describe()`, `.isna().sum()` |
| Selecionar | `.loc[rótulo]`, `.iloc[posição]` |
| Filtrar | `df[(cond1) & (cond2)]`, `.isin()`, `.query()` |
| Ordenar | `.sort_values(col, ascending=False)` |
| Limpar | `.astype()`, `.fillna()`, `.dropna()`, `.drop_duplicates()` |
| Transformar | `.map()`, `.apply()`, `np.where()`, `pd.cut()` |
| Resumir | `.groupby(col).agg(...)`, `.pivot_table()` |
| Datas | `pd.to_datetime()`, `.dt.*`, `.resample()` |
| Combinar | `pd.concat()`, `pd.merge()`, `.join()` |
| Salvar | `.to_csv("f.csv", index=False)` |

### Armadilhas mais comuns

1. **`and`/`or` em filtros** → use `&`, `|`, `~` com parênteses.
2. **`SettingWithCopyWarning`** → altere com `df.loc[cond, "col"] = valor`, nunca com colchete duplo.
3. **`.loc` inclui o fim do slice**, `.iloc` não.
4. **Esquecer `index=False`** no `to_csv` → coluna `Unnamed: 0` na próxima leitura.
5. **`merge` duplicando linhas** → cheque duplicados na chave e use `validate=`.
6. **Números lidos como texto** → `decimal=","` ou limpeza com `.str.replace` + `astype(float)`.
7. **`apply(axis=1)` em base grande** → prefira operação vetorizada entre colunas.
8. **Esquecer `reset_index()`** depois do `groupby` → o grupo fica no índice, não em coluna.
9. **`map` com dicionário incompleto** → valores não mapeados viram `NaN` silenciosamente.

---

## 18. Exemplo Prático — Pipeline Completo

```python
import pandas as pd
import numpy as np

vendas = pd.DataFrame({
    "data":      ["01/03/2024", "05/03/2024", "12/03/2024", "18/04/2024", "22/04/2024"],
    "id_produto":[1, 2, 1, 3, 2],
    "quantidade":[3, 1, 5, 2, 4],
    "valor_unit":["R$ 45,00", "R$ 120,00", "R$ 45,00", "R$ 890,00", "R$ 120,00"]
})

produtos = pd.DataFrame({
    "id_produto": [1, 2, 3, 4],
    "produto":    ["Mouse", "Teclado", "Monitor", "Webcam"],
    "setor":      ["Perif", "Perif", "Tela", "Perif"]
})
```

**1. Limpar tipos**

```python
vendas["data"] = pd.to_datetime(vendas["data"], format="%d/%m/%Y")

vendas["valor_unit"] = (vendas["valor_unit"]
                        .str.replace("R$", "", regex=False)
                        .str.replace(".", "", regex=False)
                        .str.replace(",", ".", regex=False)
                        .str.strip()
                        .astype(float))
```

**2. Enriquecer com colunas calculadas**

```python
vendas["total"] = vendas["quantidade"] * vendas["valor_unit"]
vendas["mes"] = vendas["data"].dt.month_name()
```

**3. Juntar com o cadastro**

```python
df = vendas.merge(produtos, on="id_produto", how="left")
print(df[["data", "produto", "setor", "quantidade", "total"]])
#         data  produto  setor  quantidade   total
# 0 2024-03-01    Mouse  Perif           3   135.0
# 1 2024-03-05  Teclado  Perif           1   120.0
# 2 2024-03-12    Mouse  Perif           5   225.0
# 3 2024-04-18  Monitor   Tela           2  1780.0
# 4 2024-04-22  Teclado  Perif           4   480.0
```

**4. Verificar qualidade**

```python
print(df.isna().sum().sum())      # 0 → nenhum produto ficou sem cadastro
print(df.shape)                   # (5, 8) → merge não duplicou linhas
```

**5. Resumo por produto**

```python
resumo = (df.groupby("produto")
            .agg(qtd_vendida=("quantidade", "sum"),
                 receita=("total", "sum"),
                 ticket_medio=("total", "mean"))
            .sort_values("receita", ascending=False)
            .reset_index())
print(resumo)
#    produto  qtd_vendida  receita  ticket_medio
# 0  Monitor            2   1780.0        1780.0
# 1  Teclado            5    600.0         300.0
# 2    Mouse            8    360.0         180.0
```

**6. Participação de cada produto**

```python
resumo["participacao"] = (resumo["receita"] / resumo["receita"].sum() * 100).round(1)
```

**7. Receita por mês e por setor**

```python
print(df.groupby("mes")["total"].sum())
print(pd.pivot_table(df, values="total", index="setor",
                     columns="mes", aggfunc="sum", fill_value=0))
```

**8. Destaques e produtos sem venda**

```python
media = resumo["receita"].mean()
resumo["classe"] = np.where(resumo["receita"] > media, "Destaque", "Regular")

sem_venda = produtos[~produtos["id_produto"].isin(vendas["id_produto"])]
print(sem_venda["produto"].tolist())      # ['Webcam']
```

**9. Salvar**

```python
resumo.to_csv("resumo_vendas.csv", index=False, sep=";", decimal=",", encoding="utf-8-sig")
```
