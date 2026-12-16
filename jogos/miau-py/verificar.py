"""
Confere as fases do Miau.py com o mesmo motor que roda no navegador.

    python3 jogos/miau-py/verificar.py

Para cada fase:
  - a solução de referência precisa resolver todos os mapas e requisitos;
  - o código inicial NÃO pode resolver a fase sozinho.
Precisa do Node só para ler o niveis.js.
"""

import json
import os
import subprocess
import sys

PASTA = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, PASTA)

import motor  # noqa: E402


def carregar_niveis():
    script = "console.log(JSON.stringify(require(process.argv[1])))"
    saida = subprocess.check_output(["node", "-e", script, os.path.join(PASTA, "niveis.js")])
    return json.loads(saida)


def main():
    niveis = carregar_niveis()
    problemas = 0
    for numero, nivel in enumerate(niveis, start=1):
        nivel_json = json.dumps(nivel)

        resultado = json.loads(motor.rodar(nivel["solucao"], nivel_json))
        if resultado["resolvido"]:
            acoes = sum(len(m["acoes"]) for m in resultado["mapas"])
            print("ok    %2d. %s (%d ações)" % (numero, nivel["titulo"], acoes))
        else:
            problemas += 1
            print("FALHA %2d. %s" % (numero, nivel["titulo"]))
            for i, mapa in enumerate(resultado["mapas"], start=1):
                if not mapa["sucesso"]:
                    print("        mapa %d: %s %s" % (i, mapa["erro"], mapa["motivo"]))
            for requisito in resultado["requisitos"]:
                if not requisito["ok"]:
                    print("        requisito: %s" % requisito["texto"])

        inicial = json.loads(motor.rodar(nivel["inicial"], nivel_json))
        if inicial["resolvido"]:
            problemas += 1
            print("        o código inicial já resolve a fase!")

    print()
    print("%d fases, %d problema(s)" % (len(niveis), problemas))
    sys.exit(1 if problemas else 0)


if __name__ == "__main__":
    main()
