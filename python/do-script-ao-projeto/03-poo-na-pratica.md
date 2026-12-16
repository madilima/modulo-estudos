# 3. POO na prática

**Resposta direta:** em Python, classes servem para juntar **dados e comportamento**. Use `@property` para validar ou calcular atributos, os **métodos especiais** (`__repr__`, `__str__`, `__eq__`, `__len__`, `__iter__`…) para seus objetos funcionarem com `print`, `==`, `len`, `for` e `sorted`, **composição** mais do que herança, e `ABC` ou `Protocol` para definir contratos.

Exemplo do capítulo: [`exemplos/ex03_poo.py`](exemplos/ex03_poo.py). O caderno [Classes e objetos](../intermediario/11_Classes_e_objetos.ipynb) tem o básico (`__init__`, `self`, atributos e métodos).

## `@property`: atributo com regra

```python
class Produto:
    def __init__(self, nome: str, preco: float, estoque: int = 0) -> None:
        self.nome = nome
        self.preco = preco  # já passa pelo setter abaixo
        self._estoque = estoque

    @property
    def preco(self) -> float:
        return self._preco

    @preco.setter
    def preco(self, valor: float) -> None:
        if valor < 0:
            raise ValueError("preço não pode ser negativo")
        self._preco = round(valor, 2)

    @property
    def disponivel(self) -> bool:  # calculada, sem setter: só leitura
        return self._estoque > 0
```

Quem usa a classe continua escrevendo `produto.preco = 10`, sem parênteses, mas a validação roda. Por isso, em Python, não se escreve `get_preco()`/`set_preco()` "por precaução": comece com atributo simples e troque por `@property` quando precisar de regra, sem mudar quem usa.

O `_` no começo (`_estoque`) é uma **convenção** de "uso interno". O Python não impede o acesso.

## Métodos especiais (*dunder methods*)

| Método | Faz funcionar |
|--------|---------------|
| `__repr__` | o texto no console, em listas e no depurador (para quem programa) |
| `__str__` | `print(obj)` e `str(obj)` (para quem usa) |
| `__eq__` | `a == b` (o padrão compara a identidade, não o conteúdo) |
| `__hash__` | usar como chave de `dict` ou item de `set` (obrigatório se definir `__eq__`) |
| `__lt__` | `a < b`, e portanto `sorted()`, `min()`, `max()` |
| `__len__` | `len(obj)` |
| `__iter__` | `for item in obj` |
| `__contains__` | `item in obj` |
| `__getitem__` | `obj[chave]` |
| `__add__` | `a + b` |

```python
    def __repr__(self) -> str:
        return f"Produto({self.nome!r}, {self.preco}, estoque={self._estoque})"

    def __str__(self) -> str:
        return f"{self.nome} — R$ {self.preco:.2f}"

    def __eq__(self, outro: object) -> bool:
        return isinstance(outro, Produto) and self.nome == outro.nome

    def __hash__(self) -> int:
        return hash(self.nome)

    def __lt__(self, outro: Produto) -> bool:
        return self.preco < outro.preco
```

💡 Um bom `__repr__` parece o código que criaria o objeto. Em `{self.nome!r}`, o `!r` põe as aspas.

## Composição: "tem um" em vez de "é um"

```python
class Carrinho:
    def __init__(self) -> None:
        self._itens: dict[Produto, int] = {}

    def adicionar(self, produto: Produto, quantidade: int = 1) -> None:
        self._itens[produto] = self._itens.get(produto, 0) + quantidade

    def __len__(self) -> int:
        return sum(self._itens.values())

    def __iter__(self):
        return iter(self._itens.items())

    @property
    def total(self) -> float:
        return round(sum(p.preco * q for p, q in self._itens.items()), 2)
```

O carrinho **tem** produtos; ele não **é** um produto nem uma lista. ❌ `class Carrinho(list)` herdaria dezenas de métodos (`sort`, `insert`, `pop`…) que permitiriam deixar o carrinho num estado inválido.

Regra prática: herde quando a subclasse **é de fato** um tipo da classe base e pode ser usada em qualquer lugar onde a base é usada. No resto, componha.

## Classes abstratas: um contrato com código compartilhado

```python
from abc import ABC, abstractmethod


class Frete(ABC):
    @abstractmethod
    def calcular(self, total: float) -> float: ...

    @classmethod
    def para_cep(cls, cep: str) -> Frete:  # "construtor alternativo"
        return FreteGratis() if cep.startswith("9") else FreteFixo(19.90)


class FreteFixo(Frete):
    def __init__(self, valor: float) -> None:
        self.valor = valor

    def calcular(self, total: float) -> float:
        return 0.0 if total >= 200 else self.valor


class FreteGratis(Frete):
    def calcular(self, total: float) -> float:
        return 0.0
```

- `Frete()` direto dá `TypeError`: classe abstrata não é instanciada.
- Uma subclasse que esquece de implementar `calcular` também não pode ser instanciada.
- `@classmethod` recebe a **classe** (`cls`) e é muito usado como construtor alternativo: `Gasto.de_textos(...)`, `date.fromisoformat(...)`.
- `@staticmethod` é uma função comum guardada dentro da classe, sem `self` nem `cls`.

## `Protocol`: contrato sem herança

Às vezes você só quer dizer "preciso de **qualquer coisa** que tenha o método `enviar`":

```python
from typing import Protocol


class Notificador(Protocol):
    def enviar(self, mensagem: str) -> None: ...


class NoConsole:  # não herda de Notificador!
    def enviar(self, mensagem: str) -> None:
        print(f"[aviso] {mensagem}")


def fechar_pedido(carrinho: Carrinho, frete: Frete, aviso: Notificador) -> float:
    valor = round(carrinho.total + frete.calcular(carrinho.total), 2)
    aviso.enviar(f"pedido de {len(carrinho)} itens fechado: R$ {valor:.2f}")
    return valor
```

É o *duck typing* do Python ("se anda como pato e grasna como pato...") com a checagem do `mypy`. Num teste, você passa um notificador falso que só guarda as mensagens numa lista, sem herdar nada.

| | `ABC` | `Protocol` |
|--|-------|-----------|
| Precisa herdar | sim | não |
| Pode ter código compartilhado | sim | não (é só o contrato) |
| Conferido quando | ao instanciar (rodando) | pelo `mypy` (antes de rodar) |
| Bom para | hierarquia que você controla | aceitar classes de terceiros, testes |

## Saída do exemplo

```
Caneta — R$ 4.50 | Produto('Caderno', 24.9, estoque=0) | disponível? False
ordenados: [Produto('Caneta', 4.5, estoque=10), Produto('Caderno', 24.9, estoque=0), Produto('Mochila', 189.0, estoque=2)]
iguais pelo nome: True
erro: preço não pode ser negativo
  4x Caneta — R$ 4.50
  1x Caderno — R$ 24.90
[aviso] pedido de 5 itens fechado: R$ 62.80
[aviso] pedido de 5 itens fechado: R$ 42.90
[aviso] pedido de 6 itens fechado: R$ 231.90
```

Repare: adicionar a caneta duas vezes resultou em **um** item com quantidade 4, porque `__eq__` e `__hash__` fazem duas canetas contarem como o mesmo produto no dicionário.

## Exercícios

1. Acrescente `__contains__` ao `Carrinho` para funcionar `caneta in carrinho`.
2. Crie `FretePorPeso(Frete)` que cobra R$ 2,50 por item.
3. Escreva um `NotificadorDeTeste` que guarda as mensagens numa lista e use-o para conferir a mensagem de `fechar_pedido`.

<details>
<summary>Ver respostas</summary>

```python
    # dentro de Carrinho
    def __contains__(self, produto: object) -> bool:
        return produto in self._itens


class FretePorPeso(Frete):
    def __init__(self, carrinho: Carrinho) -> None:
        self.carrinho = carrinho

    def calcular(self, total: float) -> float:
        return len(self.carrinho) * 2.5


class NotificadorDeTeste:
    def __init__(self) -> None:
        self.mensagens: list[str] = []

    def enviar(self, mensagem: str) -> None:
        self.mensagens.append(mensagem)


aviso = NotificadorDeTeste()
fechar_pedido(carrinho, FreteGratis(), aviso)
assert aviso.mensagens == ["pedido de 5 itens fechado: R$ 42.90"]
```
</details>
