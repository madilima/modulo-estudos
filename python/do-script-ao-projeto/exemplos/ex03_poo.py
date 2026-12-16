"""Capítulo 3 — POO na prática: property, métodos especiais, herança, composição e Protocol."""

from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Protocol


class Produto:
    def __init__(self, nome: str, preco: float, estoque: int = 0) -> None:
        self.nome = nome
        self.preco = preco  # passa pelo setter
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
    def disponivel(self) -> bool:  # property calculada, sem setter
        return self._estoque > 0

    def __repr__(self) -> str:  # para quem programa (debug, listas)
        return f"Produto({self.nome!r}, {self.preco}, estoque={self._estoque})"

    def __str__(self) -> str:  # para quem usa (print)
        return f"{self.nome} — R$ {self.preco:.2f}"

    def __eq__(self, outro: object) -> bool:
        return isinstance(outro, Produto) and self.nome == outro.nome

    def __hash__(self) -> int:
        return hash(self.nome)

    def __lt__(self, outro: Produto) -> bool:  # permite sorted()
        return self.preco < outro.preco


class Carrinho:
    """Composição: o carrinho TEM produtos; não É um produto."""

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


class Notificador(Protocol):  # "duck typing" com tipo: basta ter o método
    def enviar(self, mensagem: str) -> None: ...


class NoConsole:
    def enviar(self, mensagem: str) -> None:
        print(f"[aviso] {mensagem}")


def fechar_pedido(carrinho: Carrinho, frete: Frete, aviso: Notificador) -> float:
    valor = round(carrinho.total + frete.calcular(carrinho.total), 2)
    aviso.enviar(f"pedido de {len(carrinho)} itens fechado: R$ {valor:.2f}")
    return valor


caneta = Produto("Caneta", 4.5, estoque=10)
caderno = Produto("Caderno", 24.9, estoque=0)
mochila = Produto("Mochila", 189.0, estoque=2)

print(caneta, "|", repr(caderno), "| disponível?", caderno.disponivel)
print("ordenados:", sorted([mochila, caneta, caderno]))
print("iguais pelo nome:", caneta == Produto("Caneta", 1.0))

try:
    caneta.preco = -1
except ValueError as erro:
    print("erro:", erro)

carrinho = Carrinho()
carrinho.adicionar(caneta, 3)
carrinho.adicionar(caderno)
carrinho.adicionar(caneta)
for produto, quantidade in carrinho:
    print(f"  {quantidade}x {produto}")

fechar_pedido(carrinho, Frete.para_cep("01000-000"), NoConsole())  # frete fixo
fechar_pedido(carrinho, Frete.para_cep("93000-000"), NoConsole())  # região com frete grátis
carrinho.adicionar(mochila)
fechar_pedido(carrinho, Frete.para_cep("01000-000"), NoConsole())  # acima de R$ 200: grátis
