import { atributoDaRodada, calcularDebuff, calcularVantagem } from "./atributos.js";
import { calcularBuffDeAliado, calcularDebuffDeInimigo } from "./relacoes.js";

export const NOME_DO_TRAPACEIRO = "Dick Vigarista";

export function calcularVelocidadeTotal({ corredor, pista, rodada, posicoes = {} }) {
  const atributo = atributoDaRodada(rodada);

  return (
    corredor[atributo] +
    calcularVantagem(corredor, pista) +
    calcularDebuff(pista) +
    calcularBuffDeAliado(corredor, posicoes) +
    calcularDebuffDeInimigo(corredor, posicoes)
  );
}

export function posicoesDeBuffPercorridas({ posicaoAtual, avanco, pista }) {
  const destino = posicaoAtual + avanco;

  return (pista.posicoesBuffs ?? []).filter(
    (posicao) => posicao >= posicaoAtual && posicao < destino,
  );
}

export function calcularBuffDePosicao({
  posicaoAtual,
  avanco,
  pista,
  passagens = {},
}) {
  return posicoesDeBuffPercorridas({ posicaoAtual, avanco, pista }).reduce(
    (acumulado, posicao) => {
      const passagensNaPosicao = acumulado.passagens[posicao] ?? 0;

      return {
        bonus: acumulado.bonus + passagensNaPosicao,
        passagens: {
          ...acumulado.passagens,
          [posicao]: passagensNaPosicao + 1,
        },
      };
    },
    { bonus: 0, passagens },
  );
}

function vaiTrapacear({ corredor, posicaoCalculada, pista }) {
  return corredor.nome === NOME_DO_TRAPACEIRO && posicaoCalculada >= pista.tamanho;
}

export function calcularProximaPosicao({
  corredor,
  pista,
  rodada,
  posicoes = {},
  passagens = {},
}) {
  const posicaoAnterior = posicoes[corredor.nome] ?? 0;
  const velocidadeTotal = calcularVelocidadeTotal({
    corredor,
    pista,
    rodada,
    posicoes,
  });

  const avancoBase = Math.max(velocidadeTotal, 0);

  const buff = calcularBuffDePosicao({
    posicaoAtual: posicaoAnterior,
    avanco: avancoBase,
    pista,
    passagens,
  });

  const avanco = avancoBase + buff.bonus;
  const posicaoCalculada = posicaoAnterior + avanco;

  if (vaiTrapacear({ corredor, posicaoCalculada, pista })) {
    return {
      corredor: corredor.nome,
      rodada,
      atributo: atributoDaRodada(rodada),
      velocidadeTotal,
      buffDePosicao: 0,
      avanco: 0,
      posicaoAnterior,
      posicao: posicaoAnterior,
      trapaceou: true,
      passagens,
    };
  }

  return {
    corredor: corredor.nome,
    rodada,
    atributo: atributoDaRodada(rodada),
    velocidadeTotal,
    buffDePosicao: buff.bonus,
    avanco,
    posicaoAnterior,
    posicao: posicaoCalculada,
    trapaceou: false,
    passagens: buff.passagens,
  };
}
