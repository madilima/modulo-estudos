# NumPy na prática: criando arrays

Anotações da aula de criação de arrays: tipos (`dtype`), conversão (`astype`), matrizes, arrays prontos (`zeros`, `empty`), números aleatórios, `unique` e acesso a elementos. Todas as saídas abaixo foram geradas rodando o código (NumPy 2).

Para a teoria completa, veja o [resumo de NumPy](../resumos/numpy.md).

```python
import numpy as np
```

## 1. O primeiro array

```python
mt = np.array([12, 34, 26, 18, 10])
print(mt)
print(type(mt))
```

```
[12 34 26 18 10]
<class 'numpy.ndarray'>
```

`ndarray` quer dizer *n-dimensional array*. Diferente de uma lista, ele é impresso **sem vírgulas**, e todos os elementos têm **o mesmo tipo**.

## 2. Escolhendo o tipo: `dtype`

```python
# cria o array como float de 64 bits
mtfloat = np.array([1, 2, 3], dtype=np.float64)
print(mtfloat)
print(mtfloat.dtype)

mtint = np.array([1, 2, 3], dtype=np.int32)
print(mtint)
print(mtint.dtype)
```

```
[1. 2. 3.]
float64
[1 2 3]
int32
```

O ponto depois do número (`1.`) indica `float`. Atenção: `type(mtfloat)` continua dizendo `numpy.ndarray`. Para ver o tipo **dos elementos**, use o atributo `.dtype`.

| `dtype` | Guarda | Espaço por elemento |
|---|---|---|
| `int32` | Inteiros de −2,1 bi a 2,1 bi | 4 bytes |
| `int64` | Inteiros bem maiores (o padrão para inteiros) | 8 bytes |
| `float64` | Números com casas decimais (padrão) | 8 bytes |
| `bool` | `True` / `False` | 1 byte |
| `<U5` | Texto de até 5 caracteres | 20 bytes |

### Quando os tipos se misturam

Sem `dtype`, o NumPy escolhe o tipo que comporta **todos** os valores:

```python
print(np.array([1, 2.5, 3]).dtype)   # float64  → o 1 e o 3 viram 1.0 e 3.0
print(np.array([1, "2"]).dtype)      # <U21     → tudo vira texto!
print(np.array([True, 2]))           # [1 2]    → True vira 1
```

## 3. Mudando o tipo: `astype`

```python
mtnew = np.array([1.4, 3.6, -5.1, 9.42, 4.999999])
print(mtnew)

# de float para int os valores são TRUNCADOS
mtnewint = mtnew.astype(np.int32)
print(mtnewint)
```

```
[ 1.4       3.6      -5.1       9.42      4.999999]
[ 1  3 -5  9  4]
```

Truncar é **cortar** a parte decimal, não arredondar: `3.6` vira `3`, `4.999999` vira `4` e `-5.1` vira `-5` (corta em direção ao zero). Para arredondar, chame `np.round` antes:

```python
print(np.round(mtnew).astype(np.int32))
# [ 1  4 -5  9  5]
```

O caminho inverso não perde nada:

```python
mt5 = np.array([1, 2, 3, 4])
mt6 = mt5.astype(float)
print(mt6)
# [1. 2. 3. 4.]
```

`astype` **não altera** o array original: ele devolve um array novo. Por isso o resultado vai para outra variável (`mt6`).

## 4. Mais de uma dimensão

```python
mt7 = np.array([[7, 2, 23], [12, 27, 4], [5, 34, 23]])
print(mt7)
print(mt7.shape, mt7.ndim, mt7.size)
```

```
[[ 7  2 23]
 [12 27  4]
 [ 5 34 23]]
(3, 3) 2 9
```

Uma lista de listas vira uma **matriz**: cada lista interna é uma linha. `shape` diz linhas × colunas, `ndim` o número de dimensões e `size` o total de elementos.

## 5. Arrays prontos

```python
zeros = np.zeros([4, 3])          # matriz 4x3 de zeros (float)
print(zeros)
```

```
[[0. 0. 0.]
 [0. 0. 0.]
 [0. 0. 0.]
 [0. 0. 0.]]
```

| Função | Cria | Exemplo | Resultado |
|---|---|---|---|
| `np.zeros(forma)` | Tudo zero | `np.zeros(3)` | `[0. 0. 0.]` |
| `np.ones(forma)` | Tudo um | `np.ones((2, 3), dtype=int)` | `[[1 1 1] [1 1 1]]` |
| `np.full(forma, valor)` | Tudo com o valor | `np.full((2, 2), 7)` | `[[7 7] [7 7]]` |
| `np.empty(forma)` | **Sem inicializar** | `np.empty([3, 2], dtype=int)` | lixo da memória |
| `np.arange(ini, fim, passo)` | Sequência, como o `range` | `np.arange(0, 10, 2)` | `[0 2 4 6 8]` |
| `np.linspace(ini, fim, n)` | `n` pontos igualmente espaçados | `np.linspace(0, 1, 5)` | `[0. 0.25 0.5 0.75 1.]` |
| `np.eye(n)` | Matriz identidade | `np.eye(3)` | 1 na diagonal |

### `empty` não é "vazio"

```python
vazio = np.empty([3, 2], dtype=int)
print(vazio)
```

`empty` **não** cria um array sem elementos: cria um array 3×2 cujos valores **não foram inicializados**. Ele só reserva a memória, e o que aparece é o que estava lá antes, ou seja, números que mudam a cada execução. É um pouco mais rápido que `zeros`, mas só faz sentido quando você vai preencher todas as posições logo em seguida. Na dúvida, use `zeros`.

## 6. Números aleatórios

### O jeito antigo: `np.random.*`

```python
ale = np.random.random(5)            # 5 valores entre 0 e 1
ale2 = np.random.randn(5)            # distribuição normal: média 0, pode ser negativo
ale3 = 10 * np.random.random((3, 4)) # matriz 3x4 entre 0 e 10
```

A cada execução os valores mudam. Esse jeito ainda funciona e aparece em muito material, mas a documentação do NumPy recomenda o gerador novo.

### O jeito recomendado: `default_rng` com semente

```python
gnr = np.random.default_rng(1)   # 1 é a semente (seed)
ale5 = gnr.random(3)
print(ale5)

ale6 = gnr.integers(10, size=(3, 4))   # inteiros de 0 a 9
print(ale6)
```

```
[0.51182162 0.9504637  0.14415961]
[[8 9 2 3]
 [8 4 2 8]
 [2 4 6 5]]
```

A **semente** fixa o ponto de partida do sorteio. Com a mesma semente, os números são sempre os mesmos, no seu computador e no de qualquer pessoa:

```python
outro = np.random.default_rng(1)
print(outro.random(3))
# [0.51182162 0.9504637  0.14415961]   ← igual ao de cima
```

Isso é essencial em ciência de dados: dividir treino e teste, embaralhar dados e testar um modelo precisam dar o mesmo resultado quando alguém repete a análise.

| Método do gerador | Sorteia | Exemplo |
|---|---|---|
| `random(n)` | `float` entre 0 e 1 | `gnr.random(3)` |
| `integers(baixo, alto, size)` | Inteiros de `baixo` até `alto − 1` | `gnr.integers(1, 7, size=10)` (dado) |
| `normal(media, desvio, size)` | Distribuição normal | `gnr.normal(size=5)` |
| `choice(lista, size)` | Elementos de uma lista | `gnr.choice(["pedra", "papel", "tesoura"])` |

> Note que `integers(10)` vai de 0 a **9**: o limite de cima fica de fora, como no `range`.

## 7. Removendo repetições: `unique`

```python
j = np.array([11, 12, 13, 14, 15, 16, 17, 12, 13, 11, 18, 19, 20])
j = np.unique(j)
print(j)
```

```
[11 12 13 14 15 16 17 18 19 20]
```

Além de tirar as repetições, `unique` **ordena** o resultado. E ainda conta quantas vezes cada valor aparecia:

```python
valores, contagens = np.unique(
    np.array([11, 12, 13, 14, 15, 16, 17, 12, 13, 11, 18, 19, 20]),
    return_counts=True,
)
print(valores)     # [11 12 13 14 15 16 17 18 19 20]
print(contagens)   # [2 2 2 1 1 1 1 1 1 1]
```

## 8. Acessando elementos de uma matriz

```python
k = np.array([[17, 22, 43], [27, 25, 14], [15, 24, 32]])
print(k)
print(k[0][1])   # linha 0, coluna 1
print(k.shape)
```

```
[[17 22 43]
 [27 25 14]
 [15 24 32]]
22
(3, 3)
```

`k[0][1]` funciona como em listas de listas, mas no NumPy o jeito próprio é **um colchete só**, `k[0, 1]`, que também dá `22` e permite fatiar as duas dimensões ao mesmo tempo:

```python
print(k[1])      # linha 1 inteira      → [27 25 14]
print(k[:, 2])   # coluna 2 inteira     → [43 14 32]
print(k.T)       # transposta: linhas viram colunas
```

```
[[17 27 15]
 [22 25 24]
 [43 14 32]]
```

## Perguntas para revisar

### 1. Qual é o resultado de `np.array([3.6, -5.1]).astype(int)`?
- [ ] `[4 -5]`
- [x] `[3 -5]`
- [ ] `[4 -6]`
- [ ] `[3 -6]`

**Explicação:** `astype` trunca em direção ao zero: corta a parte decimal sem arredondar.

### 2. O que `np.empty((2, 2))` devolve?
- [ ] Um array sem nenhum elemento
- [ ] Uma matriz 2x2 de zeros
- [x] Uma matriz 2x2 com valores não inicializados (o que estava na memória)
- [ ] `None`

**Explicação:** `empty` só reserva a memória; os valores são imprevisíveis.

### 3. Para que serve a semente em `np.random.default_rng(1)`?
- [ ] Deixar os números maiores
- [ ] Sortear só inteiros
- [x] Fazer o sorteio repetir os mesmos números em toda execução
- [ ] Limitar os números entre 0 e 1

**Explicação:** mesma semente, mesma sequência: a análise fica reproduzível.

### 4. Em `k = np.array([[17, 22, 43], [27, 25, 14], [15, 24, 32]])`, o que é `k[:, 2]`?
- [ ] `[15 24 32]`
- [x] `[43 14 32]`
- [ ] `[22 25 24]`
- [ ] `32`

**Explicação:** `:` pega todas as linhas, e `2` a terceira coluna.
