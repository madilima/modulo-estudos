from datetime import date
from decimal import Decimal

import pytest

from gastos import relatorio
from gastos.modelo import Categoria, Gasto


@pytest.fixture
def gastos() -> list[Gasto]:
    return [
        Gasto(date(2026, 11, 28), "Aluguel", Decimal("1200.00"), Categoria.MORADIA),
        Gasto(date(2026, 12, 1), "Feira", Decimal("87.40"), Categoria.MERCADO),
        Gasto(date(2026, 12, 3), "Mercado do mês", Decimal("412.60"), Categoria.MERCADO),
        Gasto(date(2026, 12, 6), "Cinema", Decimal("32.00"), Categoria.LAZER),
    ]


def test_do_mes_filtra_pelo_prefixo(gastos):
    assert [g.descricao for g in relatorio.do_mes(gastos, "2026-12")] == ["Feira", "Mercado do mês", "Cinema"]


def test_resumo_do_mes(gastos):
    r = relatorio.resumir(relatorio.do_mes(gastos, "2026-12"))
    assert r.total == Decimal("532.00")
    assert r.quantidade == 3
    assert r.media == Decimal("177.33")
    assert r.maior is not None and r.maior.descricao == "Mercado do mês"
    assert list(r.por_categoria.items()) == [(Categoria.MERCADO, Decimal("500.00")), (Categoria.LAZER, Decimal("32.00"))]


def test_resumo_vazio():
    r = relatorio.resumir([])
    assert (r.total, r.media, r.maior, r.por_categoria) == (Decimal("0.00"), Decimal("0.00"), None, {})


@pytest.mark.parametrize(
    ("valor", "esperado"),
    [(Decimal("0"), "R$ 0,00"), (Decimal("32.9"), "R$ 32,90"), (Decimal("1234567.5"), "R$ 1.234.567,50")],
)
def test_brl(valor, esperado):
    assert relatorio.brl(valor) == esperado
