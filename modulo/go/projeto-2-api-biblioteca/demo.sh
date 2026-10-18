#!/usr/bin/env bash
# Sobe a API numa porta de teste, faz uma sequência de requisições com curl
# (os principais fluxos e erros) e desliga com SIGTERM, como o Docker faria.
set -e
cd "$(dirname "$0")"

PORTA="${PORTA:-8090}"
CHAVE="segredo-local"
BASE="http://localhost:$PORTA"
TMP="$(mktemp -d)"
PID=""
trap '[ -n "$PID" ] && kill "$PID" 2>/dev/null; rm -rf "$TMP"' EXIT

go build -o "$TMP/api" ./cmd/api
PORTA=$PORTA API_CHAVE=$CHAVE LOG_FORMATO=json "$TMP/api" > "$TMP/log.jsonl" 2>&1 &
PID=$!
for _ in $(seq 1 50); do
  curl -s "$BASE/saude" > /dev/null && break
  sleep 0.1
done

# pedir "descrição" MÉTODO caminho [corpo-json] [--sem-chave]
pedir() {
  local cabecalho="X-API-Key: $CHAVE"
  [ "${5:-}" = "--sem-chave" ] && cabecalho="X-Nada: 1"
  echo "### $1"
  echo "> $2 $3 ${4:-}"
  if [ -n "${4:-}" ]; then
    curl -s -X "$2" -H "$cabecalho" -H "Content-Type: application/json" -d "$4" -w '< %{http_code}\n\n' "$BASE$3"
  else
    curl -s -X "$2" -H "$cabecalho" -w '< %{http_code}\n\n' "$BASE$3"
  fi
}

pedir "Buscar livros do Machado" GET "/livros?q=machado"
pedir "Situação do Bruno (pegou um livro há 20 dias)" GET "/leitores/2"
pedir "Bruno tenta pegar outro livro" POST "/emprestimos" '{"livro_id": 2, "leitor_id": 2}'
pedir "Empréstimos atrasados" GET "/emprestimos?situacao=atrasado"
pedir "Bruno devolve (com multa)" POST "/emprestimos/1/devolucao"
pedir "Agora o Bruno consegue" POST "/emprestimos" '{"livro_id": 2, "leitor_id": 2}'
pedir "Carla tenta O Cortiço (o único exemplar está com a Ana)" POST "/emprestimos" '{"livro_id": 3, "leitor_id": 3}'
pedir "Ana renova Vidas Secas" POST "/emprestimos/3/renovacao"
pedir "Cadastrar livro sem a chave" POST "/livros" '{"isbn": "9788535914849"}' --sem-chave
pedir "Cadastrar livro com dados inválidos" POST "/livros" '{"isbn": "123", "titulo": "", "ano": 3000}'
pedir "Erro de digitação no JSON" POST "/leitores" '{"nome": "Davi", "emial": "davi@exemplo.com"}'
pedir "Método errado" PATCH "/livros"
pedir "ID inválido" GET "/livros/abc"

echo "### Desligando com SIGTERM (desligamento gracioso)"
kill -TERM "$PID"
wait "$PID" || true
PID=""
echo
echo "### Últimas linhas do log (JSON, uma por linha)"
tail -n 5 "$TMP/log.jsonl"
