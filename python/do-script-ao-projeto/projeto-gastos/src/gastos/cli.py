from __future__ import annotations

import argparse
import os
import sys
from datetime import date
from pathlib import Path

from gastos import relatorio
from gastos.modelo import Categoria, ErroDeGasto, Gasto
from gastos.repositorio import RepositorioCsv


def criar_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="gastos", description="Controle de gastos pessoais em CSV.")
    parser.add_argument(
        "--arquivo",
        type=Path,
        default=Path(os.environ.get("GASTOS_ARQUIVO", "gastos.csv")),
        help="arquivo CSV (padrão: gastos.csv ou a variável GASTOS_ARQUIVO)",
    )
    comandos = parser.add_subparsers(dest="comando", required=True)

    novo = comandos.add_parser("adicionar", help="registra um gasto")
    novo.add_argument("valor", help="ex.: 32.90 ou 32,90")
    novo.add_argument("descricao", nargs="+", help="o que foi")
    novo.add_argument("-c", "--categoria", default="outros", choices=[c.value for c in Categoria])
    novo.add_argument("-d", "--data", default=date.today().isoformat(), help="AAAA-MM-DD (padrão: hoje)")

    listar = comandos.add_parser("listar", help="lista os gastos")
    listar.add_argument("-m", "--mes", help="AAAA-MM")

    resumo = comandos.add_parser("resumo", help="total, média e gastos por categoria")
    resumo.add_argument("-m", "--mes", help="AAAA-MM (padrão: mês atual)")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = criar_parser().parse_args(argv)
    repositorio = RepositorioCsv(args.arquivo)

    try:
        if args.comando == "adicionar":
            gasto = Gasto.de_textos(args.data, " ".join(args.descricao), args.valor, args.categoria)
            repositorio.adicionar(gasto)
            print(f"registrado: {gasto.data} {gasto.descricao} {relatorio.brl(gasto.valor)} [{gasto.categoria.value}]")

        elif args.comando == "listar":
            gastos = repositorio.listar()
            if args.mes:
                gastos = relatorio.do_mes(gastos, args.mes)
            if not gastos:
                print("nenhum gasto")
            for g in sorted(gastos, key=lambda g: g.data):
                print(f"{g.data}  {relatorio.brl(g.valor):>12}  {g.categoria.value:<10}  {g.descricao}")

        elif args.comando == "resumo":
            mes = args.mes or date.today().isoformat()[:7]
            r = relatorio.resumir(relatorio.do_mes(repositorio.listar(), mes))
            print(f"{mes}: {r.quantidade} gastos, total {relatorio.brl(r.total)}, média {relatorio.brl(r.media)}")
            if r.maior:
                print(f"maior: {r.maior.descricao} ({relatorio.brl(r.maior.valor)})")
            for categoria, valor in r.por_categoria.items():
                print(f"  {categoria.value:<10} {relatorio.brl(valor):>12}  {relatorio.barra(valor, r.total)}")

    except ErroDeGasto as erro:
        print(f"erro: {erro}", file=sys.stderr)
        return 1
    return 0
