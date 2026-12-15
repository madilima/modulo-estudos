# Questões de Python, NumPy e Pandas

## 1. Variável do tipo booleano em Python

**Pergunta:** Qual das opções abaixo é um exemplo de variável do tipo booleano em Python?

- ativo = "True"
- ativo = 1
- **✅ ativo = True**
- ativo = "ativo"

**Explicação:**
- `ativo = "True"` → é uma **string**, não um booleano (o `True` está entre aspas).
- `ativo = 1` → é um **inteiro** (embora Python trate 1 como equivalente a True em contextos booleanos, o tipo da variável é `int`).
- `ativo = True` → correto, `True` sem aspas é o valor booleano nativo do Python (tipo `bool`).
- `ativo = "ativo"` → é uma **string**.

---

## 2. Laço de repetição de 1 a 3

**Pergunta:** Qual das opções abaixo representa corretamente um laço de repetição que imprime os números de 1 a 3?

- **✅ for i in range(1, 4): print(i)**
- for i in range(1, 3): print(i)
- for i in range(3): print(i+1)
- for i in range(1, 5): print(i)

**Explicação:**
- `range(1, 4)` gera os números 1, 2, 3 (o limite superior nunca é incluído), então o laço imprime exatamente **1, 2, 3**.
- `range(1, 3)` gera só 1, 2 (falta o 3).
- `range(1, 5)` gera 1, 2, 3, 4 (imprime um número a mais).
- A opção `range(3): print(i+1)` também produziria 1, 2, 3, mas de forma mais indireta — a forma mais direta e esperada é a primeira opção.

---

## 3. Método split()

**Pergunta:** O que faz o método split() aplicado a uma string em Python?

- Junta duas strings
- **✅ Divide a string em uma lista, usando um separador**
- Remove espaços em branco do início e fim
- Substitui caracteres na string

**Exemplo:**
```python
frase = "olá mundo python"
frase.split()  # separador padrão é o espaço
# resultado: ['olá', 'mundo', 'python']

data = "01-02-2024"
data.split("-")
# resultado: ['01', '02', '2024']
```

As outras opções correspondem a outros métodos:
- Juntar strings → `join()`
- Remover espaços do início e fim → `strip()`
- Substituir caracteres → `replace()`

---

## 4. Fatiamento com passo (slice)

**Pergunta:** Em um fatiamento como lista[2:5:2], o que o número 2 no final representa?

- O índice final
- **✅ O passo da iteração**
- O índice inicial
- A quantidade total de elementos

**Explicação:**
Na sintaxe de fatiamento `lista[início:fim:passo]`:
```python
lista = [0, 1, 2, 3, 4, 5, 6, 7]
lista[2:5:2]
# início = 2 (índice inicial)
# fim = 5 (índice final, não incluído)
# passo = 2 (pula de 2 em 2)
# resultado: [2, 4]
```

---

## 5. Representação de uma tupla

**Pergunta:** Qual das alternativas representa corretamente uma tupla em Python?

- carros = ["Gol", "Voyage", "Fusca"]
- carros = {"Gol", "Voyage", "Fusca"}
- **✅ carros = ("Gol", "Voyage", "Fusca")**
- carros = "Gol", "Voyage", "Fusca"

**Explicação:**
- Tuplas em Python são definidas com **parênteses `()`**.
- Colchetes `[]` → **lista**.
- Chaves `{}` → **conjunto (set)**.
- Sem delimitador (opção 4) também cria uma tupla em Python (tuplas podem ser definidas só com vírgulas), mas não é a forma **correta/convencional** de representar uma tupla.

---

## 6. Adicionando item a um dicionário

**Pergunta:** Como adicionar um novo cliente (cliente4) com nome e idade ao dicionário clientes?

- clientes.append({"cliente4": {"nome": "José", "idade": 19}})
- **✅ clientes["cliente4"] = {"nome": "José", "idade": 19}**
- clientes.add("cliente4", {"nome": "José", "idade": 19})
- clientes.insert("cliente4", nome="José", idade=19)

**Explicação:**
Em Python, dicionários não têm métodos `.append()`, `.add()` ou `.insert()` para adicionar novos itens. A forma correta é atribuir diretamente usando a chave entre colchetes:
```python
clientes = {}
clientes["cliente4"] = {"nome": "José", "idade": 19}
```

Os outros métodos citados pertencem a outras estruturas:
- `.append()` → usado em **listas**
- `.add()` → usado em **conjuntos (sets)**
- `.insert()` → usado em **listas** (para inserir em uma posição específica)

---

## 7. Comando return em uma função

**Pergunta:** Qual a principal utilidade do comando return em uma função?

- Imprimir dados diretamente na tela
- Encerrar o programa
- **✅ Retornar um valor ao ponto onde a função foi chamada**
- Declarar variáveis globais

**Exemplo:**
```python
def soma(a, b):
    return a + b

resultado = soma(3, 4)
print(resultado)  # 7
```

O `return` envia um valor de volta para quem chamou a função, permitindo que esse valor seja usado (armazenado em uma variável, impresso, usado em cálculos, etc.).

---

## 8. Sintaxe de função lambda

**Pergunta:** Qual é a sintaxe correta para uma função lambda que soma dois números?

- lambda a, b: return a + b
- lambda (a + b)
- **✅ lambda a, b: a + b**
- def lambda(a, b): a + b

**Explicação:**
```python
soma = lambda a, b: a + b
soma(3, 4)  # 7
```

- Opção 1 usa `return`, o que **não é permitido** em lambda — a expressão após os `:` já é retornada automaticamente.
- Opção 2 não tem os parâmetros nem os dois pontos `:` corretamente estruturados.
- Opção 4 usa `def`, que define uma função normal (e usar `lambda` como nome de função também não é válido, pois é uma palavra reservada).

---

## 9. Importando função específica de um módulo

**Pergunta:** Como importar apenas a função sqrt do módulo math?

- import sqrt from math
- **✅ from math import sqrt**
- import math.sqrt
- math.import sqrt

**Explicação:**
```python
from math import sqrt

resultado = sqrt(16)
print(resultado)  # 4.0
```

Essa sintaxe importa apenas a função `sqrt`, permitindo usá-la diretamente pelo nome, sem precisar do prefixo `math.`.

---

## 10. Atributo dtype no NumPy

**Pergunta:** Qual atributo do array NumPy indica o tipo de dados dos elementos armazenados?

- .shape
- **✅ .dtype**
- .size
- .typecast

**Exemplo:**
```python
import numpy as np

arr = np.array([1, 2, 3])
print(arr.dtype)  # int64

arr2 = np.array([1.5, 2.5])
print(arr2.dtype)  # float64
```

Os outros atributos servem para outras coisas:
- `.shape` → indica as **dimensões** do array
- `.size` → indica o **número total de elementos**
- `.typecast` → não é um atributo válido de arrays NumPy

---

## 11. Filtros booleanos em NumPy

**Pergunta:** No contexto de filtros em NumPy, considerando `filtro = dados > 10` e `dados = np.array([1, 5, 10, 15, 20, 25])`, qual será o conteúdo de `dados[filtro]`?

- [1, 5, 10]
- [10, 15, 20, 25]
- **✅ [15, 20, 25]**
- []

**Explicação:**
```python
import numpy as np

dados = np.array([1, 5, 10, 15, 20, 25])
filtro = dados > 10
# filtro = [False, False, False, True, True, True]

dados[filtro]
# resultado: [15, 20, 25]
```

O 10 **não** é incluído, pois a condição é estritamente "maior que 10", não "maior ou igual".

---

## 12. Diferença entre flatten() e ravel()

**Pergunta:** Qual a principal diferença entre os métodos flatten() e ravel() ao achatar arrays no NumPy?

- Ambos sempre retornam cópias independentes do array original.
- **✅ flatten() retorna uma cópia, enquanto ravel() retorna uma visão do array original sempre que possível.**
- ravel() nunca altera o array original, mesmo quando modifica seus valores.
- Ambos retornam views que compartilham a memória do array original.

**Explicação:**
```python
import numpy as np

arr = np.array([[1, 2], [3, 4]])

f = arr.flatten()   # sempre cria uma cópia independente
r = arr.ravel()      # retorna uma view (referência) quando possível, sem copiar dados

r[0] = 99
print(arr)  # [[99, 2], [3, 4]]  -> array original ALTERADO

f[0] = 100
print(arr)  # [[99, 2], [3, 4]]  -> array original NÃO alterado
```

- `flatten()` é mais segura, mas usa mais memória (sempre copia).
- `ravel()` é mais eficiente (economiza memória), mas pode alterar o array original.

---

## 13. Seleção com loc em DataFrame

**Pergunta:** Considerando um DataFrame df com índices personalizados, qual código abaixo selecionaria corretamente as linhas com índices 'item 1' e 'item 5' e as colunas 'preco' e 'estoque'?

- df.iloc[['item 1', 'item 5'], ['preco', 'estoque']]
- **✅ df.loc[['item 1', 'item 5'], ['preco', 'estoque']]**
- df[['item 1', 'item 5']][['preco', 'estoque']]
- df.iloc[[0, 4], [1, 2]]

**Explicação:**
```python
import pandas as pd

df = pd.DataFrame({
    'preco': [10, 20, 30, 40, 50],
    'estoque': [1, 2, 3, 4, 5]
}, index=['item 1', 'item 2', 'item 3', 'item 4', 'item 5'])

df.loc[['item 1', 'item 5'], ['preco', 'estoque']]
```

O método `.loc[]` seleciona linhas e colunas **pelos rótulos (nomes/labels)**, não pela posição numérica.

- `.iloc[]` seleciona por **posição numérica** (0, 1, 2...), não aceita rótulos.
- `df[['item 1', 'item 5']]` tentaria selecionar **colunas** com esses nomes, que não existem — geraria erro.

---

## 14. Ordenando DataFrame em ordem decrescente

**Pergunta:** Para ordenar um DataFrame por uma coluna em ordem decrescente, qual código abaixo está correto?

- df.sort_values(by='coluna', order='desc')
- df.sort_values(by='coluna', descending=True)
- **✅ df.sort_values(by='coluna', ascending=False)**
- df.sort_values(by='coluna', reverse=True)

**Explicação:**
```python
import pandas as pd

df = pd.DataFrame({'coluna': [3, 1, 4, 1, 5]})

df.sort_values(by='coluna', ascending=False)
```

O parâmetro correto do método `sort_values()` para controlar a ordem é `ascending`:
- `ascending=True` (padrão) → ordem crescente
- `ascending=False` → ordem decrescente

Os parâmetros `order`, `descending` e `reverse` **não existem** em `sort_values()`.

---

## 15. Interpretando múltiplos formatos de data

**Pergunta:** Ao trabalhar com diferentes formatos de data em uma mesma coluna, qual parâmetro deve ser utilizado na função to_datetime() para que o Pandas tente interpretar automaticamente os diferentes formatos?

- auto=True
- **✅ format='mixed'**
- infer_format=True
- multiple_formats=True

**Explicação:**
```python
import pandas as pd

datas = pd.Series(['2024-01-15', '15/02/2024', '2024.03.20'])

pd.to_datetime(datas, format='mixed')
```

O parâmetro `format='mixed'` (introduzido em versões mais recentes do Pandas) instrui a função `to_datetime()` a **inferir automaticamente o formato de cada elemento individualmente**, permitindo que uma mesma coluna tenha datas em formatos diferentes.

Os outros parâmetros citados (`auto`, `infer_format`, `multiple_formats`) **não existem** na função `to_datetime()`.
