import { readFile } from "node:fs/promises";

export const URL_SERIES = new URL("../dados/series.json", import.meta.url);

/**
 * Busca a listagem de series no arquivo dados/series.json.
 *
 * @returns {Promise<Array<Object>>} listagem de series
 */
export async function buscarSeries() {
  return JSON.parse(await readFile(URL_SERIES, "utf8"));
}
