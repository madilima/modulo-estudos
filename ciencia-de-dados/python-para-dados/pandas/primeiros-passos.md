# Pandas na prática: primeiros passos

Continuação da aula de NumPy. O pandas é construído **em cima** do NumPy: cada coluna de uma tabela do pandas guarda os dados num array NumPy, e acrescenta o que faltava para trabalhar com dados de verdade: **rótulos** (nomes nas linhas e colunas), tipos diferentes por coluna, dados faltando, leitura de CSV e Excel, agrupamentos.

As saídas abaixo foram geradas rodando o código (pandas 2). Para a teoria completa, veja o [resumo de pandas](../resumos/pandas.md).

```python
import numpy as np
import pandas as pd
```

## NumPy × pandas

| | NumPy (`ndarray`) | pandas (`Series` / `DataFrame`) |
|---|---|---|
| Tipos | Um tipo para o array inteiro | Um tipo **por coluna** |
| Acesso | Por posição (`k[0, 1]`) | Por posição **ou** por rótulo (`df.loc["Ana", "nota"]`) |
| Dados faltando | Só `nan` em `float` | `NaN`, `NaT` e funções para tratar (`isna`, `fillna`) |
| Melhor para | Contas numéricas rápidas | Tabelas: ler, limpar, filtrar, agrupar |

## 1. `Series`: uma coluna com rótulos

```python
notas = pd.Series([7.5, 9.0, 6.0, 8.5])
print(notas)
```

```
0    7.5
1    9.0
2    6.0
3    8.5
dtype: float64
```

À esquerda está o **índice** (os rótulos); à direita, os valores. Sem índice informado, ele vai de 0 em diante. Com rótulos, a `Series` fica bem mais legível:

```python
notas = pd.Series([7.5, 9.0, 6.0, 8.5], index=["Ana", "Bruno", "Carla", "Diego"])
print(notas)
```

```
Ana      7.5
Bruno    9.0
Carla    6.0
Diego    8.5
dtype: float64
```

```python
print(notas["Bruno"])      # 9.0  → pelo rótulo
print(notas.iloc[0])       # 7.5  → pela posição
print(notas.mean())        # 7.75
print(notas.max())         # 9.0
print(notas.idxmax())      # Bruno → o RÓTULO do maior valor
```

### Tudo o que o NumPy faz, a `Series` também faz

```python
print(notas[notas >= 8])   # filtro booleano, como no NumPy
```

```
Bruno    9.0
Diego    8.5
dtype: float64
```

```python
print(notas + 0.5)         # operação vetorizada: soma 0.5 em todas
```

```
Ana      8.0
Bruno    9.5
Carla    6.5
Diego    9.0
dtype: float64
```

E por baixo continua sendo NumPy:

```python
print(notas.values, type(notas.values))
# [7.5 9.  6.  8.5] <class 'numpy.ndarray'>
```

## 2. `DataFrame`: a tabela

Um `DataFrame` é um conjunto de `Series` que compartilham o mesmo índice. A forma mais comum de criar é com um dicionário: cada chave vira uma coluna.

```python
vendas = pd.DataFrame({
    "produto": ["Mouse", "Teclado", "Monitor", "Mouse", "Cabo"],
    "preco": [45.0, 120.0, 890.0, 45.0, 15.0],
    "quantidade": [3, 1, 2, 5, 10],
})
print(vendas)
```

```
   produto  preco  quantidade
0    Mouse   45.0           3
1  Teclado  120.0           1
2  Monitor  890.0           2
3    Mouse   45.0           5
4     Cabo   15.0          10
```

### `shape` e `dtypes`

```python
print(vendas.shape)
print(vendas.dtypes)
```

```
(5, 3)
produto        object
preco         float64
quantidade      int64
dtype: object
```

`shape` é o mesmo atributo do NumPy: 5 linhas, 3 colunas. Já os tipos agora são **por coluna**: texto aparece como `object`.

### Selecionar colunas

```python
print(type(vendas["produto"]))     # uma coluna → Series
print(vendas[["produto", "preco"]]) # lista de colunas → DataFrame
```

```
<class 'pandas.core.series.Series'>
   produto  preco
0    Mouse   45.0
1  Teclado  120.0
2  Monitor  890.0
3    Mouse   45.0
4     Cabo   15.0
```

> **Colchete simples ou duplo?** `vendas["produto"]` devolve uma `Series`. `vendas[["produto"]]` (uma lista com um nome) devolve um `DataFrame` de uma coluna.

### Criar uma coluna calculada

```python
vendas["total"] = vendas["preco"] * vendas["quantidade"]
print(vendas)
```

```
   produto  preco  quantidade   total
0    Mouse   45.0           3   135.0
1  Teclado  120.0           1   120.0
2  Monitor  890.0           2  1780.0
3    Mouse   45.0           5   225.0
4     Cabo   15.0          10   150.0
```

Sem `for`: a multiplicação é vetorizada, linha a linha, exatamente como entre dois arrays NumPy.

## 3. `unique`, `nunique` e `value_counts`

O `np.unique` da aula de NumPy tem primos no pandas:

```python
print(vendas["produto"].unique())        # os valores, sem repetir
print(vendas["produto"].nunique())       # quantos valores diferentes
print(vendas["produto"].value_counts())  # quantas vezes cada um aparece
```

```
['Mouse' 'Teclado' 'Monitor' 'Cabo']
4
produto
Mouse      2
Teclado    1
Monitor    1
Cabo       1
Name: count, dtype: int64
```

Diferente do `np.unique`, o `unique` do pandas **mantém a ordem em que os valores aparecem** (não ordena), e o `value_counts` ordena do mais frequente para o menos.

## 4. `astype` também existe aqui

```python
vendas["quantidade"] = vendas["quantidade"].astype(float)
print(vendas.dtypes)
```

```
produto        object
preco         float64
quantidade    float64
total         float64
dtype: object
```

Igual ao NumPy: devolve uma coluna nova, então é preciso atribuir de volta. Converter `float` para `int` também **trunca**.

## 5. Do NumPy para o pandas e de volta

Os números aleatórios da aula anterior viram uma tabela com nomes de colunas:

```python
rng = np.random.default_rng(1)
m = pd.DataFrame(rng.integers(0, 10, size=(4, 3)), columns=["a", "b", "c"])
print(m)
```

```
   a  b  c
0  4  5  7
1  9  0  1
2  8  9  2
3  3  8  4
```

E o `describe` faz num comando só o resumo estatístico de cada coluna:

```python
print(m.describe().round(2))
```

```
          a     b     c
count  4.00  4.00  4.00
mean   6.00  5.50  3.50
std    2.94  4.04  2.65
min    3.00  0.00  1.00
25%    3.75  3.75  1.75
50%    6.00  6.50  3.00
75%    8.25  8.25  4.75
max    9.00  9.00  7.00
```

O caminho de volta é `to_numpy()`:

```python
print(vendas.to_numpy()[:2])
# [['Mouse' 45.0 3.0 135.0]
#  ['Teclado' 120.0 1.0 120.0]]
```

Como o array só pode ter um tipo e há texto na tabela, tudo vira `object`. Para contas, converta só as colunas numéricas.

## 6. Um gostinho de agrupamento

Quanto cada produto vendeu no total?

```python
print(vendas.groupby("produto")["total"].sum())
```

```
produto
Cabo        150.0
Monitor    1780.0
Mouse       360.0
Teclado     120.0
Name: total, dtype: float64
```

As duas vendas de Mouse (135 + 225) viraram uma linha só. O `groupby` é a ferramenta que mais aparece em análise de dados; ela está explicada em detalhe no resumo.

## Perguntas para revisar

### 1. O que `vendas["produto"]` devolve?
- [x] Uma `Series`
- [ ] Um `DataFrame`
- [ ] Uma lista
- [ ] Um array NumPy

**Explicação:** uma coluna é uma `Series`; com colchete duplo (`vendas[["produto"]]`), viria um `DataFrame`.

### 2. Qual é a diferença entre `np.unique` e o `unique` do pandas?
- [ ] Nenhuma
- [x] O `np.unique` ordena o resultado; o do pandas mantém a ordem de aparição
- [ ] O do pandas conta as repetições
- [ ] O `np.unique` só funciona com números

**Explicação:** para contar as repetições no pandas, use `value_counts`.

### 3. Por que `notas.idxmax()` devolve `Bruno` e não `1`?
- [ ] Porque Bruno vem primeiro em ordem alfabética
- [x] Porque devolve o rótulo do índice onde está o maior valor
- [ ] Porque converte o número em texto
- [ ] Porque `max` não funciona em `Series`

**Explicação:** o índice da `Series` são os nomes; `idxmax` devolve o rótulo, `max` devolve o valor.
