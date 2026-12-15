#!/usr/bin/env bash
# Roda os exemplos do material de Java.
#   ./rodar.sh Cap03Sintaxe     roda um exemplo
#   ./rodar.sh todos            roda todos, em ordem
# Precisa do Java 25 ou mais novo (veja o capítulo 2).
set -euo pipefail
cd "$(dirname "$0")"

versao=$(java -XshowSettings:properties -version 2>&1 | awk -F'= ' '/java.specification.version/ {print $2}')
if [ "${versao:-0}" -lt 25 ]; then
  echo "Este material usa Java 25, mas o 'java' atual é o $versao."
  echo "Com SDKMAN, rode na pasta orientacao-objetos:  sdk env   (ou: sdk use java 25.0.4+1.1-zulu)"
  exit 1
fi

if [ $# -eq 0 ]; then
  echo "Uso: ./rodar.sh <Exemplo> | todos"
  ls Cap*.java | sed 's/\.java$//'
  exit 1
fi

if [ "$1" = "todos" ]; then
  for arquivo in Cap*.java; do
    echo "================ ${arquivo%.java} ================"
    java "$arquivo"
    echo
  done
else
  java "${1%.java}.java"
fi
