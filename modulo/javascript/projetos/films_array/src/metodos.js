/**
 * Normaliza um nome para comparacao: remove espacos das pontas,
 * colapsa espacos repetidos e ignora maiusculas/minusculas.
 *
 * @param {string} nome
 * @returns {string}
 */
function normalizarNome(nome) {
  return String(nome).trim().replace(/\s+/g, " ").toLowerCase();
}

/**
 * Filtra as series com ano de estreia maior ou igual ao ano informado
 * e retorna apenas os titulos.
 *
 * @param {Array<Object>} series listagem de series
 * @param {number} ano ano minimo de estreia
 * @returns {Array<string>} titulos das series filtradas
 */
export function filtrarPorAnoDeEstreia(series, ano) {
  return series
    .filter((serie) => serie.anoEstreia >= ano)
    .map((serie) => serie.titulo);
}

/**
 * Verifica se algum ator informado participa do elenco de alguma serie.
 *
 * @param {Array<Object>} series listagem de series
 * @param {string} ator nome do ator procurado
 * @returns {boolean} true quando o ator esta em algum elenco
 */
export function possuiAtorNoElenco(series, ator) {
  const procurado = normalizarNome(ator);

  return series.some((serie) =>
    serie.elenco.some((nome) => normalizarNome(nome) === procurado)
  );
}

/**
 * Calcula a media de episodios entre todas as series.
 *
 * @param {Array<Object>} series listagem de series
 * @returns {number} media de episodios (0 quando nao ha series)
 */
export function calcularMediaDeEpisodios(series) {
  if (series.length === 0) {
    return 0;
  }

  const totalDeEpisodios = series.reduce(
    (total, serie) => total + serie.numeroEpisodios,
    0
  );

  return totalDeEpisodios / series.length;
}

/**
 * Agrupa os titulos das series por distribuidora.
 *
 * @param {Array<Object>} series listagem de series
 * @returns {Object<string, Array<string>>} titulos agrupados por distribuidora
 */
export function agruparTitulosPorDistribuidora(series) {
  return series.reduce((agrupamento, serie) => {
    const titulos = agrupamento[serie.distribuidora] ?? [];

    return {
      ...agrupamento,
      [serie.distribuidora]: [...titulos, serie.titulo],
    };
  }, {});
}
