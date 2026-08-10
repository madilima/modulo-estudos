import { before, test } from "node:test";
import assert from "node:assert/strict";

import { buscarSeries } from "../src/api.js";
import {
  agruparTitulosPorDistribuidora,
  calcularMediaDeEpisodios,
  filtrarPorAnoDeEstreia,
  possuiAtorNoElenco,
} from "../src/metodos.js";

let series;

// Uma unica requisicao ao servidor para todos os testes do arquivo.
before(async () => {
  series = await buscarSeries();
});

test("Deve filtrar as series com ano de estreia maior ou igual a 2010 e retornar uma listagem com os nomes", () => {
  const titulos = filtrarPorAnoDeEstreia(series, 2010);

  assert.deepEqual(titulos, [
    "Stranger Things",
    "Game Of Thrones",
    "The Walking Dead",
    "Band of Brothers",
    "Gus and Will The Masters of the Wizards",
    "10 Days Why",
    "Mr. Robot",
    "Narcos",
    "Westworld",
  ]);
  assert.ok(!titulos.includes("Breaking Bad"));
});

test("Deve retornar true ao procurar ator que está em elenco", () => {
  assert.equal(possuiAtorNoElenco(series, "Millie Bobby Brown"), true);
  assert.equal(possuiAtorNoElenco(series, "Bryan Cranston"), true);
});

test("Deve retornar false ao procurar ator que não participa de elenco", () => {
  assert.equal(possuiAtorNoElenco(series, "Tom Cruise"), false);
  assert.equal(possuiAtorNoElenco(series, "Fernanda Montenegro"), false);
});

test("Deve calcular corretamente a media total de episódios de todas as series", () => {
  const totalDeEpisodios = series.reduce(
    (total, serie) => total + serie.numeroEpisodios,
    0
  );

  assert.equal(calcularMediaDeEpisodios(series), 35.8);
  assert.equal(calcularMediaDeEpisodios(series), totalDeEpisodios / series.length);
});

test("Deve agrupar corretamente em um objeto os titulos das series baseado na Distribuidora", () => {
  assert.deepEqual(agruparTitulosPorDistribuidora(series), {
    Netflix: ["Stranger Things", "Narcos"],
    HBO: ["Game Of Thrones", "Band of Brothers", "Westworld"],
    AMC: ["The Walking Dead", "Breaking Bad"],
    CWI: ["Gus and Will The Masters of the Wizards"],
    JS: ["10 Days Why"],
    "USA Network": ["Mr. Robot"],
  });
});
