# Tipos de importação em Python

Um **módulo** é um arquivo `.py` com funções, classes e variáveis. Um **pacote** é uma pasta de módulos (como `numpy` ou `pandas`). Importar é trazer esse código para o seu programa, e o Python oferece vários jeitos de fazer isso. Todos funcionam; a diferença está em **qual nome fica disponível** no seu código e em **quanto fica claro de onde cada coisa veio**.

Os exemplos usam o módulo `statistics`, que já vem com o Python, sobre a lista `z = [10, 20, 30, 40]`.

## Resumo

| Forma | Como você usa depois | Quando usar |
|---|---|---|
| `import statistics` | `statistics.mean(z)` | Padrão seguro: sempre fica claro de onde veio |
| `import statistics as est` | `est.mean(z)` | Nome longo ou convenção da comunidade (`np`, `pd`, `plt`) |
| `from statistics import mean, median` | `mean(z)` | Poucas funções, usadas muitas vezes |
| `from statistics import mean as media` | `media(z)` | Evitar conflito de nomes ou traduzir |
| `from statistics import *` | `mean(z)` | Evite: não dá para saber de onde cada nome veio |
| `import os.path` / `from os import path` | `os.path.join(...)` | Submódulos de um pacote |

## 1. `import modulo`

```python
import statistics

z = [10, 20, 30, 40]
x = statistics.mean(z)
y = statistics.median(z)
print(x)  # 25
print(y)  # 25.0
```

O Python cria **um nome só** no seu programa: `statistics`. Tudo o que está dentro dele é acessado com ponto (`statistics.mean`). É a forma mais explícita: quem lê o código sabe na hora de onde `mean` veio.

> Repare: a média deu `25` (inteiro) e a mediana `25.0`. Com quatro valores, a mediana é a média dos dois do meio, `(20 + 30) / 2`, e a divisão `/` sempre devolve `float`.

## 2. `import modulo as apelido`

```python
import statistics as est

z = [10, 20, 30, 40]
x = est.mean(z)
y = est.median(z)
print(x)  # 25
print(y)  # 25.0
```

O módulo é o mesmo; só o **nome** muda. Na ciência de dados, alguns apelidos são convenção e todo mundo usa igual:

```python
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
```

Use essas abreviações exatamente assim: em qualquer tutorial, documentação ou resposta que você encontrar, `np` é NumPy e `pd` é pandas.

## 3. `from modulo import nome`

```python
from statistics import mean, median

z = [10, 20, 30, 40]
x = mean(z)
y = median(z)
print(x)  # 25
print(y)  # 25.0
```

Agora os nomes `mean` e `median` entram **direto** no seu programa, sem o prefixo. O nome `statistics` **não** fica disponível:

```python
from statistics import mean
statistics.median([1, 2, 3])
# NameError: name 'statistics' is not defined
```

### Com apelido

```python
from statistics import mean as media

print(media([10, 20, 30, 40]))  # 25
```

## 4. `from modulo import *` (evite)

```python
from statistics import *

z = [10, 20, 30, 40]
x = mean(z)
y = median(z)
```

Funciona, mas traz **todos** os nomes públicos do módulo de uma vez. Dois problemas:

1. Quem lê não sabe de onde `mean` veio.
2. Um nome pode **sobrescrever** outro sem aviso:

```python
from math import *
from numpy import *
# os dois têm sqrt, log, pi, e...: o segundo import vence, em silêncio
print(sqrt(-1))   # nan (com um aviso), em vez do ValueError do math.sqrt
```

O caso clássico é `from numpy import *`, que troca o `sum`, o `max`, o `min`, o `abs`, o `round`, o `any` e o `all` do Python pelas versões do NumPy, que se comportam diferente. Em notebooks de teste, tudo bem; em código que vai ficar, prefira as outras formas.

## 5. Pacotes e submódulos

Um pacote pode ter módulos dentro de módulos. O ponto navega por eles:

```python
import os.path
print(os.path.join("dados", "vendas.csv"))  # dados/vendas.csv

from os import path
print(path.exists("dados"))

import matplotlib.pyplot as plt   # o submódulo pyplot do pacote matplotlib
```

## 6. Importando os seus próprios módulos

Qualquer arquivo `.py` é um módulo. Com esta estrutura:

```
projeto/
├── main.py
└── calculadora.py      def somar(a, b): return a + b
```

```python
# main.py
import calculadora
print(calculadora.somar(2, 3))  # 5

from calculadora import somar
print(somar(2, 3))              # 5
```

O nome do módulo é o nome do arquivo **sem** o `.py`. Por isso, **nunca** dê ao seu arquivo o nome de um módulo que você usa: um `statistics.py` ou `numpy.py` na sua pasta "esconde" o verdadeiro, e o `import` passa a carregar o seu arquivo.

### Onde o Python procura

A lista de pastas fica em `sys.path`, nesta ordem: a pasta do script que está rodando, as pastas da variável `PYTHONPATH` e as pastas onde o `pip` instala os pacotes. Se um `import` falha com `ModuleNotFoundError`, o pacote não está em nenhuma delas: falta instalar (`pip install numpy`) ou o ambiente ativo é outro.

### `if __name__ == "__main__"`

Ao importar um módulo, o Python **executa** o arquivo inteiro. Para ter código que só roda quando o arquivo é executado diretamente (testes, exemplos), use:

```python
# calculadora.py
def somar(a, b):
    return a + b

if __name__ == "__main__":
    print(somar(2, 3))  # roda com "python calculadora.py", não roda no import
```

`__name__` vale `"__main__"` quando o arquivo é o programa principal, e o nome do módulo (`"calculadora"`) quando ele é importado.

## 7. Boas práticas

- Imports **no topo** do arquivo, um por linha.
- Ordem: biblioteca padrão (`math`, `os`), depois pacotes instalados (`numpy`, `pandas`), depois os seus módulos, com uma linha em branco entre os grupos.
- Prefira `import modulo` ou `from modulo import nome`; deixe o `*` para experimentos.
- Use os apelidos de convenção (`np`, `pd`, `plt`) e não invente outros para eles.
- Importar duas vezes não custa nada: o Python guarda o módulo carregado e reaproveita.

```python
import math
import statistics

import numpy as np
import pandas as pd

from calculadora import somar
```

## Perguntas para revisar

### 1. Depois de `from statistics import mean`, o que acontece com `statistics.median(z)`?
- [ ] Funciona normalmente
- [ ] Devolve `None`
- [x] Dá `NameError`, porque só o nome `mean` foi importado
- [ ] Importa o módulo automaticamente

**Explicação:** o `from ... import` traz só os nomes listados; o nome do módulo não fica disponível.

### 2. Qual import segue a convenção da comunidade para o pandas?
- [ ] `import pandas as pa`
- [x] `import pandas as pd`
- [ ] `from pandas import *`
- [ ] `import pd`

**Explicação:** `pd` é a abreviação que toda documentação e tutorial usa.

### 3. Por que evitar `from numpy import *`?
- [ ] Porque é mais lento
- [ ] Porque não funciona em notebooks
- [x] Porque traz nomes como `sum` e `max` que substituem os do Python sem aviso
- [ ] Porque importa só metade das funções

**Explicação:** o import com `*` pode sobrescrever nomes em silêncio e esconde a origem de cada função.

### 4. Você criou um arquivo `statistics.py` na pasta do projeto. O que acontece com `import statistics`?
- [ ] Nada muda
- [x] O Python importa o seu arquivo no lugar do módulo da biblioteca padrão
- [ ] O Python junta os dois
- [ ] Dá erro de sintaxe

**Explicação:** a pasta do script vem primeiro no `sys.path`, então o seu arquivo esconde o verdadeiro.
