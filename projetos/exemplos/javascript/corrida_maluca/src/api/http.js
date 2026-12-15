// Avisa ao servidor que esperamos JSON como resposta.
const CABECALHOS_JSON = { Accept: "application/json" };

/**
 * Busca uma URL e devolve o corpo já convertido de JSON para objeto.
 *
 * O parâmetro `fetchImpl` existe para os testes: por padrão usa o fetch
 * do Node, mas nos testes passamos um fetch falso e evitamos ir à internet.
 *
 * @param {string} url endereço a consultar
 * @param {{ fetchImpl?: Function }} opcoes permite trocar o fetch real
 * @returns {Promise<any>} conteúdo da resposta
 * @throws {Error} quando o servidor responde com status de erro
 */
export async function buscarJson(url, { fetchImpl = fetch } = {}) {
  const resposta = await fetchImpl(url, { headers: CABECALHOS_JSON });

  // `ok` é false para qualquer status fora da faixa 200-299 (404, 500...).
  if (!resposta.ok) {
    throw new Error(`Falha ao buscar ${url}: HTTP ${resposta.status}`);
  }

  return resposta.json();
}
