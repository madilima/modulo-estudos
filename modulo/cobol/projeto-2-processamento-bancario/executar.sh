#!/usr/bin/env bash
# Compila e executa o PROCESSAMENTO BANCARIO com o GnuCOBOL.
# Uso: ./executar.sh
set -e
cd "$(dirname "$0")"
mkdir -p build saida

# Dois fontes no mesmo executavel: o principal (BANCO) e o subprograma
# chamado por ele (VALIDMOV). -I aponta onde estao os copybooks.
cobc -x -Wall -I copybooks -o build/banco src/BANCO.cbl src/VALIDMOV.cbl

set +e
./build/banco
rc=$?
set -e

echo
echo "RETURN-CODE: $rc   (0 = ok, 4 = houve rejeitados, 12 = erro grave)"
echo "Novo cadastro : saida/contas-atualizado.dat"
echo "Extrato       : saida/extrato.rel"
echo "Rejeitados    : saida/rejeitados.rel"
