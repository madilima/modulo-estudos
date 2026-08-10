import { buscarJson } from "./http.js";

export const URL_PISTAS =
  "https://gustavobuttenbender.github.io/gus.github/corrida-maluca/pistas.json";

export const URL_CORREDORES =
  "https://gustavobuttenbender.github.io/gus.github/corrida-maluca/personagens.json";

export function obterPistas(opcoes) {
  return buscarJson(URL_PISTAS, opcoes);
}

export function obterCorredores(opcoes) {
  return buscarJson(URL_CORREDORES, opcoes);
}

function encontrarPorId(itens, id, descricao) {
  const item = itens.find((candidato) => candidato.id === id);

  if (!item) {
    throw new Error(`${descricao} não encontrada(o) para o id ${id}`);
  }

  return item;
}

function encontrarPorNome(itens, nome, descricao) {
  const item = itens.find((candidato) => candidato.nome === nome);

  if (!item) {
    throw new Error(`${descricao} não encontrada(o) para o nome ${nome}`);
  }

  return item;
}

export async function obterPista(id, opcoes) {
  return encontrarPorId(await obterPistas(opcoes), id, "Pista");
}

export async function obterCorredor(id, opcoes) {
  return encontrarPorId(await obterCorredores(opcoes), id, "Corredor");
}

export async function obterPistaPorNome(nome, opcoes) {
  return encontrarPorNome(await obterPistas(opcoes), nome, "Pista");
}

export async function obterCorredorPorNome(nome, opcoes) {
  return encontrarPorNome(await obterCorredores(opcoes), nome, "Corredor");
}
