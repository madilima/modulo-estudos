const CABECALHOS_JSON = { Accept: "application/json" };

export async function buscarJson(url, { fetchImpl = fetch } = {}) {
  const resposta = await fetchImpl(url, { headers: CABECALHOS_JSON });

  if (!resposta.ok) {
    throw new Error(`Falha ao buscar ${url}: HTTP ${resposta.status}`);
  }

  return resposta.json();
}
