import { obterCorredores, obterPista } from "./api/corridaMalucaApi.js";
import { criarCorredor } from "./dominio/corredor.js";
import { realizarCorrida } from "./dominio/corrida.js";

export const ID_DA_PISTA_PADRAO = 1; // pista Himalaia

// Quem corre e quais são as alianças e rivalidades da largada.
// É só a "ficha de inscrição": os atributos vêm da API pelo nome.
export const INSCRICOES_PADRAO = [
  {
    nome: "Dick Vigarista",
    aliado: "Penélope Charmosa",
    inimigo: "Peter Perfeito",
  },
  {
    nome: "Penélope Charmosa",
    aliado: "Irmãos Rocha",
    inimigo: "Professor Aéreo",
  },
  {
    nome: "Peter Perfeito",
    aliado: "Barão Vermelho",
    inimigo: "Sargento Bombarda",
  },
];

/**
 * Cruza a ficha de inscrição com os personagens vindos da API e devolve
 * os corredores prontos (atributos + aliado + inimigo).
 *
 * @throws {Error} quando um nome inscrito não existe na lista da API
 */
export function montarCorredores(personagens, inscricoes = INSCRICOES_PADRAO) {
  return inscricoes.map(({ nome, aliado, inimigo }) => {
    const personagem = personagens.find((candidato) => candidato.nome === nome);

    if (!personagem) {
      throw new Error(`Personagem não encontrado: ${nome}`);
    }

    return criarCorredor(personagem, { aliado, inimigo });
  });
}

/**
 * Transforma uma rodada em linhas de texto para o console.
 * Ex.: "  Dick Vigarista: 6/30 (+3)"
 *
 * @returns {string[]} cabeçalho da rodada seguido de uma linha por corredor
 */
export function descreverRodada({ rodada, movimentos }, pista) {
  // Todos os movimentos da rodada usam o mesmo atributo, então o primeiro basta.
  const cabecalho = `\nRodada ${rodada} (${movimentos[0].atributo}):`;

  const linhas = movimentos.map((movimento) => {
    const trapaca = movimento.trapaceou ? " — parou para trapacear!" : "";

    return (
      `  ${movimento.corredor}: ${movimento.posicao}/${pista.tamanho}` +
      ` (+${movimento.avanco})${trapaca}`
    );
  });

  return [cabecalho, ...linhas];
}

/**
 * Monta a narração completa: apresentação da pista, rodada a rodada,
 * classificação final e o vencedor.
 *
 * @returns {string[]} todas as linhas a serem impressas, na ordem
 */
export function descreverCorrida({ pista, vencedor, rodadas, classificacao }) {
  const abertura = [
    `Pista: ${pista.nome} (${pista.tipo}) — ${pista.tamanho} casas`,
    pista.descricao,
  ];

  // flatMap porque cada rodada gera VÁRIAS linhas: assim tudo vira uma
  // lista única, em vez de uma lista de listas.
  const narracao = rodadas.flatMap((rodada) => descreverRodada(rodada, pista));

  // O índice do array (0, 1, 2...) vira a colocação exibida (1º, 2º, 3º).
  const posicoesFinais = classificacao.map(
    ({ corredor, posicao }, indice) =>
      `  ${indice + 1}º ${corredor} — ${posicao}/${pista.tamanho}`,
  );

  return [
    ...abertura,
    ...narracao,
    "\nClassificação final:",
    ...posicoesFinais,
    // `??` cobre o caso de a corrida acabar pelo limite de rodadas.
    `\nVencedor: ${vencedor ?? "ninguém completou a corrida"}`,
  ];
}

/**
 * Junta tudo: busca os dados, monta os corredores, roda a corrida e imprime.
 *
 * Todos os parâmetros têm valor padrão e podem ser trocados — é isso que
 * permite aos testes rodar a aplicação inteira sem internet e sem poluir o
 * console (passando `buscarPista`, `buscarCorredores` e `imprimir` falsos).
 *
 * @returns {Promise<Object>} o resultado da corrida
 */
export async function executarAplicacao({
  idDaPista = ID_DA_PISTA_PADRAO,
  inscricoes = INSCRICOES_PADRAO,
  buscarPista = obterPista,
  buscarCorredores = obterCorredores,
  imprimir = console.log,
} = {}) {
  // Promise.all dispara as duas buscas ao mesmo tempo: uma não depende
  // da outra, então esperar as duas juntas é mais rápido.
  const [pista, personagens] = await Promise.all([
    buscarPista(idDaPista),
    buscarCorredores(),
  ]);

  const corredores = montarCorredores(personagens, inscricoes);
  const resultado = realizarCorrida({ pista, corredores });

  // A corrida já aconteceu; aqui só transformamos o resultado em texto.
  descreverCorrida({ pista, ...resultado }).forEach((linha) => imprimir(linha));

  return resultado;
}
