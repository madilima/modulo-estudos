# 1. Ambiente virtual, dependências e estrutura

**Resposta direta:** cada projeto Python tem o **seu ambiente virtual** (`.venv`), com as suas bibliotecas, separado do Python do sistema e dos outros projetos. As dependências ficam declaradas no `pyproject.toml`. O código vai numa pasta de pacote (`src/nome_do_pacote/`) e os testes em `tests/`.

## Por que ambiente virtual?

Sem ele, toda biblioteca vai para o Python global da máquina. Aí:

- O projeto A precisa do `pandas 2.2` e o projeto B do `pandas 1.5`. Só cabe um.
- Você não sabe mais quais bibliotecas cada projeto usa de verdade.
- No macOS e em muitos Linux, o `pip install` global é bloqueado (`error: externally-managed-environment`) justamente para não quebrar o sistema.

## `venv` + `pip` (o jeito que vem com o Python)

```bash
python3 -m venv .venv
source .venv/bin/activate
```

No Windows, a ativação é `.venv\Scripts\activate`. Com o ambiente ativo, o terminal mostra `(.venv)` e `python`/`pip` passam a ser os do projeto:

```bash
pip install requests pytest
pip freeze > requirements.txt
```

Em outra máquina:

```bash
pip install -r requirements.txt
```

Para sair do ambiente: `deactivate`.

⚠️ A pasta `.venv` **não** vai para o Git (coloque no `.gitignore`). Ela é recriada a partir das dependências declaradas.

## `uv`: o jeito moderno

O [`uv`](https://docs.astral.sh/uv/) faz tudo o que `venv`, `pip` e `pyenv` fazem, muito mais rápido, e se tornou o padrão em projetos novos:

```bash
brew install uv
```

```bash
uv init meu-projeto --package
cd meu-projeto
uv add requests
uv add --dev pytest mypy
uv run pytest
```

| Comando | Faz |
|---------|-----|
| `uv init --package` | cria o projeto com `pyproject.toml` e `src/` |
| `uv add pacote` | instala e registra a dependência |
| `uv add --dev pacote` | dependência só de desenvolvimento (testes, lint) |
| `uv run comando` | roda dentro do ambiente do projeto (cria o `.venv` se precisar) |
| `uv sync` | instala exatamente o que está no `uv.lock` |
| `uv run --python 3.12 ...` | baixa e usa outra versão do Python |

O `uv.lock` registra a versão **exata** de cada pacote: commite junto, para todo mundo instalar o mesmo.

## `pyproject.toml`

O arquivo que descreve o projeto. O do [projeto de gastos](projeto-gastos/pyproject.toml):

```toml
[project]
name = "gastos"
version = "1.0.0"
description = "Controle de gastos pessoais pela linha de comando, gravando em CSV."
requires-python = ">=3.11"
dependencies = []                      # bibliotecas para RODAR

[project.scripts]
gastos = "gastos.cli:main"             # cria o comando "gastos" que chama main()

[dependency-groups]
dev = ["pytest>=8", "mypy>=1.10"]      # só para DESENVOLVER

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"

[tool.pytest.ini_options]
testpaths = ["tests"]

[tool.mypy]
strict = true
files = ["src"]
```

Ferramentas como `pytest`, `mypy` e `ruff` leem a configuração da seção `[tool.*]` deste mesmo arquivo.

## Estrutura de pastas

```
projeto-gastos/
├── pyproject.toml
├── uv.lock
├── .gitignore
├── src/
│   └── gastos/              o pacote (a pasta com __init__.py)
│       ├── __init__.py
│       ├── __main__.py      permite rodar com "python -m gastos"
│       ├── modelo.py
│       ├── repositorio.py
│       ├── relatorio.py
│       └── cli.py
└── tests/
    ├── test_modelo.py
    ├── test_relatorio.py
    └── test_cli.py
```

- **Módulo** é um arquivo `.py`. **Pacote** é uma pasta de módulos com `__init__.py`.
- O *src layout* (código dentro de `src/`) obriga a instalar o pacote para usá-lo, o que garante que os testes rodam contra o pacote como ele vai ser usado de verdade.
- Imports **absolutos** a partir do pacote: `from gastos.modelo import Gasto`.

## `if __name__ == "__main__":`

Todo arquivo `.py` tem a variável `__name__`. Ela vale `"__main__"` quando o arquivo é **executado**, e o nome do módulo quando ele é **importado**:

```python
# conversor.py
def celsius_para_fahrenheit(c: float) -> float:
    return c * 9 / 5 + 32


if __name__ == "__main__":
    # só roda com "python conversor.py", não quando alguém faz "import conversor"
    print(celsius_para_fahrenheit(25))
```

Sem o `if`, importar o módulo (num teste, por exemplo) executaria o `print`.

Num pacote, o arquivo `__main__.py` cumpre o mesmo papel: `python -m gastos` roda o que está nele.

## Variáveis de ambiente e configuração

Senhas, chaves de API e caminhos mudam de máquina para máquina e **não** vão no código:

```python
import os

arquivo = os.environ.get("GASTOS_ARQUIVO", "gastos.csv")  # padrão se não existir
chave = os.environ["CHAVE_API"]  # KeyError se não existir: falha cedo e avisa
```

```bash
GASTOS_ARQUIVO=~/financas/2026.csv uv run gastos resumo
```

## `.gitignore` de um projeto Python

```
.venv/
__pycache__/
.pytest_cache/
.mypy_cache/
*.egg-info/
.env
```

## Resumo

- Um `.venv` por projeto; nunca instale no Python do sistema.
- Dependências no `pyproject.toml`, versões exatas no `uv.lock` (ou `requirements.txt`).
- Código em `src/pacote/`, testes em `tests/`, imports absolutos.
- `if __name__ == "__main__":` separa "rodar" de "importar".
- Configuração que muda por máquina vem de variáveis de ambiente.
