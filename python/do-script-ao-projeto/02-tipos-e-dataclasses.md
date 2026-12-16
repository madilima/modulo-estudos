# 2. Type hints, dataclasses e enums

**Resposta direta:** *type hints* (`def total(itens: list[Despesa]) -> Decimal`) documentam o que cada função recebe e devolve; o Python **não** confere nada rodando, mas o editor e o `mypy` conferem antes. `@dataclass` gera `__init__`, `__repr__` e `__eq__` a partir dos campos. `Enum` substitui textos soltos por um conjunto fechado de opções. Para dinheiro, use `Decimal`, nunca `float`.

Exemplo do capítulo: [`exemplos/ex02_tipos_e_dataclasses.py`](exemplos/ex02_tipos_e_dataclasses.py).

## Type hints

```python
def buscar(despesas: list[Despesa], texto: str) -> Despesa | None:
    for despesa in despesas:
        if texto.lower() in despesa.descricao.lower():
            return despesa
    return None
```

| Escrita | Significa |
|---------|-----------|
| `x: int`, `str`, `float`, `bool` | primitivos |
| `list[str]`, `dict[str, int]`, `set[int]`, `tuple[int, str]` | coleções (desde o Python 3.9) |
| `tuple[int, ...]` | tupla de qualquer tamanho |
| `X \| None` | pode ser `None` (desde o 3.10; antes, `Optional[X]`) |
| `int \| str` | um ou outro |
| `Callable[[str], int]` | função que recebe `str` e devolve `int` (de `collections.abc`) |
| `Iterable[Gasto]` | qualquer coisa que dá para percorrer com `for` |
| `-> None` | a função não devolve nada |

⚠️ O Python **ignora** os tipos ao rodar. Isto funciona sem erro:

```python
def dobro(n: int) -> int:
    return n * 2

dobro("ab")  # 'abab' — nenhum erro rodando
```

Quem pega é o verificador:

```bash
uv add --dev mypy
uv run mypy src
```

```
error: Argument 1 to "dobro" has incompatible type "str"; expected "int"  [arg-type]
```

💡 Comece anotando as **assinaturas** das funções (parâmetros e retorno). Dentro delas, o `mypy` deduz os tipos das variáveis.

## `@dataclass`

Uma classe que existe para **guardar dados** dá muito trabalho de escrever à mão (`__init__`, `__repr__`, `__eq__`). O `@dataclass` gera tudo a partir dos campos anotados:

```python
from dataclasses import dataclass, field
from datetime import date
from decimal import Decimal


@dataclass
class Despesa:
    descricao: str
    valor: Decimal
    categoria: Categoria
    data: date = field(default_factory=date.today)
    tags: list[str] = field(default_factory=list)

    def __post_init__(self) -> None:
        if self.valor <= 0:
            raise ValueError(f"valor precisa ser positivo, veio {self.valor}")
```

```python
print(Despesa("Ônibus", Decimal("5.50"), Categoria.TRANSPORTE, date(2026, 12, 2), ["trabalho"]))
```

```
Despesa(descricao='Ônibus', valor=Decimal('5.50'), categoria=<Categoria.TRANSPORTE: 'transporte'>, data=datetime.date(2026, 12, 2), tags=['trabalho'])
```

- Campos com valor padrão vêm **depois** dos sem padrão.
- ⚠️ Para padrão mutável (lista, dicionário), use `field(default_factory=list)`. `tags: list = []` faria todas as despesas **dividirem a mesma lista**.
- `__post_init__` roda logo depois do `__init__` gerado: é o lugar das validações.
- `asdict(despesa)` converte para dicionário (útil para JSON).

### `frozen=True`: imutável

```python
@dataclass(frozen=True)
class Ponto:
    x: float
    y: float

Ponto(1, 2) == Ponto(1, 2)  # True: compara pelos valores
p = Ponto(1, 2)
p.x = 5  # FrozenInstanceError
```

Objetos imutáveis podem ser chave de dicionário e item de `set`, e ninguém altera sem querer. Prefira `frozen=True` quando o objeto representa um **valor** (um gasto registrado, uma coordenada, um dinheiro).

## `Enum`

```python
from enum import Enum


class Categoria(Enum):
    MERCADO = "mercado"
    TRANSPORTE = "transporte"
    LAZER = "lazer"
```

```python
Categoria.LAZER.value  # 'lazer' (para gravar em arquivo ou JSON)
Categoria("lazer")  # Categoria.LAZER (para ler de volta)
Categoria("viagem")  # ValueError: 'viagem' is not a valid Categoria
[c.value for c in Categoria]  # ['mercado', 'transporte', 'lazer']
```

Com texto solto (`categoria = "lazr"`), um erro de digitação vira um bug silencioso. Com `Enum`, vira erro na hora e o editor autocompleta.

## Dinheiro: `Decimal`, nunca `float`

```python
0.1 + 0.2  # 0.30000000000000004
Decimal("0.1") + Decimal("0.2")  # Decimal('0.3')
```

O `float` guarda números em binário e não representa exatamente valores como 0,10. Somando milhares de centavos, a diferença aparece no relatório.

- Crie a partir de **texto**: `Decimal("19.90")`. `Decimal(19.90)` herda o erro do `float`.
- Arredonde com `quantize`: `valor.quantize(Decimal("0.01"))`.
- `sum(...)` de `Decimal` precisa de `start=Decimal("0")`, senão começa do inteiro `0` (funciona, mas o `mypy` reclama do tipo).

A alternativa usada em muitos sistemas é guardar **centavos em `int`** (`1990` para R$ 19,90).

## Saída do exemplo

```
Despesa(descricao='Ônibus', valor=Decimal('5.50'), categoria=<Categoria.TRANSPORTE: 'transporte'>, data=datetime.date(2026, 12, 2), tags=['trabalho'])
total: 124.90
mercado: 87.40
achou: Despesa(descricao='Cinema', valor=Decimal('32.00'), categoria=<Categoria.LAZER: 'lazer'>, data=datetime.date(2026, 12, 6), tags=[])
não achou: None
como dict: {'descricao': 'Feira', 'valor': Decimal('87.40'), 'categoria': <Categoria.MERCADO: 'mercado'>, 'data': datetime.date(2026, 12, 1), 'tags': []}
igualdade por valor: True
Categoria('lazer') -> Categoria.LAZER | .value -> lazer
float x Decimal: 0.30000000000000004 | 0.3
erro: valor precisa ser positivo, veio -10
frozen: FrozenInstanceError
```

## Exercícios

1. Crie a dataclass `Aluna` com `nome`, `matricula` e `notas: list[float]`, e uma `@property` `media` (veja o capítulo 3).
2. Crie o enum `Turno` (manhã, tarde, noite) e acrescente à `Aluna`.
3. Escreva `aprovadas(alunas: list[Aluna], minimo: float = 7.0) -> list[Aluna]` com as anotações completas e rode o `mypy`.

<details>
<summary>Ver respostas</summary>

```python
from dataclasses import dataclass, field
from enum import Enum


class Turno(Enum):
    MANHA = "manhã"
    TARDE = "tarde"
    NOITE = "noite"


@dataclass
class Aluna:
    nome: str
    matricula: str
    turno: Turno
    notas: list[float] = field(default_factory=list)

    @property
    def media(self) -> float:
        return sum(self.notas) / len(self.notas) if self.notas else 0.0


def aprovadas(alunas: list[Aluna], minimo: float = 7.0) -> list[Aluna]:
    return [a for a in alunas if a.media >= minimo]
```
</details>
