from datetime import date
from decimal import Decimal

import pytest

from gastos.modelo import Categoria, ErroDeGasto, Gasto


def test_de_textos_converte_e_arredonda():
    gasto = Gasto.de_textos("2026-12-05", "  Feira  ", "87,4", "Mercado")
    assert gasto == Gasto(date(2026, 12, 5), "Feira", Decimal("87.40"), Categoria.MERCADO)


@pytest.mark.parametrize(
    ("data", "valor", "categoria", "mensagem"),
    [
        ("05/12/2026", "10", "lazer", "data inválida"),
        ("2026-12-05", "dez", "lazer", "valor inválido"),
        ("2026-12-05", "-3", "lazer", "precisa ser positivo"),
        ("2026-12-05", "10", "viagem", "categoria inválida"),
    ],
)
def test_de_textos_recusa_dados_errados(data, valor, categoria, mensagem):
    with pytest.raises(ErroDeGasto, match=mensagem):
        Gasto.de_textos(data, "algo", valor, categoria)


def test_descricao_vazia():
    with pytest.raises(ErroDeGasto, match="descrição"):
        Gasto.de_textos("2026-12-05", "   ", "10", "lazer")
