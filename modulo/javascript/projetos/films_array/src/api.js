export const URL_SERIES =
  "https://gustavobuttenbender.github.io/film-array/data/films.json";

/**
 * Busca a listagem de series no servidor externo.
 * Os dados nao sao salvos localmente: cada chamada consulta o endpoint.
 *
 * @returns {Promise<Array<Object>>} listagem de series
 */
export async function buscarSeries() {
  const resposta = await fetch(URL_SERIES);

  if (!resposta.ok) {
    throw new Error(
      `Falha ao buscar as series: ${resposta.status} ${resposta.statusText}`
    );
  }

  return resposta.json();
}
