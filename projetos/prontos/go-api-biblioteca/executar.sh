#!/usr/bin/env bash
# API DA BIBLIOTECA
#
# Uso: ./executar.sh            sobe a API em http://localhost:8080 (Ctrl+C para parar)
#      ./executar.sh demo       sobe numa porta de teste, faz requisições com curl e desliga
#      ./executar.sh testes     roda os testes com o detector de corrida
#
# Variáveis de ambiente aceitas: PORTA, API_CHAVE, LOG_FORMATO (texto|json), DADOS_EXEMPLO
#   ex.: API_CHAVE=segredo LOG_FORMATO=json ./executar.sh
set -e
cd "$(dirname "$0")"

case "$1" in
  demo)
    ./demo.sh
    ;;
  testes)
    go vet ./...
    go test -race -cover ./...
    ;;
  "")
    go run ./cmd/api
    ;;
  *)
    echo "uso: ./executar.sh [demo|testes]"
    exit 2
    ;;
esac
