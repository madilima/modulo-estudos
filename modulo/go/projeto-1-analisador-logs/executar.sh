#!/usr/bin/env bash
# Roda o ANALISADOR DE LOGS nos arquivos de exemplo (pasta dados/).
#
# Uso: ./executar.sh                    relatório em texto
#      ./executar.sh -formato json      relatório em JSON
#      ./executar.sh -top 3 -lento 500ms
#      ./executar.sh gerar              recria os logs de exemplo (sempre iguais)
#      ./executar.sh testes             roda os testes com o detector de corrida
set -e
cd "$(dirname "$0")"

if [ "$1" = "gerar" ]; then
  go run ./cmd/gerador -data 2026-10-14 -linhas 700 -semente 14 -saida dados/servidor-a/acesso-2026-10-14.log.gz
  go run ./cmd/gerador -data 2026-10-15 -linhas 700 -semente 15 -incidente 20 -saida dados/servidor-a/acesso-2026-10-15.log
  go run ./cmd/gerador -data 2026-10-14 -linhas 500 -semente 114 -saida dados/servidor-b/api-2026-10-14.jsonl
  go run ./cmd/gerador -data 2026-10-15 -linhas 500 -semente 115 -incidente 20 -saida dados/servidor-b/api-2026-10-15.jsonl
  exit 0
fi

if [ "$1" = "testes" ]; then
  go vet ./...
  go test -race -cover ./...
  exit 0
fi

# "set +e" para mostrar o código de saída mesmo quando ele não é 0
set +e
go run ./cmd/analisador "$@" dados
rc=$?
set -e
echo "código de saída: $rc   (0 = ok, 1 = arquivo com problema, 2 = uso incorreto)" >&2
