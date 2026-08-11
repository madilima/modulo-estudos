// Regras de qual atributo do corredor vale em cada rodada e dos bônus/penalidades
// que a pista aplica. É o "regulamento" da corrida em um só lugar.

// Nomes dos atributos: batem com os campos que vêm do JSON dos personagens.
export const ATRIBUTO_ACELERACAO = "aceleracao";
export const ATRIBUTO_DRIFT = "drift";
export const ATRIBUTO_VELOCIDADE = "velocidade";

export const RODADAS_DE_ACELERACAO = 3; // largada: 3 primeiras rodadas
export const RODADAS_POR_CURVA = 4; // a cada 4 rodadas vem uma curva
export const BONUS_VANTAGEM = 2; // ganho de correr no terreno favorito

/**
 * Decide qual atributo do corredor será usado na rodada.
 *
 * - Rodadas 1 a 3: largada, vale a aceleração.
 * - Rodadas múltiplas de 4 (4, 8, 12...): é uma curva, vale o drift.
 * - Nas demais: reta, vale a velocidade.
 *
 * @param {number} rodada número da rodada, começando em 1
 * @returns {string} nome do atributo daquela rodada
 */
export function atributoDaRodada(rodada) {
  if (rodada <= RODADAS_DE_ACELERACAO) {
    return ATRIBUTO_ACELERACAO;
  }

  // O resto da divisão por 4 ser zero significa "rodada de curva".
  if (rodada % RODADAS_POR_CURVA === 0) {
    return ATRIBUTO_DRIFT;
  }

  return ATRIBUTO_VELOCIDADE;
}

/**
 * Bônus de +2 quando o tipo favorito do corredor é o mesmo tipo da pista
 * (ex.: Peter Perfeito tem vantagem "CIRCUITO" e corre na pista F1).
 */
export function calcularVantagem(corredor, pista) {
  return corredor.vantagem === pista.tipo ? BONUS_VANTAGEM : 0;
}

/**
 * Penalidade que a pista aplica a todos os corredores.
 * Usa Math.abs para normalizar: tanto faz o JSON trazer 2 ou -2,
 * o resultado sempre sai negativo (ou 0 quando a pista não tem debuff).
 */
export function calcularDebuff(pista) {
  const debuff = pista.debuff ?? 0;

  return debuff === 0 ? 0 : -Math.abs(debuff);
}
