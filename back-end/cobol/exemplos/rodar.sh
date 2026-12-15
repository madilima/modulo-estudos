#!/usr/bin/env bash
# Compila e executa um exemplo com o GnuCOBOL.
#
# Uso:   ./rodar.sh ex01-hello
#        ./rodar.sh todos        (roda todos os exemplos em sequência)
#
# O executável vai para build/ e os arquivos gerados pelos programas
# vão para saida/ (as duas pastas são criadas automaticamente).
set -e
cd "$(dirname "$0")"
mkdir -p build saida

rodar() {
  local nome="${1%.cbl}"
  local fontes="$nome.cbl"
  # O ex10 tem dois fontes: o principal e o subprograma que ele chama.
  if [ "$nome" = "ex10-principal" ] || [ "$nome" = "ex10" ]; then
    nome="ex10-principal"
    fontes="ex10-principal.cbl ex10-calcjuro.cbl"
  fi
  echo "================ $nome ================"
  cobc -x -I copybooks -o "build/$nome" $fontes
  "./build/$nome"
}

if [ -z "$1" ]; then
  echo "Uso: ./rodar.sh <exemplo>   ex.: ./rodar.sh ex01-hello"
  echo "     ./rodar.sh todos"
  ls ex*.cbl | grep -v calcjuro | sed 's/\.cbl$//'
  exit 1
elif [ "$1" = "todos" ]; then
  for f in ex*.cbl; do
    [ "$f" = "ex10-calcjuro.cbl" ] && continue
    rodar "$f"
    echo
  done
else
  rodar "$1"
fi
