import { atributoDaRodada, calcularDebuff, calcularVantagem } from "./atributos.js";
import { calcularBuffDeAliado, calcularDebuffDeInimigo } from "./relacoes.js";

// Regra clássica do desenho: o Dick Vigarista sempre para para trapacear
// quando está prestes a vencer, e por isso nunca ganha a corrida.
export const NOME_DO_TRAPACEIRO = "Dick Vigarista";

/**
 * Soma tudo o que influencia a velocidade do corredor naquela rodada:
 * atributo da rodada + vantagem de terreno + debuff da pista
 * + ajuda do aliado + atrapalho do inimigo.
 *
 * O resultado pode ser negativo — quem trata isso é calcularProximaPosicao.
 *
 * @returns {number} velocidade final da rodada
 */
export function calcularVelocidadeTotal({ corredor, pista, rodada, posicoes = {} }) {
  const atributo = atributoDaRodada(rodada);

  // corredor[atributo] lê dinamicamente aceleracao, drift ou velocidade.
  return (
    corredor[atributo] +
    calcularVantagem(corredor, pista) +
    calcularDebuff(pista) +
    calcularBuffDeAliado(corredor, posicoes) +
    calcularDebuffDeInimigo(corredor, posicoes)
  );
}

/**
 * Lista as casas de bônus da pista que o corredor atravessa nesta jogada.
 *
 * O intervalo é fechado na saída e aberto na chegada (>= atual e < destino):
 * o bônus conta se ele passou POR CIMA da casa, mas não se parou exatamente nela.
 */
export function posicoesDeBuffPercorridas({ posicaoAtual, avanco, pista }) {
  const destino = posicaoAtual + avanco;

  // `?? []` cobre pistas que não declaram posicoesBuffs.
  return (pista.posicoesBuffs ?? []).filter(
    (posicao) => posicao >= posicaoAtual && posicao < destino,
  );
}

/**
 * Calcula o bônus ganho ao passar pelas casas especiais da pista.
 *
 * O bônus não é fixo: vale quantas vezes aquela casa já foi usada antes.
 * Ou seja, o primeiro a passar ganha 0, o segundo ganha 1, o terceiro 2...
 * Por isso precisamos carregar `passagens` (o contador por casa) de uma
 * jogada para a outra.
 *
 * @returns {{bonus: number, passagens: Object}} bônus desta jogada e o contador atualizado
 */
export function calcularBuffDePosicao({
  posicaoAtual,
  avanco,
  pista,
  passagens = {},
}) {
  // reduce percorre as casas de bônus somando o bônus e atualizando o contador.
  return posicoesDeBuffPercorridas({ posicaoAtual, avanco, pista }).reduce(
    (acumulado, posicao) => {
      const passagensNaPosicao = acumulado.passagens[posicao] ?? 0;

      return {
        // Ganha o número de passagens anteriores...
        bonus: acumulado.bonus + passagensNaPosicao,
        // ...e registra a própria passagem para quem vier depois.
        passagens: {
          ...acumulado.passagens,
          [posicao]: passagensNaPosicao + 1,
        },
      };
    },
    { bonus: 0, passagens }, // valor inicial do acumulador
  );
}

/**
 * O Dick Vigarista trapaceia justamente quando a jogada o levaria à vitória
 * (posição calculada alcança o fim da pista).
 */
function vaiTrapacear({ corredor, posicaoCalculada, pista }) {
  return corredor.nome === NOME_DO_TRAPACEIRO && posicaoCalculada >= pista.tamanho;
}

/**
 * Calcula a jogada completa de um corredor em uma rodada.
 *
 * Passo a passo: velocidade total -> avanço nunca negativo -> bônus das casas
 * especiais -> nova posição -> checagem da trapaça.
 *
 * Não altera nada: devolve um objeto descrevendo o movimento, incluindo o
 * contador de `passagens` atualizado para a próxima jogada.
 */
export function calcularProximaPosicao({
  corredor,
  pista,
  rodada,
  posicoes = {},
  passagens = {},
}) {
  // Quem ainda não apareceu na corrida começa da largada (casa 0).
  const posicaoAnterior = posicoes[corredor.nome] ?? 0;
  const velocidadeTotal = calcularVelocidadeTotal({
    corredor,
    pista,
    rodada,
    posicoes,
  });

  // Velocidade negativa não faz o corredor voltar: no pior caso ele fica parado.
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
    // Trapaceou: perde a jogada inteira e continua onde estava. Também
    // devolvemos as `passagens` originais, pois ele não passou por casa nenhuma.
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

  // Jogada normal: anda o quanto calculou e repassa o contador atualizado.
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
