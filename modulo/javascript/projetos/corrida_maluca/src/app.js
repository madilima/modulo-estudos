import { obterCorredores, obterPista } from "./api/corridaMalucaApi.js";
import { criarCorredor } from "./dominio/corredor.js";
import { realizarCorrida } from "./dominio/corrida.js";

export const ID_DA_PISTA_PADRAO = 1;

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

export function montarCorredores(personagens, inscricoes = INSCRICOES_PADRAO) {
  return inscricoes.map(({ nome, aliado, inimigo }) => {
    const personagem = personagens.find((candidato) => candidato.nome === nome);

    if (!personagem) {
      throw new Error(`Personagem não encontrado: ${nome}`);
    }

    return criarCorredor(personagem, { aliado, inimigo });
  });
}

export function descreverRodada({ rodada, movimentos }, pista) {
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

export function descreverCorrida({ pista, vencedor, rodadas, classificacao }) {
  const abertura = [
    `Pista: ${pista.nome} (${pista.tipo}) — ${pista.tamanho} casas`,
    pista.descricao,
  ];

  const narracao = rodadas.flatMap((rodada) => descreverRodada(rodada, pista));

  const posicoesFinais = classificacao.map(
    ({ corredor, posicao }, indice) =>
      `  ${indice + 1}º ${corredor} — ${posicao}/${pista.tamanho}`,
  );

  return [
    ...abertura,
    ...narracao,
    "\nClassificação final:",
    ...posicoesFinais,
    `\nVencedor: ${vencedor ?? "ninguém completou a corrida"}`,
  ];
}

export async function executarAplicacao({
  idDaPista = ID_DA_PISTA_PADRAO,
  inscricoes = INSCRICOES_PADRAO,
  buscarPista = obterPista,
  buscarCorredores = obterCorredores,
  imprimir = console.log,
} = {}) {
  const [pista, personagens] = await Promise.all([
    buscarPista(idDaPista),
    buscarCorredores(),
  ]);

  const corredores = montarCorredores(personagens, inscricoes);
  const resultado = realizarCorrida({ pista, corredores });

  descreverCorrida({ pista, ...resultado }).forEach((linha) => imprimir(linha));

  return resultado;
}
