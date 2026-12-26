import { readFile } from "node:fs/promises";

// Avisa ao servidor que esperamos JSON como resposta.
const CABECALHOS_JSON = { Accept: "application/json" };

/** O fetch do Node não abre file://, então arquivos locais são lidos do disco. */
async function buscar(url, opcoes) {
  if (new URL(url).protocol !== "file:") return fetch(url, opcoes);

  return new Response(await readFile(new URL(url), "utf8"));
}

/**
 * Busca uma URL e devolve o corpo já convertido de JSON para objeto.
 *
 * O parâmetro `fetchImpl` existe para os testes: por padrão lê o
 * arquivo local (ou usa o fetch do Node, se for um endereço http), mas nos
 * testes passamos um fetch falso.
 *
 * @param {string | URL} url endereço a consultar
 * @param {{ fetchImpl?: Function }} opcoes permite trocar o fetch real
 * @returns {Promise<any>} conteúdo da resposta
 * @throws {Error} quando o servidor responde com status de erro
 */
export async function buscarJson(url, { fetchImpl = buscar } = {}) {
  const resposta = await fetchImpl(url, { headers: CABECALHOS_JSON });

  // `ok` é false para qualquer status fora da faixa 200-299 (404, 500...).
  if (!resposta.ok) {
    throw new Error(`Falha ao buscar ${url}: HTTP ${resposta.status}`);
  }

  return resposta.json();
}
