// "Banco de dados" da API: um arquivo JSON lido na inicialização e regravado a cada alteração.
// Se server/db.json não existir, ele é criado a partir de server/db.seed.json (dados de exemplo).
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'

const ARQUIVO_BANCO = new URL('./db.json', import.meta.url)
const ARQUIVO_EXEMPLO = new URL('./db.seed.json', import.meta.url)

let dados = carregar()

function carregar() {
  if (!existsSync(ARQUIVO_BANCO)) copyFileSync(ARQUIVO_EXEMPLO, ARQUIVO_BANCO)
  return JSON.parse(readFileSync(ARQUIVO_BANCO, 'utf-8'))
}

export function obterDados() {
  return dados
}

export function salvar() {
  writeFileSync(ARQUIVO_BANCO, JSON.stringify(dados, null, 2))
}

export function restaurarExemplo() {
  copyFileSync(ARQUIVO_EXEMPLO, ARQUIVO_BANCO)
  dados = carregar()
}

export function proximoId(colecao) {
  return Math.max(0, ...dados[colecao].map((registro) => registro.id)) + 1
}
