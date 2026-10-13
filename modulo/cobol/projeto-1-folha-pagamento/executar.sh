#!/usr/bin/env bash
# Compila e executa a FOLHA DE PAGAMENTO com o GnuCOBOL.
# Uso: ./executar.sh
set -e
cd "$(dirname "$0")"
mkdir -p build saida

cobc -x -Wall -o build/folha src/FOLHA.cbl

# "set +e" para conseguir mostrar o RETURN-CODE mesmo quando ele e 4
set +e
./build/folha
rc=$?
set -e

echo
echo "RETURN-CODE: $rc   (0 = ok, 4 = houve rejeitados, 12 = erro de arquivo)"
echo "Relatorio : saida/folha.rel"
echo "Remessa   : saida/remessa-banco.dat"
