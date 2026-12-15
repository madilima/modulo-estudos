# Estrutura de Dados

> **Módulo:** Estrutura de Dados — 15 aulas • 02:18:48



---

## 1. Apresentação

Estrutura de dados é a forma como **organizamos e armazenamos** vários valores dentro de um programa. Em Python, as quatro estruturas nativas principais são:

| Estrutura | Sintaxe | Ordenada | Mutável | Permite duplicados |
|---|---|---|---|---|
| Lista | `[ ]` | Sim | Sim | Sim |
| Tupla | `( )` | Sim | **Não** | Sim |
| Dicionário | `{chave: valor}` | Sim (3.7+) | Sim | Chaves não |
| Set | `{valores}` / `set()` | **Não** | Sim | **Não** |

---

## 2. Introdução a Listas

### Lista vs. variável comum
Uma variável comum armazena **apenas um valor** por vez. Uma lista armazena **vários valores** organizados em sequência.

```python
x = 10                                  # variável comum
lista = [10, 20, 30, "texto", True]     # lista (aceita tipos misturados)
```

### Índices
A contagem começa em **0**. Índices negativos contam a partir do final.

```python
carros = ["Fusca", "Gol", "Civic", "Palio"]

carros[0]    # "Fusca"   → primeiro
carros[2]    # "Civic"
carros[-1]   # "Palio"   → último
carros[-2]   # "Civic"
```

### Acessar índice inexistente
Gera o erro `IndexError: list index out of range`.

```python
lista = [1, 2, 3]
print(lista[5])  # IndexError: list index out of range
```

### Operações básicas

```python
lista = [1, 2, 3]

len(lista)        # 3     → tamanho
2 in lista        # True  → verifica existência
lista[1] = 99     # [1, 99, 3] → listas são mutáveis
```

---

## 3. Métodos de Listas

| Método | O que faz |
|---|---|
| `append(x)` | Adiciona um elemento ao **final** da lista |
| `insert(i, x)` | Adiciona um elemento em uma **posição específica** |
| `extend(iteravel)` | Adiciona **vários elementos** de outra lista ao final |
| `pop()` | Remove e **retorna** um elemento (por padrão, o último) |
| `remove(x)` | Remove a **primeira ocorrência** de um valor |
| `clear()` | **Esvazia** a lista, mantendo sua estrutura (`[]`) |
| `index(x)` | Retorna o índice da primeira ocorrência do valor |
| `count(x)` | Conta quantas vezes o valor aparece |
| `sort()` | Ordena a lista **no próprio lugar** |
| `reverse()` | Inverte a ordem dos elementos |
| `del lista` | Apaga a variável inteira (não apenas o conteúdo) |

```python
lista = [1, 2, 3]

lista.append(4)          # [1, 2, 3, 4]
lista.insert(0, 0)       # [0, 1, 2, 3, 4]
lista.extend([5, 6])     # [0, 1, 2, 3, 4, 5, 6]
lista.remove(3)          # [0, 1, 2, 4, 5, 6]
ultimo = lista.pop()     # ultimo = 6 → [0, 1, 2, 4, 5]
lista.reverse()          # [5, 4, 2, 1, 0]
lista.sort()             # [0, 1, 2, 4, 5]
lista.clear()            # []
```

### `append` vs. `extend`

```python
a = [1, 2]
a.append([3, 4])   # [1, 2, [3, 4]]  → adiciona a lista como UM item

b = [1, 2]
b.extend([3, 4])   # [1, 2, 3, 4]    → adiciona os itens separadamente
```

> `add()` **não existe** para listas — é método de `set`.

---

## 4. Percorrendo e Fatiando Listas

### Percorrendo com `for`

```python
carros = ["Fusca", "Gol", "Civic"]

for x in carros:
    print(x)
```

Erros comuns:
- `for x in range(carros):` → errado, `range()` espera número, não lista.
- `for x of carros:` → sintaxe de JavaScript, não existe em Python.
- `for (x in carros):` → sintaxe de outras linguagens (C, Java).

### Percorrendo com índice

```python
for i in range(len(carros)):
    print(i, carros[i])

# ou, retornando índice e valor juntos:
for i, carro in enumerate(carros):
    print(i, carro)     # 0 Fusca / 1 Gol / 2 Civic
```

### Fatiamento (slicing)

Sintaxe: `lista[início:fim:passo]`

```python
lista = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

lista[2:5]      # [2, 3, 4]        → do índice 2 até o 4 (fim é exclusivo)
lista[2:5:2]    # [2, 4]           → de 2 em 2
lista[:3]       # [0, 1, 2]        → do começo até o índice 2
lista[7:]       # [7, 8, 9]        → do índice 7 até o final
lista[::2]      # [0, 2, 4, 6, 8]  → todos os pares
lista[::-1]     # [9, 8, ..., 0]   → lista invertida
```

- `início` → índice inicial (incluso)
- `fim` → índice final (**exclusivo**)
- `passo` → de quantos em quantos elementos avança

---

## 5. Listas Aninhadas

Lista dentro de lista — usada para representar tabelas/matrizes.

```python
colaboradores = [
    ["Nome",   "Cargo",      "Departamento"],
    ["Alice",  "Analista",   "Financeiro"],
    ["Carlos", "Gerente",    "Vendas"],
    ["Júlia",  "Estagiária", "RH"]
]

colaboradores[2]        # ["Carlos", "Gerente", "Vendas"]
colaboradores[2][1]     # "Gerente"
```

O primeiro índice seleciona a **linha** (sublista), o segundo seleciona a **coluna** dentro dela.

### Percorrendo listas aninhadas

```python
for linha in colaboradores[1:]:          # pula o cabeçalho
    nome, cargo, depto = linha           # desempacotamento
    print(f"{nome} — {cargo} ({depto})")
```

```python
matriz = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

for linha in matriz:
    for valor in linha:
        print(valor, end=" ")
    print()
```

---

## 6. Tuplas

Representadas com **parênteses** `()`. São **imutáveis**: não podem ser alteradas depois de criadas.

```python
carros = ("Gol", "Voyage", "Fusca")

carros[0]        # "Gol"      → leitura funciona normalmente
carros[0] = "Up" # TypeError: 'tuple' object does not support item assignment
```

### Tupla de um único elemento

```python
t = ("Gol",)     # tupla — a vírgula é obrigatória!
x = ("Gol")      # string comum
```

### Métodos disponíveis
Como são imutáveis, só existem métodos de leitura:

```python
t = (1, 2, 2, 3)

t.count(2)   # 2  → quantas vezes o valor aparece
t.index(3)   # 3  → posição do valor
len(t)       # 4
```

### Desempacotamento

```python
ponto = (10, 20)
x, y = ponto
print(x, y)      # 10 20
```

### Convertendo entre tipos

```python
lista = list(carros)     # tupla → lista (para poder alterar)
tupla = tuple(lista)     # lista → tupla
```

| Sintaxe | Tipo |
|---|---|
| `( )` | Tupla |
| `[ ]` | Lista |
| `{valores}` | Set |
| `{chave: valor}` | Dicionário |

---

## 7. Introdução a Dicionários

Usam chaves `{ }` com pares no formato `"chave": valor`. O acesso é feito **pela chave**, não por índice.

```python
pessoa = {"nome": "Ana", "idade": 28, "altura": 1.65}

pessoa["nome"]     # "Ana"
pessoa["idade"]    # 28
```

> As chaves precisam estar entre aspas quando forem strings. Sem aspas, o Python tenta interpretá-las como variáveis já existentes, gerando `NameError`.

### Adicionar, alterar e remover

```python
pessoa["cidade"] = "Recife"   # adiciona nova chave
pessoa["idade"] = 29          # altera valor existente

del pessoa["altura"]          # remove a chave
pessoa.pop("cidade")          # remove e retorna o valor
```

### Criando um dicionário vazio

```python
d = {}          # dicionário vazio (cuidado: NÃO é um set!)
d = dict()      # equivalente
```

---

## 8. Retornando Chaves e Valores

| Método | Retorna |
|---|---|
| `keys()` | Todas as **chaves** |
| `values()` | Todos os **valores** |
| `items()` | Pares **(chave, valor)** |
| `get(chave)` | O valor da chave, **sem erro** se ela não existir |

```python
pessoa = {"nome": "Ana", "idade": 28}

pessoa.keys()     # dict_keys(['nome', 'idade'])
pessoa.values()   # dict_values(['Ana', 28])
pessoa.items()    # dict_items([('nome', 'Ana'), ('idade', 28)])
```

### `[ ]` vs. `get()`

```python
pessoa["email"]                  # KeyError: 'email'
pessoa.get("email")              # None       → não quebra o programa
pessoa.get("email", "sem email") # "sem email" → valor padrão
```

### Verificando existência de chave

```python
"nome" in pessoa       # True
"email" in pessoa      # False
```

---

## 9. Percorrendo e Métodos de Dicionários

### Percorrendo

```python
pessoa = {"nome": "Ana", "idade": 28, "cidade": "Recife"}

for chave in pessoa:                  # percorre as CHAVES por padrão
    print(chave, pessoa[chave])

for valor in pessoa.values():         # só os valores
    print(valor)

for chave, valor in pessoa.items():   # chave e valor juntos (mais usado)
    print(f"{chave}: {valor}")
```

### Outros métodos

| Método | O que faz |
|---|---|
| `update(outro)` | Mescla outro dicionário (atualiza/adiciona chaves) |
| `pop(chave)` | Remove a chave e retorna o valor |
| `popitem()` | Remove e retorna o **último** par inserido |
| `clear()` | Esvazia o dicionário |
| `copy()` | Cria uma cópia rasa |
| `setdefault(k, v)` | Retorna o valor; se a chave não existir, cria com `v` |

```python
pessoa.update({"idade": 29, "email": "ana@email.com"})
# {'nome': 'Ana', 'idade': 29, 'cidade': 'Recife', 'email': 'ana@email.com'}

pessoa.setdefault("telefone", "não informado")
copia = pessoa.copy()
pessoa.clear()   # {}
```

---

## 10. Dicionários Aninhados

Dicionário dentro de dicionário — muito usado para representar registros/JSON.

```python
clientes = {
    "cliente1": {
        "nome": "Ana Paula",
        "email": "ana.paula@email.com",
        "compras": [150.00, 89.90]
    },
    "cliente2": {
        "nome": "Bruno Lima",
        "email": "bruno@email.com",
        "compras": [320.50]
    }
}

clientes["cliente1"]["email"]        # "ana.paula@email.com"
clientes["cliente1"]["compras"][0]   # 150.00
```

> `.email` (ponto) **não funciona** em Python para acessar chaves — isso é sintaxe de outras linguagens.

### Percorrendo dicionários aninhados

```python
for id_cliente, dados in clientes.items():
    total = sum(dados["compras"])
    print(f"{dados['nome']} — R$ {total:.2f}")

# Ana Paula — R$ 239.90
# Bruno Lima — R$ 320.50
```

---

## 11. Introdução aos Sets

Características principais:
- **Não permitem elementos duplicados** (duplicados são removidos automaticamente)
- **Não mantêm** a ordem de inserção (não têm índice)
- São **mutáveis** (`.add()`, `.remove()`)

```python
s = {1, 2, 2, 3, 3, 3}
print(s)      # {1, 2, 3}

s[0]          # TypeError: 'set' object is not subscriptable
```

### Criando um set vazio

```python
frutas = set()   # correto
frutas = {}      # ERRADO — isso cria um dicionário vazio, não um set!
```

| Sintaxe vazia | Tipo criado |
|---|---|
| `{}` | Dicionário |
| `[]` | Lista |
| `set()` | Set |
| `()` | Tupla |

### Uso prático: remover duplicados de uma lista

```python
nomes = ["Ana", "Bruno", "Ana", "Carla", "Bruno"]
unicos = list(set(nomes))    # ['Ana', 'Bruno', 'Carla'] (ordem não garantida)
```

---

## 12. Métodos de Sets

| Método | O que faz |
|---|---|
| `add(x)` | Adiciona um elemento |
| `update(iteravel)` | Adiciona vários elementos |
| `remove(x)` | Remove o elemento (**erro** se não existir) |
| `discard(x)` | Remove o elemento (**sem erro** se não existir) |
| `pop()` | Remove e retorna um elemento aleatório |
| `clear()` | Esvazia o set |

```python
frutas = {"maçã", "banana"}

frutas.add("uva")               # {'maçã', 'banana', 'uva'}
frutas.update(["pera", "kiwi"])
frutas.discard("abacaxi")       # não gera erro
frutas.remove("abacaxi")        # KeyError!
```

### Operações de conjunto

```python
a = {1, 2, 3, 4}
b = {3, 4, 5, 6}

a.union(b)                  # {1, 2, 3, 4, 5, 6}  → a | b
a.intersection(b)           # {3, 4}              → a & b
a.difference(b)             # {1, 2}              → a - b
a.symmetric_difference(b)   # {1, 2, 5, 6}        → a ^ b

{1, 2}.issubset(a)          # True  → está contido em a
a.issuperset({1, 2})        # True  → contém
```

Exemplo prático — comparando duas listas de clientes:

```python
janeiro = {"Ana", "Bruno", "Carla"}
fevereiro = {"Bruno", "Carla", "Diego"}

janeiro & fevereiro   # {'Bruno', 'Carla'} → clientes recorrentes
fevereiro - janeiro   # {'Diego'}          → clientes novos
janeiro - fevereiro   # {'Ana'}            → clientes perdidos
```

---

## 13. Encerramento — resumo comparativo

| Quando usar | Estrutura |
|---|---|
| Coleção ordenada que muda com o tempo | **Lista** |
| Dados fixos que não devem ser alterados | **Tupla** |
| Dados identificados por um nome/chave | **Dicionário** |
| Valores únicos e comparação de conjuntos | **Set** |

```python
lista = [1, 2, 2]        # [1, 2, 2]
tupla = (1, 2, 2)        # (1, 2, 2)  → imutável
conjunto = {1, 2, 2}     # {1, 2}     → sem duplicados
dicio = {"a": 1, "b": 2} # acesso por chave
```

---

## 14–15. Quiz e Exercícios — pontos de atenção

### Funções

```python
def soma():
    print("Somando...")
```

- `function` e `define` são de outras linguagens; em Python usa-se `def`.
- Definir uma função **não a executa** — nada acontece até que ela seja chamada.

```python
def saudacao():
    print("Olá!")

saudacao()  # só agora "Olá!" é impresso
```

#### `*args` — número indefinido de argumentos
Agrupa os argumentos posicionais recebidos em uma **tupla**.

```python
def exemplo(*valores):
    print(type(valores))

exemplo(1, 2, 3)  # <class 'tuple'>

def soma(*args):
    return sum(args)

soma(1, 2, 3, 4)  # 10
```

#### `**kwargs` — argumentos nomeados indefinidos
Agrupa os argumentos nomeados recebidos em um **dicionário**.

```python
def exemplo(**dados):
    print(dados["nome"])

exemplo(nome="Ana", idade=28)  # "Ana"
```

#### Parâmetros nomeados (keyword arguments)
A função identifica os argumentos **pelo nome**, independentemente da ordem.

```python
def apresentar(nome, idade):
    print(f"{nome} tem {idade} anos")

apresentar(idade=30, nome="Ana")  # Ana tem 30 anos
```

#### Retorno

```python
def quadrado(x):
    return x * x

resultado = quadrado(5)
print(resultado)  # 25
```

#### Funções lambda
Funções anônimas de uma linha.

```python
dobro = lambda x: x * 2
print(dobro(4))  # 8
```

### Imports

```python
from math import sqrt

print(sqrt(16))  # 4.0
```

- `import sqrt from math` → sintaxe inválida (é do JavaScript).
- `import math.sqrt` e `math.import sqrt` → sintaxe inválida em Python.

### List Comprehension

Forma compacta de criar listas a partir de um loop.

```python
[x**2 for x in range(1, 6)]
# [1, 4, 9, 16, 25]
```

Equivalente a:

```python
resultado = []
for x in range(1, 6):
    resultado.append(x**2)
```

Com condição:

```python
[x for x in range(10) if x % 2 == 0]   # [0, 2, 4, 6, 8]
```

Também funciona para dicionários e sets:

```python
{x: x**2 for x in range(1, 4)}   # {1: 1, 2: 4, 3: 9}
{x % 3 for x in range(10)}       # {0, 1, 2}
```
