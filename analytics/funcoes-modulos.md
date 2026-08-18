# Funções e Módulos

> **Módulo:** Funções e Módulos — 15 aulas • 02:02:15

---

## 1. Introdução ao Módulo

**Função** é um bloco de código nomeado que executa uma tarefa e pode ser reutilizado quantas vezes for necessário.

Por que usar funções:

| Benefício | Explicação |
|---|---|
| Reuso | Escreve uma vez, chama várias |
| Organização | Divide o programa em partes menores |
| Manutenção | Corrige em um lugar só |
| Legibilidade | O nome da função documenta a intenção |

**Módulo** é um arquivo `.py` que agrupa funções e variáveis relacionadas, para serem importadas em outros programas.

---

## 2. Introdução a Funções

### Definindo e chamando

```python
def saudacao():
    print("Olá!")

saudacao()      # só agora "Olá!" é impresso
```

Pontos essenciais:
- A palavra-chave é `def` — `function` e `define` são de outras linguagens.
- Os **parênteses** e os **dois pontos** `:` são obrigatórios.
- O corpo é definido pela **indentação** (4 espaços).
- Definir uma função **não a executa** — nada acontece até que ela seja chamada.

### Anatomia de uma função

```python
def nome_da_funcao(parametro):     # cabeçalho (assinatura)
    """Docstring: descreve o que a função faz."""
    resultado = parametro * 2      # corpo
    return resultado               # retorno (opcional)
```

### Escopo de variáveis

Variáveis criadas dentro da função são **locais** — não existem fora dela.

```python
def calcular():
    x = 10          # variável local
    print(x)

calcular()          # 10
print(x)            # NameError: name 'x' is not defined
```

```python
taxa = 0.1          # variável global

def aplicar(valor):
    return valor * taxa   # consegue LER a global

print(aplicar(100))       # 10.0
```

Para **alterar** uma global de dentro da função é preciso `global` (evite quando possível):

```python
contador = 0

def incrementar():
    global contador
    contador += 1

incrementar()
print(contador)     # 1
```

---

## 3. Funções Com Parâmetros — Parte 1

**Parâmetro** é a variável declarada na definição; **argumento** é o valor passado na chamada.

```python
def saudacao(nome):          # 'nome' é o parâmetro
    print(f"Olá, {nome}!")

saudacao("Ana")              # "Ana" é o argumento → Olá, Ana!
```

### Vários parâmetros (posicionais)

```python
def apresentar(nome, idade):
    print(f"{nome} tem {idade} anos")

apresentar("Ana", 28)        # Ana tem 28 anos
apresentar(28, "Ana")        # 28 tem Ana anos → a ORDEM importa!
```

### Quantidade errada de argumentos

```python
apresentar("Ana")
# TypeError: apresentar() missing 1 required positional argument: 'idade'
```

---

## 4. Funções Com Parâmetros — Parte 2

### Parâmetros nomeados (keyword arguments)

A função identifica os argumentos **pelo nome**, independentemente da ordem.

```python
def apresentar(nome, idade):
    print(f"{nome} tem {idade} anos")

apresentar(idade=30, nome="Ana")   # Ana tem 30 anos
```

> Argumentos posicionais devem vir **antes** dos nomeados:
> `apresentar(nome="Ana", 30)` → `SyntaxError`

### Parâmetros com valor padrão

```python
def saudacao(nome, mensagem="Olá"):
    print(f"{mensagem}, {nome}!")

saudacao("Ana")                     # Olá, Ana!
saudacao("Ana", "Bom dia")          # Bom dia, Ana!
saudacao("Ana", mensagem="Oi")      # Oi, Ana!
```

> Parâmetros com valor padrão devem vir **depois** dos sem padrão:
> `def f(a=1, b):` → `SyntaxError`

Exemplo prático:

```python
def calcular_desconto(valor, percentual=10):
    return valor - (valor * percentual / 100)

calcular_desconto(200)        # 180.0
calcular_desconto(200, 25)    # 150.0
```

---

## 5. Funções Com Parâmetros — Parte 3

### `*args` — número indefinido de argumentos posicionais

Agrupa os argumentos recebidos em uma **tupla**.

```python
def exemplo(*valores):
    print(type(valores))     # <class 'tuple'>
    print(valores)

exemplo(1, 2, 3)             # (1, 2, 3)
```

```python
def soma(*args):
    return sum(args)

soma(1, 2, 3, 4)             # 10
soma()                       # 0
```

### `**kwargs` — argumentos nomeados indefinidos

Agrupa os argumentos recebidos em um **dicionário**.

```python
def exemplo(**dados):
    print(type(dados))       # <class 'dict'>
    for chave, valor in dados.items():
        print(f"{chave}: {valor}")

exemplo(nome="Ana", idade=28)
# nome: Ana
# idade: 28
```

```python
def cadastrar(**dados):
    print(dados["nome"])

cadastrar(nome="Ana", idade=28)   # Ana
```

### Ordem obrigatória dos parâmetros

```python
def funcao(posicional, padrao=0, *args, **kwargs):
    print(posicional, padrao, args, kwargs)

funcao(1, 2, 3, 4, x=5, y=6)
# 1 2 (3, 4) {'x': 5, 'y': 6}
```

Ordem: `posicionais` → `com padrão` → `*args` → `**kwargs`

### Desempacotando na chamada

```python
numeros = [1, 2, 3]
dados = {"nome": "Ana", "idade": 28}

soma(*numeros)          # 6  → desempacota a lista
cadastrar(**dados)      # Ana → desempacota o dicionário
```

---

## 6. Funções Com Retorno — Parte 1

`return` devolve um valor para quem chamou a função e **encerra** a execução dela.

```python
def quadrado(x):
    return x * x

resultado = quadrado(5)
print(resultado)      # 25
```

### `print` vs. `return`

```python
def soma_print(a, b):
    print(a + b)          # apenas exibe

def soma_return(a, b):
    return a + b          # devolve o valor

x = soma_print(2, 3)      # imprime 5, mas x = None
y = soma_return(2, 3)     # não imprime nada, mas y = 5

print(y * 2)              # 10 → só o return permite reutilizar
```

### `return` encerra a função

```python
def verificar(idade):
    if idade >= 18:
        return "Maior de idade"
    return "Menor de idade"      # só roda se o if for falso

print(verificar(20))             # Maior de idade
```

```python
def teste():
    return 1
    print("nunca executa")       # código inalcançável
```

### Função sem `return` retorna `None`

```python
def nada():
    pass

print(nada())      # None
```

---

## 7. Funções Com Retorno — Parte 2

### Retornando múltiplos valores

O Python empacota os valores em uma **tupla**.

```python
def estatisticas(numeros):
    return min(numeros), max(numeros), sum(numeros) / len(numeros)

menor, maior, media = estatisticas([10, 20, 30, 40])

print(menor, maior, media)     # 10 40 25.0
```

```python
resultado = estatisticas([1, 2, 3])
print(type(resultado))         # <class 'tuple'>
```

### Retornando estruturas de dados

```python
def resumo_vendas(vendas):
    return {
        "total": sum(vendas),
        "quantidade": len(vendas),
        "ticket_medio": sum(vendas) / len(vendas)
    }

r = resumo_vendas([150, 200, 90, 310])
print(f"Total: R$ {r['total']} | Ticket médio: R$ {r['ticket_medio']:.2f}")
# Total: R$ 750 | Ticket médio: R$ 187.50
```

### Múltiplos `return` com condições

```python
def classificar(nota):
    if nota >= 9:
        return "Excelente"
    elif nota >= 7:
        return "Bom"
    elif nota >= 5:
        return "Regular"
    return "Insuficiente"

print(classificar(7.5))     # Bom
```

### Funções que chamam funções

```python
def celsius_para_fahrenheit(c):
    return c * 9/5 + 32

def relatorio(temperaturas):
    for c in temperaturas:
        print(f"{c}°C = {celsius_para_fahrenheit(c):.1f}°F")

relatorio([0, 25, 100])
# 0°C = 32.0°F
# 25°C = 77.0°F
# 100°C = 212.0°F
```

---

## 8. Funções Lambda

Funções **anônimas** de uma única expressão. Sintaxe: `lambda parametros: expressao`

```python
dobro = lambda x: x * 2
print(dobro(4))        # 8
```

Equivale a:

```python
def dobro(x):
    return x * 2
```

Características:
- Não têm nome próprio nem `return` explícito (o retorno é implícito).
- Suportam vários parâmetros, mas **apenas uma expressão**.

```python
soma = lambda a, b: a + b
soma(3, 4)                          # 7

par = lambda x: "Par" if x % 2 == 0 else "Ímpar"
par(7)                              # 'Ímpar'
```

### Uso principal: com `map`, `filter` e `sorted`

```python
numeros = [1, 2, 3, 4, 5, 6]

list(map(lambda x: x ** 2, numeros))       # [1, 4, 9, 16, 25, 36]
list(filter(lambda x: x % 2 == 0, numeros))# [2, 4, 6]
```

```python
pessoas = [("Ana", 28), ("Bruno", 22), ("Carla", 35)]

sorted(pessoas, key=lambda p: p[1])
# [('Bruno', 22), ('Ana', 28), ('Carla', 35)] → ordena pela idade
```

```python
from functools import reduce
reduce(lambda a, b: a + b, numeros)        # 21
```

> Use `lambda` para operações curtas e descartáveis. Para lógica maior, prefira `def` — fica mais legível e testável.

---

## 9. Módulos Python

Módulo é um arquivo `.py` com funções e variáveis prontas para reuso.

### Formas de importar

```python
import math                    # importa o módulo inteiro
print(math.sqrt(16))           # 4.0

from math import sqrt          # importa apenas uma função
print(sqrt(16))                # 4.0

from math import sqrt, pi      # várias funções
import math as m               # com apelido (alias)
print(m.pi)                    # 3.141592653589793

from math import *             # importa tudo (evite: polui o namespace)
```

Sintaxes **inválidas** em Python:
- `import sqrt from math` → é do JavaScript
- `import math.sqrt` e `math.import sqrt` → não existem

### Módulos nativos mais usados

| Módulo | Para quê |
|---|---|
| `math` | Funções matemáticas |
| `random` | Números e escolhas aleatórias |
| `datetime` | Datas e horários |
| `os` | Sistema operacional, arquivos e pastas |
| `sys` | Interação com o interpretador |
| `json` | Leitura e escrita de JSON |
| `statistics` | Média, mediana, desvio padrão |

```python
import math
math.sqrt(25)        # 5.0
math.ceil(4.1)       # 5   → arredonda para cima
math.floor(4.9)      # 4   → arredonda para baixo
math.pi              # 3.141592653589793

import random
random.randint(1, 10)                  # inteiro entre 1 e 10
random.choice(["Ana", "Bruno"])        # escolhe um item
random.sample(range(1, 61), 6)         # 6 números sem repetir

from datetime import datetime
agora = datetime.now()
agora.strftime("%d/%m/%Y %H:%M")       # '29/07/2026 14:30'

import statistics
statistics.mean([10, 20, 30])          # 20
statistics.median([10, 20, 100])       # 20
```

### Bibliotecas externas (via `pip`)

```python
!pip install pandas

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
```

---

## 10. Criando Módulos no Colab

### Criando o arquivo `.py` a partir do notebook

Usando o comando mágico `%%writefile`:

```python
%%writefile calculadora.py

def somar(a, b):
    return a + b

def subtrair(a, b):
    return a - b

def media(*notas):
    return sum(notas) / len(notas)
```

Depois, em outra célula:

```python
import calculadora

print(calculadora.somar(2, 3))       # 5
print(calculadora.media(7, 8, 9))    # 8.0
```

```python
from calculadora import media
print(media(10, 6))                  # 8.0
```

### Recarregando após editar o módulo

O Python guarda o módulo em cache; após alterar o arquivo, é preciso recarregar:

```python
import importlib
importlib.reload(calculadora)
```

Ou ativar o recarregamento automático:

```python
%load_ext autoreload
%autoreload 2
```

### `if __name__ == "__main__"`

Código dentro desse bloco só roda quando o arquivo é executado **diretamente**, não quando é importado.

```python
%%writefile calculadora.py

def somar(a, b):
    return a + b

if __name__ == "__main__":
    print("Testando:", somar(2, 3))   # não roda no import
```

---

## 11. Criando Módulos no Google Drive

### Montando o Drive no Colab

```python
from google.colab import drive
drive.mount('/content/drive')
```

### Criando a pasta e o módulo

```python
import os
caminho = '/content/drive/MyDrive/meus_modulos'
os.makedirs(caminho, exist_ok=True)
```

```python
%%writefile /content/drive/MyDrive/meus_modulos/utilidades.py

def formatar_moeda(valor):
    return f"R$ {valor:,.2f}"

def percentual(parte, total):
    return (parte / total) * 100
```

### Adicionando a pasta ao caminho de busca

Sem isso, o Python não encontra o módulo (`ModuleNotFoundError`):

```python
import sys
sys.path.append('/content/drive/MyDrive/meus_modulos')

import utilidades
print(utilidades.formatar_moeda(1234.5))   # R$ 1,234.50
```

Vantagem: o módulo fica salvo no Drive e continua disponível mesmo depois que o runtime do Colab é reiniciado.

---

## 12. List Comprehension

Forma compacta de criar listas a partir de um loop.

Sintaxe: `[expressao for item in iteravel if condicao]`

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

### Com condição (filtro)

```python
[x for x in range(10) if x % 2 == 0]        # [0, 2, 4, 6, 8]

vendas = [150, 89, 320, 45, 700]
[v for v in vendas if v > 100]              # [150, 320, 700]
```

### Com `if/else` (na expressão)

```python
[("Par" if x % 2 == 0 else "Ímpar") for x in range(4)]
# ['Par', 'Ímpar', 'Par', 'Ímpar']
```

> Com filtro, o `if` vai **no fim**. Com `if/else`, vai **antes** do `for`.

### Aplicando métodos e funções

```python
nomes = ["  ana ", "BRUNO", "carla"]
[n.strip().title() for n in nomes]          # ['Ana', 'Bruno', 'Carla']

[len(n) for n in ["Ana", "Bruno"]]          # [3, 5]
```

### Comprehension aninhada

```python
matriz = [[1, 2], [3, 4], [5, 6]]

[valor for linha in matriz for valor in linha]     # [1, 2, 3, 4, 5, 6]
```

### Dict e set comprehension

```python
{x: x**2 for x in range(1, 4)}          # {1: 1, 2: 4, 3: 9}
{x % 3 for x in range(10)}              # {0, 1, 2}

precos = {"notebook": 3500, "mouse": 90}
{k: v * 0.9 for k, v in precos.items()} # {'notebook': 3150.0, 'mouse': 81.0}
```

### Generator expression

Com parênteses, não cria a lista na memória — gera item a item (útil para grandes volumes):

```python
soma = sum(x**2 for x in range(1_000_000))
```

---

## 13. Encerramento — resumo

| Recurso | Quando usar |
|---|---|
| `def` | Lógica reutilizável, com ou sem retorno |
| Parâmetro padrão | Valor comum que raramente muda |
| `*args` / `**kwargs` | Quantidade variável de argumentos |
| `return` | Devolver resultado para reutilizar |
| `lambda` | Operação curta, usada uma vez (`map`, `filter`, `sorted`) |
| Módulo | Agrupar funções relacionadas em um `.py` |
| List comprehension | Transformar/filtrar uma coleção em uma linha |

---

## 14–15. Quiz e Exercícios — pontos de atenção

| Armadilha | Correto |
|---|---|
| Usar `function` ou `define` | Em Python é `def` |
| Definir a função e esperar que execute | É preciso **chamar**: `funcao()` |
| Confundir `print` com `return` | `print` exibe; `return` devolve o valor |
| Usar o valor de uma função que só faz `print` | Ela retorna `None` |
| `def f(a=1, b)` | Parâmetros com padrão vêm por último |
| `f(nome="Ana", 30)` | Posicionais antes dos nomeados |
| Acessar variável local fora da função | `NameError` — escopo local |
| `import sqrt from math` | `from math import sqrt` |
| Esperar que `*args` seja lista | É uma **tupla**; `**kwargs` é um **dicionário** |
| `lambda` com várias linhas | Só uma expressão — use `def` |
| Código depois do `return` | Nunca executa |

### Exercícios-tipo resolvidos

**Função com retorno e valor padrão**

```python
def calcular_imc(peso, altura):
    imc = peso / (altura ** 2)
    if imc < 18.5:
        return imc, "Abaixo do peso"
    elif imc < 25:
        return imc, "Peso normal"
    return imc, "Acima do peso"

valor, classificacao = calcular_imc(70, 1.75)
print(f"IMC: {valor:.1f} — {classificacao}")   # IMC: 22.9 — Peso normal
```

**Função com `*args`**

```python
def maior_valor(*numeros):
    if not numeros:
        return None
    maior = numeros[0]
    for n in numeros:
        if n > maior:
            maior = n
    return maior

print(maior_valor(3, 9, 1, 7))    # 9
```

**Função com `**kwargs`**

```python
def cadastrar_cliente(**dados):
    for chave, valor in dados.items():
        print(f"{chave.title()}: {valor}")

cadastrar_cliente(nome="Ana", email="ana@email.com", cidade="Recife")
# Nome: Ana
# Email: ana@email.com
# Cidade: Recife
```

**Lambda + list comprehension em análise**

```python
vendas = [1200, 450, 3200, 780, 95]

aprovadas = [v for v in vendas if v >= 500]           # [1200, 3200, 780]
com_imposto = list(map(lambda v: v * 1.1, aprovadas)) # [1320.0, 3520.0, 858.0]

print(f"Receita bruta: R$ {sum(com_imposto):,.2f}")   # Receita bruta: R$ 5,698.00
```

**Módulo próprio**

```python
%%writefile analise.py

def media(valores):
    return sum(valores) / len(valores)

def variacao(inicial, final):
    return ((final - inicial) / inicial) * 100
```

```python
import analise

print(analise.media([10, 20, 30]))        # 20.0
print(f"{analise.variacao(100, 130):.1f}%")  # 30.0%
```
