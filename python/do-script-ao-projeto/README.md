# Python: do script ao projeto

Os cadernos de [fundamentos](../fundamentos/), [estruturas de dados](../estrutura-de-dados/), [funções e módulos](../funcoes-e-modulos/) e [intermediário](../intermediario/) ensinam a linguagem, um assunto por vez, no Colab. Este módulo ensina o que falta para sair do caderno e **construir um projeto de verdade**: um programa com pastas, dependências isoladas, tipos, classes bem pensadas, testes automatizados e um comando que qualquer pessoa consegue rodar.

Versão usada: **Python 3.12** (o projeto exige 3.11 ou mais novo). Todos os exemplos foram executados e as saídas mostradas são reais. O projeto tem 15 testes passando e passa no `mypy --strict`.

## Índice

| # | Tema | Arquivo |
|---|------|---------|
| 1 | Ambiente virtual, `pip`, `uv`, `pyproject.toml`, estrutura de pastas, `if __name__ == "__main__"` | [01-ambiente-e-estrutura.md](01-ambiente-e-estrutura.md) |
| 2 | Type hints, `mypy`, `dataclass`, `Enum`, `Decimal` para dinheiro | [02-tipos-e-dataclasses.md](02-tipos-e-dataclasses.md) |
| 3 | POO na prática: `@property`, métodos especiais (`__repr__`, `__eq__`…), composição, classes abstratas, `Protocol` | [03-poo-na-pratica.md](03-poo-na-pratica.md) |
| 4 | Iteradores, geradores (`yield`), decoradores e gerenciadores de contexto (`with`) | [04-geradores-decoradores-contexto.md](04-geradores-decoradores-contexto.md) |
| 5 | Testes com `pytest`: asserts, fixtures, `parametrize`, `tmp_path`, `capsys`, testar exceções | [05-testes-com-pytest.md](05-testes-com-pytest.md) |
| 🛠️ | **Projeto: controle de gastos (CLI)** com CSV, `argparse` e relatório | [projeto-gastos/](projeto-gastos/README.md) |

## Rodando os exemplos

Os exemplos ficam em [`exemplos/`](exemplos/). Com Python 3.12 instalado:

```bash
cd python/do-script-ao-projeto/exemplos
python3 ex02_tipos_e_dataclasses.py
```

Sem o Python novo na máquina, o [`uv`](01-ambiente-e-estrutura.md#uv-o-jeito-moderno) baixa e usa a versão certa:

```bash
uv run --python 3.12 python ex02_tipos_e_dataclasses.py
```

## Pré-requisitos

Variáveis, condicionais, laços, listas, dicionários, funções, `try`/`except`, leitura de arquivos e o básico de classes, todos nos cadernos anteriores. Se algum termo deste módulo for novidade, volte ao caderno correspondente do [intermediário](../intermediario/).
