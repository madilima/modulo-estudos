# 5. Testes com `pytest`

**Resposta direta:** um teste é uma função cujo nome começa com `test_` e que usa `assert` para conferir um resultado. O `pytest` encontra e roda todos os testes da pasta `tests/`. Use **fixtures** para preparar dados, **`parametrize`** para testar vários casos com o mesmo código e **`pytest.raises`** para conferir erros.

Os exemplos deste capítulo são os testes reais do [projeto de gastos](projeto-gastos/tests/).

## Instalando e rodando

```bash
uv add --dev pytest
uv run pytest
```

```
...............                                                          [100%]
15 passed in 0.02s
```

| Opção | Faz |
|-------|-----|
| `pytest -v` | mostra o nome de cada teste |
| `pytest tests/test_relatorio.py` | só um arquivo |
| `pytest -k brl` | só testes cujo nome contém "brl" |
| `pytest -x` | para no primeiro que falhar |
| `pytest --lf` | roda de novo só os que falharam da última vez |
| `pytest -s` | mostra os `print` |

## O primeiro teste

```python
# tests/test_modelo.py
from datetime import date
from decimal import Decimal

from gastos.modelo import Categoria, Gasto


def test_de_textos_converte_e_arredonda():
    gasto = Gasto.de_textos("2026-12-05", "  Feira  ", "87,4", "Mercado")
    assert gasto == Gasto(date(2026, 12, 5), "Feira", Decimal("87.40"), Categoria.MERCADO)
```

Um `assert` comum. Quando falha, o `pytest` mostra os dois lados da comparação em detalhe, sem precisar de `assertEqual` e companhia.

Um bom teste tem três partes, às vezes chamadas de **Arrange, Act, Assert**: preparar os dados, executar a ação, conferir o resultado. O nome do teste diz **o comportamento** esperado: `test_resumo_vazio`, `test_erro_vira_mensagem_e_codigo_1`.

## Testando exceções

```python
import pytest

from gastos.modelo import ErroDeGasto


def test_descricao_vazia():
    with pytest.raises(ErroDeGasto, match="descrição"):
        Gasto.de_textos("2026-12-05", "   ", "10", "lazer")
```

O teste passa só se o bloco lançar `ErroDeGasto` **e** a mensagem contiver "descrição". `match` aceita expressão regular.

## `parametrize`: um teste, vários casos

```python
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
```

Viram **quatro** testes independentes: se um caso falhar, os outros continuam rodando e o relatório diz qual quebrou.

## Fixtures: dados prontos para os testes

```python
@pytest.fixture
def gastos() -> list[Gasto]:
    return [
        Gasto(date(2026, 11, 28), "Aluguel", Decimal("1200.00"), Categoria.MORADIA),
        Gasto(date(2026, 12, 1), "Feira", Decimal("87.40"), Categoria.MERCADO),
        Gasto(date(2026, 12, 3), "Mercado do mês", Decimal("412.60"), Categoria.MERCADO),
        Gasto(date(2026, 12, 6), "Cinema", Decimal("32.00"), Categoria.LAZER),
    ]


def test_resumo_do_mes(gastos):  # o parâmetro com o nome da fixture recebe o valor
    r = relatorio.resumir(relatorio.do_mes(gastos, "2026-12"))
    assert r.total == Decimal("532.00")
    assert r.media == Decimal("177.33")
```

- Cada teste recebe uma **cópia nova** da fixture: um teste não estraga os dados do outro.
- Fixtures usadas em vários arquivos vão em `tests/conftest.py`; o `pytest` encontra sozinho.
- Uma fixture com `yield` prepara antes e limpa depois (como um gerenciador de contexto).

### Fixtures prontas do `pytest`

| Fixture | Dá |
|---------|----|
| `tmp_path` | uma pasta temporária nova (`pathlib.Path`), apagada depois |
| `capsys` | o que foi impresso: `capsys.readouterr().out` e `.err` |
| `monkeypatch` | troca temporária de variável de ambiente, atributo ou função |

```python
def test_adicionar_e_resumir(tmp_path, capsys):
    arquivo = tmp_path / "gastos.csv"
    base = ["--arquivo", str(arquivo)]

    assert main([*base, "adicionar", "87,40", "Feira", "-c", "mercado", "-d", "2026-12-01"]) == 0
    assert main([*base, "adicionar", "32", "Cinema", "-c", "lazer", "-d", "2026-12-06"]) == 0
    capsys.readouterr()  # descarta o que foi impresso até aqui

    assert main([*base, "resumo", "-m", "2026-12"]) == 0
    saida = capsys.readouterr().out
    assert "2 gastos, total R$ 119,40" in saida
```

Esse teste roda o programa **inteiro**, como alguém no terminal, mas num arquivo temporário. Funciona porque `main` recebe a lista de argumentos (`main(argv)`) em vez de ler direto de `sys.argv`: um pequeno detalhe de projeto que torna a CLI testável.

```python
def test_le_arquivo_da_variavel(monkeypatch, tmp_path):
    monkeypatch.setenv("GASTOS_ARQUIVO", str(tmp_path / "x.csv"))
    ...
```

## O que testar

- **Regras de negócio** (o mais importante): cálculos, validações, filtros. Estes são rápidos e não precisam de arquivo, rede nem banco, se o código separar as regras da entrada e saída.
- **Os limites:** lista vazia, zero, valor negativo, texto com espaço, data inválida, o último dia do mês.
- **Os erros:** a mensagem certa e o código de saída certo.
- **Um ou dois testes de ponta a ponta**, como o `test_adicionar_e_resumir`.

Não precisa testar o Python nem as bibliotecas (se `sorted` ordena, se o `csv` lê CSV).

## Cobertura

```bash
uv add --dev pytest-cov
uv run pytest --cov=gastos --cov-report=term-missing
```

Mostra quais linhas nunca foram executadas pelos testes. É um mapa do que falta, não uma meta: 100% de cobertura com asserts fracos vale menos do que 80% com asserts bons.

## Exercícios

1. Escreva um teste para `relatorio.barra` com total zero.
2. Com `parametrize`, teste `do_mes` para "2026-11", "2026-12" e "2027-01".
3. Escreva um teste que confere que `listar` num arquivo que não existe devolve lista vazia, usando `tmp_path`.

<details>
<summary>Ver respostas</summary>

```python
def test_barra_com_total_zero():
    assert relatorio.barra(Decimal("10"), Decimal("0")) == ""


@pytest.mark.parametrize(("mes", "quantidade"), [("2026-11", 1), ("2026-12", 3), ("2027-01", 0)])
def test_do_mes_quantidade(gastos, mes, quantidade):
    assert len(relatorio.do_mes(gastos, mes)) == quantidade


def test_listar_sem_arquivo(tmp_path):
    assert RepositorioCsv(tmp_path / "nao-existe.csv").listar() == []
```
</details>
