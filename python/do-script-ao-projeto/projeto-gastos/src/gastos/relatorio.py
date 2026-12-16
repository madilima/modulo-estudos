from __future__ import annotations

from collections import defaultdict
from collections.abc import Iterable
from dataclasses import dataclass
from decimal import Decimal

from gastos.modelo import Categoria, Gasto


def do_mes(gastos: Iterable[Gasto], mes: str) -> list[Gasto]:
    """mes no formato AAAA-MM."""
    return [g for g in gastos if g.data.isoformat().startswith(mes)]


def por_categoria(gastos: Iterable[Gasto]) -> dict[Categoria, Decimal]:
    totais: defaultdict[Categoria, Decimal] = defaultdict(Decimal)
    for gasto in gastos:
        totais[gasto.categoria] += gasto.valor
    return dict(sorted(totais.items(), key=lambda par: par[1], reverse=True))


@dataclass(frozen=True)
class Resumo:
    total: Decimal
    quantidade: int
    maior: Gasto | None
    por_categoria: dict[Categoria, Decimal]

    @property
    def media(self) -> Decimal:
        if self.quantidade == 0:
            return Decimal("0.00")
        return (self.total / self.quantidade).quantize(Decimal("0.01"))


def resumir(gastos: list[Gasto]) -> Resumo:
    return Resumo(
        total=sum((g.valor for g in gastos), start=Decimal("0.00")),
        quantidade=len(gastos),
        maior=max(gastos, key=lambda g: g.valor, default=None),
        por_categoria=por_categoria(gastos),
    )


def brl(valor: Decimal) -> str:
    """Decimal('1234.5') -> 'R$ 1.234,50' (sem depender do locale do sistema)."""
    inteiro, centavos = f"{valor:,.2f}".split(".")
    return f"R$ {inteiro.replace(',', '.')},{centavos}"


def barra(parte: Decimal, total: Decimal, largura: int = 20) -> str:
    if total == 0:
        return ""
    return "█" * round(parte / total * largura)
