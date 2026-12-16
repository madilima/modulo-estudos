# Projeto: controle de gastos (CLI)

Um programa de linha de comando para registrar gastos e ver o resumo do mês, gravando num CSV. Junta o módulo [Do script ao projeto](../README.md): pacote em `src/`, `pyproject.toml`, `dataclass` imutável, `Enum`, `Decimal`, `@classmethod`, `@property`, `argparse`, leitura e escrita de CSV, `mypy --strict` e 15 testes com `pytest`.

Sem dependências para rodar: só a biblioteca padrão do Python 3.11+.

## Rodando

Com o [`uv`](../01-ambiente-e-estrutura.md#uv-o-jeito-moderno):

```bash
cd python/do-script-ao-projeto/projeto-gastos
uv run gastos --help
```

```bash
uv run pytest
```

```bash
uv run mypy
```

Sem o `uv`, com `venv` e `pip`:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -e . pytest mypy
gastos --help
```

## Uso (saídas reais)

```
$ uv run gastos adicionar 1200 Aluguel -c moradia -d 2026-12-01
registrado: 2026-12-01 Aluguel R$ 1.200,00 [moradia]
$ uv run gastos adicionar 87,40 Feira -c mercado -d 2026-12-01
registrado: 2026-12-01 Feira R$ 87,40 [mercado]
$ uv run gastos adicionar 412.60 Mercado do mês -c mercado -d 2026-12-03
registrado: 2026-12-03 Mercado do mês R$ 412,60 [mercado]
$ uv run gastos adicionar 32 Cinema -c lazer -d 2026-12-06
registrado: 2026-12-06 Cinema R$ 32,00 [lazer]
$ uv run gastos adicionar 5.50 Ônibus -c transporte -d 2026-12-08
registrado: 2026-12-08 Ônibus R$ 5,50 [transporte]
$ uv run gastos listar -m 2026-12
2026-12-01   R$ 1.200,00  moradia     Aluguel
2026-12-01      R$ 87,40  mercado     Feira
2026-12-03     R$ 412,60  mercado     Mercado do mês
2026-12-06      R$ 32,00  lazer       Cinema
2026-12-08       R$ 5,50  transporte  Ônibus
$ uv run gastos resumo -m 2026-12
2026-12: 5 gastos, total R$ 1.737,50, média R$ 347,50
maior: Aluguel (R$ 1.200,00)
  moradia     R$ 1.200,00  ██████████████
  mercado       R$ 500,00  ██████
  lazer          R$ 32,00  
  transporte      R$ 5,50  
$ uv run gastos adicionar dez Pizza
erro: valor inválido: 'dez'
```

Uma opção fora da lista é recusada pelo próprio `argparse` (as mensagens dele são em inglês):

```
gastos adicionar: error: argument -c/--categoria: invalid choice: 'comida' (choose from mercado, moradia, transporte, saude, lazer, estudos, outros)
```

O arquivo gerado é um CSV comum, que abre no Excel ou no pandas:

```
data,descricao,valor,categoria
2026-12-01,Aluguel,1200.00,moradia
2026-12-01,Feira,87.40,mercado
```

Por padrão o arquivo é `gastos.csv` na pasta atual; para usar outro, passe `--arquivo caminho.csv` ou defina `GASTOS_ARQUIVO`.

## Como está organizado

| Arquivo | Papel | Capítulo |
|---------|-------|----------|
| [`src/gastos/modelo.py`](src/gastos/modelo.py) | `Gasto` (dataclass imutável), `Categoria` (Enum), `ErroDeGasto`, o construtor `de_textos` que valida tudo o que vem como texto | 2 e 3 |
| [`src/gastos/repositorio.py`](src/gastos/repositorio.py) | o **único** lugar que conhece o CSV; aponta a linha do arquivo quando um dado está quebrado | 1 |
| [`src/gastos/relatorio.py`](src/gastos/relatorio.py) | funções puras: filtrar por mês, somar por categoria, resumo, formatar em reais | 2 e 4 |
| [`src/gastos/cli.py`](src/gastos/cli.py) | `argparse` com subcomandos; transforma `ErroDeGasto` em mensagem e código de saída 1 | 1 |
| [`src/gastos/__main__.py`](src/gastos/__main__.py) | permite `python -m gastos` | 1 |
| [`tests/`](tests/) | 15 testes: modelo, relatório e a CLI de ponta a ponta | 5 |

As camadas só conversam numa direção: `cli` → `repositorio` / `relatorio` → `modelo`. O modelo e o relatório não sabem que existe arquivo nem terminal, e por isso são testados com dados em memória.

## Decisões que valem notar

- **`Decimal` com `quantize`**: "87,4" vira `Decimal("87.40")`. Nada de `float` em dinheiro.
- **`brl()` sem `locale`**: formatar com `locale.setlocale` depende de o sistema ter o pt_BR instalado. A função troca vírgula e ponto à mão e funciona em qualquer máquina.
- **Datas em ISO** (`2026-12-05`) no arquivo e na linha de comando: ordenam certo como texto, e `date.fromisoformat` lê sem configuração.
- **`main(argv)` recebe a lista de argumentos**: os testes chamam `main([...])` sem mexer em `sys.argv`.
- **Erro esperado × bug**: `ErroDeGasto` vira uma mensagem amigável; qualquer outra exceção mostra o *traceback* completo, porque é um bug a corrigir.

## Melhorias para praticar

1. Comando `remover` (dica: reescreva o CSV inteiro sem a linha).
2. Orçamento por categoria num arquivo `orcamento.toml` (o Python lê TOML com `tomllib`) e um aviso no resumo quando passar do limite.
3. Comando `exportar --json`.
4. Trocar o CSV por SQLite (`sqlite3`) criando um `RepositorioSqlite` com os mesmos métodos `listar` e `adicionar`: o resto do programa não muda.
5. Gráfico do mês com `matplotlib`, salvo em PNG (veja a trilha de [Python para dados](../../../ciencia-de-dados/python-para-dados/)).
