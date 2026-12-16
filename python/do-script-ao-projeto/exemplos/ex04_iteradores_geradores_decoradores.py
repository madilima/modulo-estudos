"""Capítulo 4 — iteradores, geradores, decoradores e gerenciadores de contexto."""

import time
from contextlib import contextmanager
from functools import wraps
from pathlib import Path
import tempfile


# --- geradores: produzem um valor por vez, sob demanda
def ler_linhas_validas(caminho: Path):
    with caminho.open(encoding="utf-8") as arquivo:
        for numero, linha in enumerate(arquivo, start=1):
            linha = linha.strip()
            if not linha or linha.startswith("#"):
                continue
            yield numero, linha


def em_lotes(itens, tamanho: int):
    lote = []
    for item in itens:
        lote.append(item)
        if len(lote) == tamanho:
            yield lote
            lote = []
    if lote:
        yield lote


# --- decoradores: embrulham uma função para acrescentar comportamento
def cronometrar(funcao):
    @wraps(funcao)  # preserva o nome e a docstring da função original
    def embrulho(*args, **kwargs):
        inicio = time.perf_counter()
        resultado = funcao(*args, **kwargs)
        decorrido = (time.perf_counter() - inicio) * 1000
        print(f"{funcao.__name__} levou {decorrido:.0f} ms")
        return resultado

    return embrulho


def tentar_de_novo(vezes: int):  # decorador com parâmetro: uma fábrica de decoradores
    def decorador(funcao):
        @wraps(funcao)
        def embrulho(*args, **kwargs):
            for tentativa in range(1, vezes + 1):
                try:
                    return funcao(*args, **kwargs)
                except ConnectionError as erro:
                    print(f"  tentativa {tentativa} falhou: {erro}")
            raise ConnectionError(f"desisti depois de {vezes} tentativas")

        return embrulho

    return decorador


@cronometrar
def processar(n: int) -> int:
    time.sleep(0.05)
    return sum(range(n))


falhas = iter([True, True, False])


@tentar_de_novo(vezes=3)
def chamar_api() -> str:
    if next(falhas):
        raise ConnectionError("tempo esgotado")
    return "200 OK"


# --- gerenciador de contexto: prepara e sempre limpa, mesmo com erro
@contextmanager
def etapa(nome: str):
    print(f"> {nome}")
    inicio = time.perf_counter()
    try:
        yield
    finally:
        print(f"< {nome} ({(time.perf_counter() - inicio) * 1000:.0f} ms)")


with tempfile.TemporaryDirectory() as pasta:
    arquivo = Path(pasta) / "dados.txt"
    arquivo.write_text("# cabeçalho\nmaçã\n\nbanana\n# comentário\nuva\n", encoding="utf-8")
    print(list(ler_linhas_validas(arquivo)))

print(list(em_lotes(range(1, 8), 3)))

quadrados = (n * n for n in range(1_000_000))  # expressão geradora: não cria a lista
print("primeiros:", [next(quadrados) for _ in range(5)])

print(processar(1000), processar.__name__)
print(chamar_api())

with etapa("importar"):
    time.sleep(0.02)

try:
    with etapa("exportar"):
        raise RuntimeError("disco cheio")
except RuntimeError as erro:
    print("erro tratado:", erro)
