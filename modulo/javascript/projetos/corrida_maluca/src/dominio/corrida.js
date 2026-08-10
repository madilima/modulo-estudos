import { calcularProximaPosicao } from "./movimento.js";

export const LIMITE_DE_RODADAS_PADRAO = 500;

export function criarEstadoInicial(corredores) {
  return {
    rodada: 0,
    posicoes: Object.fromEntries(corredores.map(({ nome }) => [nome, 0])),
    passagens: {},
    movimentos: [],
  };
}

export function executarRodada({ pista, corredores, estado }) {
  const rodada = estado.rodada + 1;
  const posicoesIniciais = estado.posicoes;

  const resultado = corredores.reduce(
    (acumulado, corredor) => {
      const { passagens, ...movimento } = calcularProximaPosicao({
        corredor,
        pista,
        rodada,
        posicoes: posicoesIniciais,
        passagens: acumulado.passagens,
      });

      return {
        posicoes: { ...acumulado.posicoes, [corredor.nome]: movimento.posicao },
        passagens,
        movimentos: [...acumulado.movimentos, movimento],
      };
    },
    {
      posicoes: posicoesIniciais,
      passagens: estado.passagens,
      movimentos: [],
    },
  );

  return { rodada, ...resultado };
}

export function encontrarVencedor({ pista, posicoes }) {
  const queChegaram = Object.entries(posicoes).filter(
    ([, posicao]) => posicao >= pista.tamanho,
  );

  if (queChegaram.length === 0) {
    return null;
  }

  const [nome] = queChegaram.reduce(
    (lider, atual) => (atual[1] > lider[1] ? atual : lider),
    queChegaram[0],
  );

  return nome;
}

export function classificacao(posicoes) {
  return Object.entries(posicoes)
    .map(([corredor, posicao]) => ({ corredor, posicao }))
    .sort((a, b) => b.posicao - a.posicao);
}

export function realizarCorrida({
  pista,
  corredores,
  limiteDeRodadas = LIMITE_DE_RODADAS_PADRAO,
}) {
  if (!pista?.tamanho) {
    throw new Error("É necessário informar uma pista com tamanho");
  }

  if (!Array.isArray(corredores) || corredores.length === 0) {
    throw new Error("É necessário informar ao menos um corredor");
  }

  let estado = criarEstadoInicial(corredores);
  let vencedor = null;
  const rodadas = [];

  while (vencedor === null && estado.rodada < limiteDeRodadas) {
    estado = executarRodada({ pista, corredores, estado });

    rodadas.push({
      rodada: estado.rodada,
      movimentos: estado.movimentos,
      posicoes: estado.posicoes,
    });

    vencedor = encontrarVencedor({ pista, posicoes: estado.posicoes });
  }

  return {
    vencedor,
    rodadas,
    posicoes: estado.posicoes,
    classificacao: classificacao(estado.posicoes),
  };
}
