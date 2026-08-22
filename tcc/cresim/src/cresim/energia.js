/**
 * REQUISITO 02 - ENERGIA
 *
 * Energia é o recurso gasto para trabalhar, treinar e interagir. Só é
 * recuperada dormindo, e dormir custa tempo de vida (via `consumirTempo`).
 *
 * Onde cada item do requisito está atendido:
 *
 *   32 pontos máximos, inicia com carga completa
 *     -> `energiaMaxima` aqui + `energia: 32` em cresim/criacao.js
 *
 *   4 pontos a cada 5.000ms, +2 bônus a cada 5.000ms a mais direto
 *     -> `calcularGanhoDeEnergia()`
 *
 *   não pode negativar nem passar de 32
 *     -> `limitarEnergia()` cuida do teto. No piso, quem protege são as
 *        validações de cada ação: treino, trabalho e interação recusam
 *        começar se a energia não cobrir o custo, então ela nunca chega a
 *        ser subtraída para menos de 0.
 *
 *   com 0 pontos, só pode dormir
 *     -> `precisaDormir()` em cresim/estado.js, aplicado em menu/menuCresim.js
 *
 * REGRA DO SONO POR BLOCOS
 * O sono é contado em blocos de 5.000ms. Cada bloco dá 4 pontos, e cada bloco
 * a partir do segundo dá +2 de bônus. Dormir de uma vez rende mais do que
 * várias sonecas separadas.
 *
 *   1 bloco  (5.000ms)  = 4                 pontos
 *   2 blocos (10.000ms) = 8  + 2 de bônus   = 10 pontos
 *   3 blocos (15.000ms) = 12 + 4 de bônus   = 16 pontos
 *   4 blocos (20.000ms) = 16 + 6 de bônus   = 22 pontos
 *
 * O requisito deixa livre como o jogador dorme. Foram implementadas as três
 * opções sugeridas: soneca fixa, dormir até encher e tempo escolhido à mão
 * (ver menu/menuDormir.js).
 */
import { consumirTempo } from './tempo.js';

const energiaMaxima = 32;
const energiaMinima = 0;

const tempoBloco = 5000;     // duração de 1 bloco de sono, em ms
const ganhoPorBloco = 4;     // pontos base por bloco
const bonusBloco = 2;        // bônus por bloco extra (a partir do 2º)

// Uma soneca é exatamente 1 bloco.
const tempoSoneca = tempoBloco;

function validaAtributos(cresim, tempo) {
  if (typeof cresim !== 'object' || cresim === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  }

  if (typeof tempo !== 'number' || tempo <= 0) {
    throw new Error('Tempo inválido, adicione um número maior que 0');
  }

  // Não existe meio bloco de sono: o tempo tem que fechar em múltiplos de 5s.
  if (tempo % tempoBloco !== 0) {
    throw new Error(`Tempo inválido, o tempo de sono deve ser múltiplo de ${tempoBloco}ms`);
  }

  // Dormir com a energia cheia só desperdiçaria tempo de vida.
  if (cresim.energia >= energiaMaxima) {
    throw new Error('O Cresim já está com a energia no máximo');
  }
}

/**
 * Aplica a fórmula dos blocos: ganho base + bônus dos blocos extras.
 * @param {number} tempo - em ms, múltiplo de 5.000.
 */
function calcularGanhoDeEnergia(tempo) {
  const blocos = tempo / tempoBloco;
  const ganhoBase = ganhoPorBloco * blocos;
  // O bônus vale para todo bloco depois do primeiro, por isso `blocos - 1`.
  const ganhoBonus = blocos > 1 ? bonusBloco * (blocos - 1) : 0;
  return ganhoBase + ganhoBonus;
}

/**
 * Descobre o menor tempo de sono que enche a energia.
 *
 * O bônus torna a fórmula não-linear, então é mais simples testar bloco a
 * bloco até o ganho cobrir o que falta do que inverter a conta.
 */
function calcularTempoParaDormirCompleto(cresim) {
  const energiaFaltante = energiaMaxima - cresim.energia;
  if (energiaFaltante <= 0) return 0;

  let blocos = 1;
  while (calcularGanhoDeEnergia(blocos * tempoBloco) < energiaFaltante) {
    blocos++;
  }

  return blocos * tempoBloco;
}

/** Garante que a energia nunca passe de 32 nem fique negativa. */
function limitarEnergia(valor) {
  return Math.min(energiaMaxima, Math.max(energiaMinima, valor));
}

/**
 * Dorme por um tempo: gasta vida e recupera energia.
 *
 * A ordem importa. Se não houver vida suficiente, `consumirTempo` lança o erro
 * antes de a energia ser creditada.
 */
export function dormir(cresim, tempo) {
  validaAtributos(cresim, tempo);

  consumirTempo(cresim, tempo);

  const ganho = calcularGanhoDeEnergia(tempo);
  cresim.energia = limitarEnergia(cresim.energia + ganho);

  return cresim;
}

/** Dorme 1 bloco: 5.000ms, 4 pontos. */
export function tirarSoneca(cresim) {
  return dormir(cresim, tempoSoneca);
}

/** Dorme o necessário para chegar aos 32 pontos. */
export function dormirCompletamente(cresim) {
  const tempoNecessario = calcularTempoParaDormirCompleto(cresim);
  // Já está cheio: não gasta vida à toa.
  if (tempoNecessario === 0) return cresim;
  return dormir(cresim, tempoNecessario);
}

export { energiaMaxima, energiaMinima, calcularGanhoDeEnergia, calcularTempoParaDormirCompleto };
