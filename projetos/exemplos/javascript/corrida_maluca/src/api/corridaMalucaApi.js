// Camada de acesso aos dados da Corrida Maluca.
// Aqui ficam só as URLs e as buscas; as regras do jogo estão em src/dominio.
import { buscarJson } from "./http.js";

// Endereços públicos com os JSONs de pistas e personagens.
export const URL_PISTAS =
  "https://gustavobuttenbender.github.io/gus.github/corrida-maluca/pistas.json";

export const URL_CORREDORES =
  "https://gustavobuttenbender.github.io/gus.github/corrida-maluca/personagens.json";

/** Baixa a lista completa de pistas. `opcoes` repassa o fetch usado nos testes. */
export function obterPistas(opcoes) {
  return buscarJson(URL_PISTAS, opcoes);
}

/** Baixa a lista completa de personagens disponíveis para correr. */
export function obterCorredores(opcoes) {
  return buscarJson(URL_CORREDORES, opcoes);
}

/**
 * Procura um item da lista pelo id e explode com uma mensagem clara
 * quando não encontra. `descricao` é só o texto do erro ("Pista", "Corredor").
 */
function encontrarPorId(itens, id, descricao) {
  const item = itens.find((candidato) => candidato.id === id);

  if (!item) {
    throw new Error(`${descricao} não encontrada(o) para o id ${id}`);
  }

  return item;
}

/** Mesma ideia de encontrarPorId, mas comparando pelo nome. */
function encontrarPorNome(itens, nome, descricao) {
  const item = itens.find((candidato) => candidato.nome === nome);

  if (!item) {
    throw new Error(`${descricao} não encontrada(o) para o nome ${nome}`);
  }

  return item;
}

// As quatro funções abaixo seguem o mesmo roteiro: baixam a lista inteira
// (a API não tem endpoint por item) e só então filtram o que foi pedido.

/** Devolve uma pista específica pelo id. */
export async function obterPista(id, opcoes) {
  return encontrarPorId(await obterPistas(opcoes), id, "Pista");
}

/** Devolve um corredor específico pelo id. */
export async function obterCorredor(id, opcoes) {
  return encontrarPorId(await obterCorredores(opcoes), id, "Corredor");
}

/** Devolve uma pista específica pelo nome (ex.: "Himalaia"). */
export async function obterPistaPorNome(nome, opcoes) {
  return encontrarPorNome(await obterPistas(opcoes), nome, "Pista");
}

/** Devolve um corredor específico pelo nome (ex.: "Dick Vigarista"). */
export async function obterCorredorPorNome(nome, opcoes) {
  return encontrarPorNome(await obterCorredores(opcoes), nome, "Corredor");
}
