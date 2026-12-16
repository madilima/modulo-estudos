from __future__ import annotations

from dataclasses import dataclass
from datetime import date
from decimal import Decimal, InvalidOperation
from enum import Enum


class Categoria(Enum):
    MERCADO = "mercado"
    MORADIA = "moradia"
    TRANSPORTE = "transporte"
    SAUDE = "saude"
    LAZER = "lazer"
    ESTUDOS = "estudos"
    OUTROS = "outros"


class ErroDeGasto(ValueError):
    """Erro de dado ou regra: a CLI mostra a mensagem e sai com código 1."""


@dataclass(frozen=True)
class Gasto:
    data: date
    descricao: str
    valor: Decimal
    categoria: Categoria

    def __post_init__(self) -> None:
        if not self.descricao.strip():
            raise ErroDeGasto("a descrição não pode ficar vazia")
        if self.valor <= 0:
            raise ErroDeGasto(f"o valor precisa ser positivo (veio {self.valor})")

    @classmethod
    def de_textos(cls, data: str, descricao: str, valor: str, categoria: str) -> Gasto:
        """Monta um Gasto a partir de texto (do terminal ou do CSV), validando cada campo."""
        try:
            dia = date.fromisoformat(data)
        except ValueError:
            raise ErroDeGasto(f"data inválida: {data!r} (use AAAA-MM-DD)") from None
        try:
            quantia = Decimal(valor.replace(",", "."))
        except InvalidOperation:
            raise ErroDeGasto(f"valor inválido: {valor!r}") from None
        try:
            tipo = Categoria(categoria.strip().lower())
        except ValueError:
            opcoes = ", ".join(c.value for c in Categoria)
            raise ErroDeGasto(f"categoria inválida: {categoria!r} (opções: {opcoes})") from None
        return cls(dia, descricao.strip(), quantia.quantize(Decimal("0.01")), tipo)
