#!/bin/sh
# Compila todos os exemplos com o tsc e roda o que foi pedido.
#   ./rodar.sh ex01-tipos-basicos
#   ./rodar.sh todos
set -e
cd "$(dirname "$0")"
npx --yes -p typescript@6 tsc -p .
if [ "$1" = "todos" ]; then
  for arquivo in dist/ex*.js; do
    echo "=== $arquivo"
    node "$arquivo"
  done
else
  node "dist/$1.js"
fi
