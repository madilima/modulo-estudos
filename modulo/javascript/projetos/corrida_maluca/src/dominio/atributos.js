export const ATRIBUTO_ACELERACAO = "aceleracao";
export const ATRIBUTO_DRIFT = "drift";
export const ATRIBUTO_VELOCIDADE = "velocidade";

export const RODADAS_DE_ACELERACAO = 3;
export const RODADAS_POR_CURVA = 4;
export const BONUS_VANTAGEM = 2;

export function atributoDaRodada(rodada) {
  if (rodada <= RODADAS_DE_ACELERACAO) {
    return ATRIBUTO_ACELERACAO;
  }

  if (rodada % RODADAS_POR_CURVA === 0) {
    return ATRIBUTO_DRIFT;
  }

  return ATRIBUTO_VELOCIDADE;
}

export function calcularVantagem(corredor, pista) {
  return corredor.vantagem === pista.tipo ? BONUS_VANTAGEM : 0;
}

export function calcularDebuff(pista) {
  const debuff = pista.debuff ?? 0;

  return debuff === 0 ? 0 : -Math.abs(debuff);
}
