from decimal import Decimal

from gastos.cli import main
from gastos.repositorio import RepositorioCsv


def test_adicionar_e_resumir(tmp_path, capsys):
    arquivo = tmp_path / "gastos.csv"
    base = ["--arquivo", str(arquivo)]

    assert main([*base, "adicionar", "87,40", "Feira", "-c", "mercado", "-d", "2026-12-01"]) == 0
    assert main([*base, "adicionar", "32", "Cinema", "-c", "lazer", "-d", "2026-12-06"]) == 0
    capsys.readouterr()  # descarta o que foi impresso até aqui

    assert main([*base, "resumo", "-m", "2026-12"]) == 0
    saida = capsys.readouterr().out
    assert "2 gastos, total R$ 119,40" in saida
    assert "maior: Feira" in saida

    gastos = RepositorioCsv(arquivo).listar()
    assert [g.valor for g in gastos] == [Decimal("87.40"), Decimal("32.00")]


def test_erro_vira_mensagem_e_codigo_1(tmp_path, capsys):
    codigo = main(["--arquivo", str(tmp_path / "g.csv"), "adicionar", "abc", "Feira"])
    assert codigo == 1
    assert "valor inválido" in capsys.readouterr().err


def test_csv_quebrado_aponta_a_linha(tmp_path, capsys):
    arquivo = tmp_path / "g.csv"
    arquivo.write_text("data,descricao,valor,categoria\n2026-12-01,Feira,87.40,mercado\n2026-13-01,X,1,lazer\n", encoding="utf-8")
    assert main(["--arquivo", str(arquivo), "listar"]) == 1
    assert "linha 3" in capsys.readouterr().err
