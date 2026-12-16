from __future__ import annotations

import csv
from pathlib import Path

from gastos.modelo import ErroDeGasto, Gasto

CAMPOS = ["data", "descricao", "valor", "categoria"]


class RepositorioCsv:
    """Lê e grava os gastos num CSV. É o único lugar do programa que conhece o arquivo."""

    def __init__(self, caminho: Path) -> None:
        self.caminho = caminho

    def listar(self) -> list[Gasto]:
        if not self.caminho.exists():
            return []
        with self.caminho.open(newline="", encoding="utf-8") as arquivo:
            leitor = csv.DictReader(arquivo)
            gastos = []
            for numero, linha in enumerate(leitor, start=2):  # linha 1 é o cabeçalho
                try:
                    gastos.append(Gasto.de_textos(**{campo: linha[campo] for campo in CAMPOS}))
                except (ErroDeGasto, KeyError, TypeError) as erro:
                    raise ErroDeGasto(f"{self.caminho}, linha {numero}: {erro}") from None
            return gastos

    def adicionar(self, gasto: Gasto) -> None:
        novo = not self.caminho.exists()
        with self.caminho.open("a", newline="", encoding="utf-8") as arquivo:
            escritor = csv.DictWriter(arquivo, fieldnames=CAMPOS)
            if novo:
                escritor.writeheader()
            escritor.writerow(
                {
                    "data": gasto.data.isoformat(),
                    "descricao": gasto.descricao,
                    "valor": str(gasto.valor),
                    "categoria": gasto.categoria.value,
                }
            )
