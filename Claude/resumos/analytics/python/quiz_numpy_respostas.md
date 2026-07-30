# Quiz NumPy — Perguntas e Respostas

---

## 1. Como verificar o número de dimensões de um array NumPy?

**✅ Resposta correta: Atributo `ndim`**

O atributo `.ndim` retorna o número de dimensões de um array NumPy.

```python
import numpy as np

arr = np.array([[1, 2, 3], [4, 5, 6]])
print(arr.ndim)  # 2
```

> As outras opções não existem ou não servem para esse propósito: `np.dimensions()` e `np.check_dimensions()` não são funções do NumPy, e `len()` retorna apenas o tamanho da primeira dimensão, não o número total de dimensões.

---

## 2. Para encontrar o índice do maior valor em matriz 2D:

**✅ Resposta correta: `.argmax()`**

O método `.argmax()` retorna o índice do maior valor em um array NumPy. Em uma matriz 2D, por padrão ele retorna o índice "achatado" (como se a matriz fosse uma sequência 1D):

```python
import numpy as np

arr = np.array([[1, 5, 2], [8, 3, 9]])
print(arr.argmax())  # 5 (índice do valor 9, considerando o array achatado)

# Para obter a posição como (linha, coluna):
print(np.unravel_index(arr.argmax(), arr.shape))  # (1, 2)
```

> As outras opções (`.maxindex()`, `.indexmax()`, `.findmax()`) não são métodos válidos do NumPy.

---

## 3. Com `dados = [1,5,10,15,20,25]` e `filtro = dados > 10`, `dados[filtro]` retorna:

**✅ Resposta correta: `[15, 20, 25]`**

O filtro booleano `dados > 10` gera `[False, False, False, True, True, True]` (lembre-se: 10 não é maior que 10, então é `False`). Ao aplicar esse filtro em `dados[filtro]`, apenas os elementos correspondentes a `True` são selecionados:

```python
import numpy as np

dados = np.array([1, 5, 10, 15, 20, 25])
filtro = dados > 10
print(filtro)        # [False False False  True  True  True]
print(dados[filtro])  # [15 20 25]
```

---

## 4. Diferença entre `flatten()` e `ravel()`:

**✅ Resposta correta: `flatten()` retorna cópia, `ravel()` retorna view quando possível**

```python
import numpy as np

arr = np.array([[1, 2], [3, 4]])

# flatten() sempre retorna uma cópia independente
flat = arr.flatten()
flat[0] = 99
print(arr)  # arr NÃO é alterado: [[1 2] [3 4]]

# ravel() retorna uma view quando possível (compartilha memória)
rav = arr.ravel()
rav[0] = 99
print(arr)  # arr É alterado: [[99 2] [3 4]]
```

- **`flatten()`**: mais seguro (não afeta o array original), mas usa mais memória por criar uma cópia.
- **`ravel()`**: mais eficiente em memória, mas pode alterar o array original quando retorna uma view (isso não é garantido — em arrays não contíguos também cria cópia).

---

## 5. Qual atributo indica o tipo de dados dos elementos no array NumPy?

**✅ Resposta correta: `.dtype`**

```python
import numpy as np

arr = np.array([1, 2, 3])
print(arr.dtype)  # int64 (ou int32, dependendo do sistema)

arr2 = np.array([1.5, 2.5, 3.5])
print(arr2.dtype)  # float64
```

> As outras opções têm propósitos diferentes: `.shape` indica as dimensões do array, `.size` indica o número total de elementos, e `.typecast` não é um atributo válido do NumPy.

---

## 6. Comando para criar um array de zeros com 3 linhas e 4 colunas:

**✅ Resposta correta: `np.zeros([3, 4])`**

O NumPy aceita tanto uma tupla quanto uma lista para especificar o formato (shape) do array:

```python
import numpy as np

arr = np.zeros([3, 4])
print(arr.shape)  # (3, 4) -> 3 linhas, 4 colunas
print(arr)
# [[0. 0. 0. 0.]
#  [0. 0. 0. 0.]
#  [0. 0. 0. 0.]]
```

- **`np.zeros((4, 3))`**: cria um array com 4 linhas e 3 colunas — ordem invertida.
- **`np.zeros(3, 4)`**: gera erro, pois o segundo argumento posicional de `np.zeros()` é `dtype`, não uma segunda dimensão.
- **`np.zeros.3_4()`**: sintaxe inválida em Python.

---

## 7. O que acontece com shape de matriz 2D ao aplicar `.T`?

**✅ Resposta correta: Ordem das dimensões (linhas e colunas) é invertida**

```python
import numpy as np

arr = np.array([[1, 2, 3], [4, 5, 6]])
print(arr.shape)    # (2, 3) -> 2 linhas, 3 colunas

transposta = arr.T
print(transposta.shape)  # (3, 2) -> 3 linhas, 2 colunas
print(transposta)
# [[1 4]
#  [2 5]
#  [3 6]]
```

> O número total de elementos permanece o mesmo (apenas reorganizados).

---

## 8. No fatiamento `array[2:6:2]`, qual a função do último valor (2)?

**✅ Resposta correta: Define o passo, ou seja, quantos elementos pular entre cada item selecionado**

Na sintaxe de fatiamento `array[início:fim:passo]`, o terceiro valor indica o **step** (passo):

```python
import numpy as np

arr = np.array([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
print(arr[2:8:2])  # [2 4 6] -> começa no índice 2, vai até (sem incluir) 8, pulando de 2 em 2
```

No caso de `array[2:6:2]`: começa no índice 2, vai até o índice 6 (exclusivo), pulando de 2 em 2 elementos.

> O passo também pode influenciar a direção (um passo negativo percorre o array de trás para frente), mas sua função principal é definir de quantos em quantos elementos a seleção avança.

---

## 9. Qual das seguintes funções do NumPy gera um array contendo números inteiros aleatórios dentro de um intervalo especificado?

**✅ Resposta correta: `np.random.randint()`**

```python
import numpy as np

# Gera um array de 5 números inteiros aleatórios entre 0 (incluído) e 10 (excluído)
arr = np.random.randint(0, 10, size=5)
print(arr)  # ex: [3 7 1 9 4]
```

- **`np.random.rand()`**: gera números **decimais (float)** aleatórios entre 0 e 1, não inteiros dentro de um intervalo específico.
- **`np.unique()`**: retorna os valores únicos de um array (não gera números aleatórios).
- **`np.sort()`**: ordena os elementos de um array (não gera números aleatórios).

---

## 10. Sobre o uso do argumento -1 na função `reshape`, é correto afirmar que:

**✅ Resposta correta: O -1 indica ao NumPy que ele deve calcular automaticamente o tamanho dessa dimensão**

```python
import numpy as np

arr = np.arange(12)  # array com 12 elementos: [0, 1, 2, ..., 11]

# Especificando 3 linhas, deixando o NumPy calcular as colunas
reshaped = arr.reshape(3, -1)
print(reshaped.shape)  # (3, 4) -> NumPy calculou 4 colunas automaticamente
print(reshaped)
# [[ 0  1  2  3]
#  [ 4  5  6  7]
#  [ 8  9 10 11]]
```

> Útil quando você sabe uma das dimensões desejadas, mas não quer calcular manualmente a outra. Importante: você só pode usar `-1` em **uma** dimensão por vez, e o número total de elementos deve ser divisível de forma compatível.

---
