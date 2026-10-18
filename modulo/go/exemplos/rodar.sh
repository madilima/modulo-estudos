#!/usr/bin/env bash
# Executa os exemplos com o Go.
#
# Uso:   ./rodar.sh ex01-ola
#        ./rodar.sh todos        (roda todos os exemplos em sequência)
#        ./rodar.sh testes       (roda os testes do ex08 com cobertura)
#
# Os arquivos gerados pelos programas vão para saida/ (criada automaticamente).
set -e
cd "$(dirname "$0")"

rodar() {
  local nome="${1%/}"
  if [ ! -d "$nome" ]; then
    echo "Exemplo não encontrado: $nome"
    exit 1
  fi
  echo "================ $nome ================"
  go run "./$nome"
}

if [ -z "$1" ]; then
  echo "Uso: ./rodar.sh <exemplo>   ex.: ./rodar.sh ex01-ola"
  echo "     ./rodar.sh todos"
  echo "     ./rodar.sh testes"
  echo
  ls -d ex*/ | sed 's#/$##'
  exit 1
elif [ "$1" = "todos" ]; then
  for d in ex*/; do
    rodar "$d"
    echo
  done
elif [ "$1" = "testes" ]; then
  go vet ./...
  go test -cover ./ex08-pacotes-testes/...
else
  rodar "$1"
fi
