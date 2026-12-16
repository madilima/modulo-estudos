"""Capítulo 2 — type hints, dataclasses e enums."""

from dataclasses import dataclass, field, asdict
from datetime import date
from decimal import Decimal
from enum import Enum


class Categoria(Enum):
    MERCADO = "mercado"
    TRANSPORTE = "transporte"
    LAZER = "lazer"


@dataclass
class Despesa:
    descricao: str
    valor: Decimal
    categoria: Categoria
    data: date = field(default_factory=date.today)
    tags: list[str] = field(default_factory=list)  # nunca use tags: list = [] como padrão

    def __post_init__(self) -> None:
        if self.valor <= 0:
            raise ValueError(f"valor precisa ser positivo, veio {self.valor}")


@dataclass(frozen=True)
class Ponto:
    x: float
    y: float


def total(despesas: list[Despesa], categoria: Categoria | None = None) -> Decimal:
    return sum(
        (d.valor for d in despesas if categoria is None or d.categoria == categoria),
        start=Decimal("0"),
    )


def buscar(despesas: list[Despesa], texto: str) -> Despesa | None:
    for despesa in despesas:
        if texto.lower() in despesa.descricao.lower():
            return despesa
    return None


despesas = [
    Despesa("Feira", Decimal("87.40"), Categoria.MERCADO, date(2026, 12, 1)),
    Despesa("Ônibus", Decimal("5.50"), Categoria.TRANSPORTE, date(2026, 12, 2), ["trabalho"]),
    Despesa("Cinema", Decimal("32.00"), Categoria.LAZER, date(2026, 12, 6)),
]

print(despesas[1])
print("total:", total(despesas))
print("mercado:", total(despesas, Categoria.MERCADO))
print("achou:", buscar(despesas, "cine"))
print("não achou:", buscar(despesas, "aluguel"))
print("como dict:", asdict(despesas[0]))
print("igualdade por valor:", Ponto(1, 2) == Ponto(1, 2))
print("Categoria('lazer') ->", Categoria("lazer"), "| .value ->", Categoria.LAZER.value)
print("float x Decimal:", 0.1 + 0.2, "|", Decimal("0.1") + Decimal("0.2"))

try:
    Despesa("Estorno", Decimal("-10"), Categoria.LAZER)
except ValueError as erro:
    print("erro:", erro)

try:
    p = Ponto(1, 2)
    p.x = 5  # type: ignore[misc]
except AttributeError as erro:
    print("frozen:", type(erro).__name__)
