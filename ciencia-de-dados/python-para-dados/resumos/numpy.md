# NumPy

> **Módulo:** NumPy — 18 aulas • 04:09:51

---

## 1. Introdução ao Módulo

**NumPy** (*Numerical Python*) é a biblioteca base de computação numérica em Python. Praticamente todo o ecossistema de dados (pandas, scikit-learn, matplotlib, TensorFlow) é construído em cima dela.

O que o módulo cobre:

| Tema | O que se aprende |
|---|---|
| Arrays | Criar, inspecionar e manipular o `ndarray` |
| Operações | Aritmética vetorizada e *broadcasting* |
| Agregação | `sum`, `mean`, `std`, `min`, `max` por eixo |
| Seleção | Indexação, fatiamento e máscaras booleanas |
| Formas | `reshape`, `T`, `flatten`, concatenação e divisão |

---

## 2. Introdução ao NumPy

### Por que não usar listas?

Uma lista Python guarda **ponteiros** para objetos espalhados na memória e aceita tipos mistos. Um array NumPy guarda os valores **lado a lado, do mesmo tipo**, em um bloco contínuo — o que permite executar o loop em C, não em Python.

| Característica | Lista Python | Array NumPy |
|---|---|---|
| Tipos | Mistos | Homogêneo (um `dtype`) |
| Memória | Fragmentada | Bloco contínuo |
| Aritmética | Não vetorizada | Vetorizada |
| `lista * 2` | Duplica os elementos | Multiplica cada valor por 2 |
| Velocidade | Referência | 10x a 100x mais rápido |

```python
lista = [1, 2, 3]
print(lista * 2)          # [1, 2, 3, 1, 2, 3]  → repetiu

import numpy as np
arr = np.array([1, 2, 3])
print(arr * 2)            # [2 4 6]             → calculou
```

**Vetorização** é a ideia central: você escreve a operação uma vez, para o array inteiro, sem escrever o `for`.

```python
precos = np.array([100, 250, 80, 400])
print(precos * 0.9)       # [ 90.  225.   72.  360.] → 10% de desconto em todos
```

---

## 3. Instalação e Importação

```bash
pip install numpy
```

No Google Colab e no Anaconda o NumPy já vem instalado — só importar.

```python
import numpy as np        # 'np' é o apelido universal, use sempre esse

print(np.__version__)     # 2.0.2  (confere a versão instalada)
```

> ⚠️ Nunca nomeie seu arquivo de `numpy.py` — o Python importaria o seu arquivo em vez da biblioteca.

---

## 4. Arrays NumPy

O objeto principal é o **`ndarray`** (*n-dimensional array*).

### A partir de listas

```python
# 1D — vetor
a = np.array([1, 2, 3, 4])
print(a)                  # [1 2 3 4]

# 2D — matriz (lista de listas)
b = np.array([[1, 2, 3],
              [4, 5, 6]])
print(b)
# [[1 2 3]
#  [4 5 6]]

# 3D — cada elemento é uma matriz
c = np.array([[[1, 2], [3, 4]],
              [[5, 6], [7, 8]]])
```

### Funções de criação

```python
np.zeros(5)               # [0. 0. 0. 0. 0.]
np.zeros((2, 3))          # matriz 2x3 de zeros
np.ones((3, 3))           # matriz 3x3 de uns
np.full((2, 2), 7)        # matriz 2x2 preenchida com 7
np.eye(3)                 # matriz identidade 3x3
np.empty(3)               # sem inicializar (lixo de memória — mais rápido)
```

### Sequências

```python
np.arange(10)             # [0 1 2 3 4 5 6 7 8 9]
np.arange(2, 11, 2)       # [ 2  4  6  8 10]   → início, fim (exclusivo), passo
np.linspace(0, 1, 5)      # [0.   0.25 0.5  0.75 1.  ] → 5 pontos igualmente espaçados
```

> `arange` você define o **passo**; `linspace` você define a **quantidade** de pontos (e o fim é incluído).

### Números aleatórios

```python
np.random.seed(42)                    # torna o resultado reproduzível

np.random.rand(3)                     # 3 floats uniformes em [0, 1)
np.random.randn(3)                    # 3 floats da normal (média 0, desvio 1)
np.random.randint(1, 7, size=10)      # 10 inteiros de 1 a 6 (simula um dado)
np.random.choice([10, 20, 30], size=5)  # amostra com reposição
```

### Definindo o tipo

```python
np.array([1, 2, 3], dtype=float)      # [1. 2. 3.]
np.array([1.9, 2.7], dtype=int)       # [1 2] → trunca, não arredonda
```

---

## 5. Atributos de Arrays

Atributos são consultados **sem parênteses** — são propriedades, não métodos.

```python
arr = np.array([[1, 2, 3],
                [4, 5, 6]])

arr.shape       # (2, 3)  → (linhas, colunas)
arr.ndim        # 2       → número de dimensões (eixos)
arr.size        # 6       → total de elementos
arr.dtype       # int64   → tipo dos dados
arr.itemsize    # 8       → bytes por elemento
arr.nbytes      # 48      → size * itemsize
```

| Atributo | Retorna | Uso típico |
|---|---|---|
| `shape` | tupla | Conferir dimensões antes de operar |
| `ndim` | int | Saber se é vetor, matriz ou tensor |
| `size` | int | Contar elementos (≠ `len`, que só vê o 1º eixo) |
| `dtype` | tipo | Diagnosticar erro de tipo/precisão |

### Convertendo o tipo

```python
inteiros = np.array([1, 2, 3])
floats = inteiros.astype(float)       # [1. 2. 3.]
texto = inteiros.astype(str)          # ['1' '2' '3']
```

> `astype()` **sempre cria uma cópia** — o array original não muda.

---

## 6. Operações com Arrays

### Aritmética elemento a elemento

```python
a = np.array([10, 20, 30])
b = np.array([1, 2, 3])

a + b        # [11 22 33]
a - b        # [ 9 18 27]
a * b        # [10 40 90]   → NÃO é produto de matrizes
a / b        # [10. 10. 10.]
a // b       # [10 10 10]   → divisão inteira
a % b        # [0 0 0]      → resto
a ** 2       # [100 400 900]
```

### Escalar (broadcasting simples)

```python
a + 5        # [15 25 35] → o 5 é "esticado" para todos os elementos
a * 2        # [20 40 60]
```

### Broadcasting

Quando as formas são diferentes, o NumPy tenta **esticar** a menor. A regra: comparando as dimensões da direita para a esquerda, elas precisam ser **iguais** ou **uma delas ser 1**.

```python
matriz = np.array([[1, 2, 3],
                   [4, 5, 6]])       # shape (2, 3)
linha = np.array([10, 20, 30])       # shape (3,)

print(matriz + linha)
# [[11 22 33]
#  [14 25 36]]                       → 'linha' foi aplicada a cada linha
```

```python
coluna = np.array([[100], [200]])    # shape (2, 1)
print(matriz + coluna)
# [[101 102 103]
#  [204 205 206]]
```

Quando não é compatível:

```python
np.array([1, 2, 3]) + np.array([1, 2])
# ValueError: operands could not be broadcast together with shapes (3,) (2,)
```

### Funções matemáticas universais (ufuncs)

```python
arr = np.array([1, 4, 9, 16])

np.sqrt(arr)          # [1. 2. 3. 4.]
np.exp([0, 1])        # [1.         2.71828183]
np.log(arr)           # logaritmo natural
np.log10(arr)         # logaritmo base 10
np.abs([-3, 3])       # [3 3]
np.round([1.567], 2)  # [1.57]
np.floor([1.9])       # [1.]
np.ceil([1.1])        # [2.]
```

### Produto de matrizes

```python
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

A * B          # elemento a elemento → [[ 5 12] [21 32]]
A @ B          # produto matricial   → [[19 22] [43 50]]
np.dot(A, B)   # equivalente ao @
```

---

## 7. Funções de Agregação

Reduzem muitos valores a um só.

```python
vendas = np.array([120, 340, 90, 500, 210])

vendas.sum()        # 1260
vendas.mean()       # 252.0
vendas.min()        # 90
vendas.max()        # 500
vendas.std()        # desvio padrão
vendas.var()        # variância
np.median(vendas)   # 210.0
vendas.cumsum()     # [ 120  460  550 1050 1260] → soma acumulada
vendas.prod()       # produto de todos
```

### `argmin` e `argmax` — a **posição**, não o valor

```python
vendas.argmax()     # 3  → o maior valor está no índice 3
vendas[vendas.argmax()]   # 500
```

### Agregando por eixo em matrizes

Esta é a parte que mais confunde: **`axis` indica o eixo que é eliminado**.

```python
notas = np.array([[8, 7, 9],      # aluno 1
                  [6, 5, 7],      # aluno 2
                  [9, 9, 10]])    # aluno 3

notas.sum()             # 70      → tudo
notas.sum(axis=0)       # [23 21 26] → soma cada COLUNA (percorre as linhas)
notas.sum(axis=1)       # [24 18 28] → soma cada LINHA  (percorre as colunas)

notas.mean(axis=1)      # [8.  6.  9.33] → média de cada aluno
notas.mean(axis=0)      # [7.67 7.  8.67] → média de cada prova
```

| `axis` | Direção | Resultado em 2D |
|---|---|---|
| `None` (padrão) | Array inteiro | Um único número |
| `0` | ↓ ao longo das linhas | Um valor por **coluna** |
| `1` | → ao longo das colunas | Um valor por **linha** |

### Lidando com `NaN`

Qualquer agregação normal contaminada por `NaN` retorna `NaN`:

```python
dados = np.array([10, 20, np.nan, 40])

dados.mean()          # nan
np.nanmean(dados)     # 23.33  → ignora o NaN
np.nansum(dados)      # 70.0
np.isnan(dados)       # [False False  True False]
```

---

## 8. Operações Lógicas e Comparações

Comparar um array retorna um **array de booleanos**, do mesmo tamanho.

```python
idades = np.array([15, 22, 34, 17, 48])

idades > 18           # [False  True  True False  True]
idades == 17          # [False False False  True False]
idades != 22          # [ True False  True  True  True]
```

### Combinando condições

Use os operadores **bit a bit** com parênteses — `and` / `or` do Python **não funcionam** em arrays.

```python
(idades > 18) & (idades < 40)     # E   → [False  True  True False False]
(idades < 18) | (idades > 45)     # OU  → [ True False False  True  True]
~(idades > 18)                    # NÃO → inverte

idades > 18 and idades < 40
# ValueError: The truth value of an array with more than one element is ambiguous
```

### Reduzindo booleanos

```python
mask = idades > 18

mask.sum()        # 3      → True vale 1, então soma = contagem
mask.any()        # True   → existe pelo menos um?
mask.all()        # False  → todos atendem?
np.count_nonzero(mask)   # 3
```

### `np.where` — o "SE" vetorizado

```python
np.where(idades >= 18, "maior", "menor")
# ['menor' 'maior' 'maior' 'menor' 'maior']

# com um só argumento, devolve os ÍNDICES que satisfazem
np.where(idades >= 18)      # (array([1, 2, 4]),)
```

```python
notas = np.array([4.5, 7.0, 9.2, 5.8])
status = np.where(notas >= 6, "Aprovado", "Reprovado")
# ['Reprovado' 'Aprovado' 'Aprovado' 'Reprovado']
```

---

## 9. Indexação e Fatiamento

### Arrays 1D — igual a listas

```python
arr = np.array([10, 20, 30, 40, 50])

arr[0]        # 10
arr[-1]       # 50
arr[1:4]      # [20 30 40]   → fim é exclusivo
arr[:3]       # [10 20 30]
arr[::2]      # [10 30 50]   → de 2 em 2
arr[::-1]     # [50 40 30 20 10] → invertido
```

### Arrays 2D — `[linha, coluna]`

```python
m = np.array([[1, 2, 3],
              [4, 5, 6],
              [7, 8, 9]])

m[0, 0]       # 1
m[1, 2]       # 6          → linha 1, coluna 2
m[1]          # [4 5 6]    → a linha inteira
m[:, 0]       # [1 4 7]    → a COLUNA 0 inteira
m[0:2, 1:3]   # [[2 3]
              #  [5 6]]    → submatriz
m[-1, -1]     # 9
```

> Em lista de listas você escreveria `m[1][2]`. Em NumPy prefira `m[1, 2]` — é mais rápido e mais legível.

### Fancy indexing (lista de índices)

```python
arr = np.array([10, 20, 30, 40, 50])

arr[[0, 2, 4]]        # [10 30 50]   → seleciona posições específicas
arr[[4, 0, 1]]        # [50 10 20]   → e na ordem que você quiser

m[[0, 2]]             # linhas 0 e 2
m[[0, 1], [2, 0]]     # [3 4] → pares (0,2) e (1,0)
```

### ⚠️ Fatia é VIEW, não cópia

```python
original = np.array([1, 2, 3, 4, 5])
fatia = original[1:4]
fatia[0] = 999

print(original)       # [  1 999   3   4   5]  → o original MUDOU!
```

Para isolar, use `.copy()`:

```python
fatia = original[1:4].copy()
fatia[0] = 999
print(original)       # [1 2 3 4 5]  → intacto
```

> Fancy indexing e indexação booleana **sempre retornam cópia**. Só o fatiamento com `:` retorna view.

---

## 10. Indexação Booleana

A ferramenta mais usada no dia a dia de análise: filtrar com uma máscara.

```python
vendas = np.array([120, 340, 90, 500, 210])

mask = vendas > 200           # [False  True False  True  True]
vendas[mask]                  # [340 500 210]
vendas[vendas > 200]          # mesma coisa, direto
```

### Filtros compostos

```python
vendas[(vendas > 100) & (vendas < 400)]     # [120 340 210]
vendas[(vendas < 100) | (vendas > 400)]     # [ 90 500]
```

### Filtrar um array usando outro

```python
produtos = np.array(["Mouse", "Teclado", "Cabo", "Monitor", "Webcam"])
vendas   = np.array([120, 340, 90, 500, 210])

produtos[vendas > 200]        # ['Teclado' 'Monitor' 'Webcam']
```

### Atribuição com máscara

```python
temp = np.array([18, 25, 31, 12, 29])

temp[temp > 28] = 28          # limita valores extremos (clipping)
print(temp)                   # [18 25 28 12 28]

np.clip(temp, 15, 27)         # equivalente pronto: [18 25 27 15 27]
```

### Filtrar linhas de uma matriz

```python
dados = np.array([[1, 5000],
                  [2, 3200],
                  [3, 8100]])

dados[dados[:, 1] > 4000]     # linhas cujo salário passa de 4000
# [[   1 5000]
#  [   3 8100]]
```

---

## 11. Manipulação de Formas

### `reshape` — reorganiza mantendo os dados

```python
arr = np.arange(12)           # [ 0  1  2 ... 11]

arr.reshape(3, 4)
# [[ 0  1  2  3]
#  [ 4  5  6  7]
#  [ 8  9 10 11]]

arr.reshape(2, 6)
arr.reshape(2, 2, 3)          # 3D
```

O produto das novas dimensões precisa bater com `size`:

```python
arr.reshape(5, 3)
# ValueError: cannot reshape array of size 12 into shape (5,3)
```

### O curinga `-1`

```python
arr.reshape(3, -1)      # NumPy calcula: 4 colunas
arr.reshape(-1, 2)      # NumPy calcula: 6 linhas
arr.reshape(-1, 1)      # transforma em coluna (muito usado em ML)
```

### `resize` — muda in-place e aceita tamanho diferente

```python
a = np.array([1, 2, 3, 4])
a.resize(2, 3)          # preenche o que faltar com zeros
# [[1 2 3]
#  [4 0 0]]
```

### Adicionar e remover eixos

```python
v = np.array([1, 2, 3])       # shape (3,)

v[np.newaxis, :].shape        # (1, 3) → virou linha
v[:, np.newaxis].shape        # (3, 1) → virou coluna
np.expand_dims(v, axis=0)     # mesmo efeito
np.squeeze(np.array([[1,2,3]]))  # remove eixos de tamanho 1 → shape (3,)
```

---

## 12. Matriz Transposta, Flatten e Ravel

### Transposta — troca linhas por colunas

```python
m = np.array([[1, 2, 3],
              [4, 5, 6]])     # shape (2, 3)

m.T
# [[1 4]
#  [2 5]
#  [3 6]]                     # shape (3, 2)

np.transpose(m)               # equivalente
```

### `flatten` e `ravel` — achatam para 1D

```python
m.flatten()     # [1 2 3 4 5 6]  → CÓPIA
m.ravel()       # [1 2 3 4 5 6]  → VIEW (mais rápido, compartilha memória)
```

| Método | Retorna | Alterar afeta o original? |
|---|---|---|
| `flatten()` | Cópia | Não |
| `ravel()` | View (quando possível) | **Sim** |
| `reshape(-1)` | View (quando possível) | **Sim** |

```python
m = np.array([[1, 2], [3, 4]])

f = m.flatten(); f[0] = 99
print(m[0, 0])      # 1   → original preservado

r = m.ravel();    r[0] = 99
print(m[0, 0])      # 99  → original alterado
```

### Ordem de leitura

```python
m.flatten(order='C')    # padrão: por LINHA  → [1 2 3 4]
m.flatten(order='F')    # Fortran: por COLUNA → [1 3 2 4]
```

---

## 13. Combinação de Arrays

### Concatenar

```python
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

np.concatenate([a, b])        # [1 2 3 4 5 6]
```

```python
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])

np.concatenate([A, B], axis=0)    # empilha (mais linhas)
# [[1 2]
#  [3 4]
#  [5 6]
#  [7 8]]

np.concatenate([A, B], axis=1)    # lado a lado (mais colunas)
# [[1 2 5 6]
#  [3 4 7 8]]
```

### Atalhos: `vstack`, `hstack`, `stack`

```python
np.vstack([A, B])     # vertical   = concatenate axis=0
np.hstack([A, B])     # horizontal = concatenate axis=1
np.stack([a, b])      # cria um EIXO NOVO → shape (2, 3)
np.column_stack([a, b])
# [[1 4]
#  [2 5]
#  [3 6]]             → transforma vetores em colunas
```

> `concatenate`/`vstack`/`hstack` **não criam** dimensão; `stack` **cria**.

### Inserir e remover elementos

```python
arr = np.array([1, 2, 3])

np.append(arr, 4)             # [1 2 3 4]
np.append(arr, [4, 5])        # [1 2 3 4 5]
np.insert(arr, 1, 99)         # [ 1 99  2  3] → insere no índice 1
np.delete(arr, 0)             # [2 3]         → remove o índice 0
np.delete(A, 0, axis=0)       # remove a linha 0 da matriz
```

> Todas retornam um **novo array** — arrays têm tamanho fixo, nada é alterado no lugar.

---

## 14. Divisão de Arrays

```python
arr = np.arange(9)            # [0 1 2 3 4 5 6 7 8]

np.split(arr, 3)              # 3 partes iguais
# [array([0, 1, 2]), array([3, 4, 5]), array([6, 7, 8])]

np.split(arr, [2, 5])         # corta nos índices 2 e 5
# [array([0, 1]), array([2, 3, 4]), array([5, 6, 7, 8])]
```

`split` exige divisão exata; `array_split` aceita partes desiguais:

```python
np.split(np.arange(10), 3)
# ValueError: array split does not result in an equal division

np.array_split(np.arange(10), 3)
# [array([0, 1, 2, 3]), array([4, 5, 6]), array([7, 8, 9])]
```

### Em matrizes

```python
m = np.arange(16).reshape(4, 4)

np.vsplit(m, 2)     # divide em blocos de LINHAS   (axis=0)
np.hsplit(m, 2)     # divide em blocos de COLUNAS  (axis=1)
np.split(m, 2, axis=1)   # equivalente ao hsplit
```

Caso comum em ML — separar features do alvo:

```python
dados = np.array([[1.2, 3.4, 0],
                  [2.1, 1.8, 1],
                  [3.3, 2.9, 1]])

X, y = np.hsplit(dados, [2])      # X = as 2 primeiras colunas, y = a última
```

---

## 15. Funções Úteis

### Ordenação

```python
arr = np.array([30, 10, 50, 20])

np.sort(arr)          # [10 20 30 50] → cópia ordenada
arr.sort()            # ordena IN-PLACE (altera arr)
np.argsort(arr)       # [1 3 0 2] → índices que ordenariam o array
np.sort(arr)[::-1]    # ordem decrescente
```

Ordenar uma tabela por uma coluna:

```python
produtos = np.array(["Mouse", "Teclado", "Cabo"])
vendas   = np.array([120, 340, 90])

ordem = np.argsort(vendas)[::-1]
produtos[ordem]       # ['Teclado' 'Mouse' 'Cabo']
```

### Valores únicos e contagem

```python
cores = np.array(["azul", "verde", "azul", "rosa", "azul"])

np.unique(cores)                          # ['azul' 'rosa' 'verde']
valores, contagens = np.unique(cores, return_counts=True)
dict(zip(valores, contagens))             # {'azul': 3, 'rosa': 1, 'verde': 1}
```

### Conjuntos

```python
a = np.array([1, 2, 3, 4])
b = np.array([3, 4, 5])

np.intersect1d(a, b)      # [3 4]      → em ambos
np.union1d(a, b)          # [1 2 3 4 5]
np.setdiff1d(a, b)        # [1 2]      → só em 'a'
np.isin(a, b)             # [False False  True  True]
```

### Estatística descritiva

```python
dados = np.array([12, 45, 7, 33, 28, 19])

np.percentile(dados, 50)          # mediana
np.percentile(dados, [25, 75])    # quartis
np.corrcoef(x, y)                 # matriz de correlação
np.cov(x, y)                      # covariância
```

### Arredondamento e utilidades

```python
np.round([1.456, 2.789], 2)       # [1.46 2.79]
np.sign([-5, 0, 5])               # [-1  0  1]
np.diff([10, 15, 13, 20])         # [ 5 -2  7] → variação entre elementos
np.cumsum([1, 2, 3])              # [1 3 6]
np.allclose(0.1 + 0.2, 0.3)       # True → compara floats com tolerância
```

### Salvar e carregar

```python
np.save("dados.npy", arr)              # formato binário do NumPy
carregado = np.load("dados.npy")

np.savetxt("dados.csv", m, delimiter=",", fmt="%.2f")
lido = np.loadtxt("dados.csv", delimiter=",")
```

---

## 16. Encerramento — Resumo Rápido

| Preciso... | Uso |
|---|---|
| Criar array | `np.array`, `np.zeros`, `np.arange`, `np.linspace` |
| Ver dimensões | `.shape`, `.ndim`, `.size`, `.dtype` |
| Calcular em massa | Operadores `+ - * /` direto no array |
| Resumir | `.sum()`, `.mean()`, `.std()`, com `axis=0/1` |
| Filtrar | `arr[arr > x]`, combinar com `&` e `|` |
| SE vetorizado | `np.where(cond, a, b)` |
| Mudar forma | `.reshape()`, `.T`, `.flatten()` |
| Juntar/separar | `np.concatenate`, `vstack`, `hstack`, `split` |
| Ordenar/contar | `np.sort`, `np.argsort`, `np.unique` |

### Armadilhas mais comuns

1. **`and`/`or` em arrays** → use `&`, `|`, `~` **com parênteses**.
2. **Fatia é view** → altere só depois de `.copy()` se quiser preservar o original.
3. **`axis=0` não é "linha"** → é o eixo que some; `axis=0` resulta em um valor por coluna.
4. **`a * b` não é produto matricial** → para isso, `a @ b`.
5. **`astype(int)` trunca**, não arredonda → use `np.round()` antes.
6. **`NaN` contamina agregações** → use `np.nanmean`, `np.nansum`.
7. **Array tem tipo único** → misturar int e str converte tudo para string.

---

## 17. Exemplo Prático — Análise de Vendas

```python
import numpy as np

produtos = np.array(["Mouse", "Teclado", "Monitor", "Cabo", "Webcam"])
vendas   = np.array([[120, 150, 130],      # jan, fev, mar
                     [340, 300, 380],
                     [ 90,  85, 110],
                     [500, 460, 520],
                     [210, 250, 230]])
preco    = np.array([45.0, 120.0, 890.0, 15.0, 210.0])
```

**Total vendido por produto (soma das colunas → `axis=1`)**

```python
total_produto = vendas.sum(axis=1)
print(total_produto)              # [ 400 1020  285 1480  690]
```

**Total por mês (`axis=0`)**

```python
total_mes = vendas.sum(axis=0)
print(total_mes)                  # [1260 1245 1370]
```

**Receita por produto (broadcasting)**

```python
receita = total_produto * preco
for p, r in zip(produtos, receita):
    print(f"{p:<10} R$ {r:>12,.2f}")
# Mouse      R$    18,000.00
# Teclado    R$   122,400.00
# Monitor    R$   253,650.00
# Cabo       R$    22,200.00
# Webcam     R$   144,900.00
```

**Campeão de receita**

```python
i = receita.argmax()
print(f"Maior receita: {produtos[i]} (R$ {receita[i]:,.2f})")
# Maior receita: Monitor (R$ 253,650.00)
```

**Filtrar produtos acima da média**

```python
media = receita.mean()
acima = produtos[receita > media]
print(f"Média: R$ {media:,.2f} | Acima: {acima}")
# Média: R$ 112,230.00 | Acima: ['Teclado' 'Monitor' 'Webcam']
```

**Classificar o desempenho**

```python
status = np.where(receita > media, "Destaque", "Regular")
print(np.column_stack([produtos, status]))
# [['Mouse' 'Regular']
#  ['Teclado' 'Destaque']
#  ['Monitor' 'Destaque']
#  ['Cabo' 'Regular']
#  ['Webcam' 'Destaque']]
```

**Crescimento de março sobre janeiro**

```python
crescimento = (vendas[:, 2] - vendas[:, 0]) / vendas[:, 0] * 100
for p, c in zip(produtos, crescimento):
    print(f"{p:<10} {c:>6.1f}%")
# Mouse         8.3%
# Teclado      11.8%
# Monitor      22.2%
# Cabo          4.0%
# Webcam        9.5%
```

**Ranking ordenado**

```python
ordem = np.argsort(receita)[::-1]
for pos, i in enumerate(ordem, 1):
    print(f"{pos}º {produtos[i]:<10} R$ {receita[i]:>12,.2f}")
```

**Estatísticas gerais**

```python
print(f"Receita total:  R$ {receita.sum():,.2f}")
print(f"Média mensal:   {vendas.mean():.1f} unidades")
print(f"Desvio padrão:  {vendas.std():.1f}")
print(f"Mês mais forte: {['Jan','Fev','Mar'][total_mes.argmax()]}")
```
