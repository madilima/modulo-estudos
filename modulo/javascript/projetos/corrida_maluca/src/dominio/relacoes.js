export const DISTANCIA_DE_INFLUENCIA = 2;

export const BONUS_ALIADO = 1;
export const PENALIDADE_INIMIGO = -1;

function estaSobInfluencia(posicaoCorredor, posicaoAlvo) {
  return Math.abs(posicaoCorredor - posicaoAlvo) <= DISTANCIA_DE_INFLUENCIA;
}

function calcularModificador(nomeDoAlvo, corredor, posicoes, modificador) {
  if (!nomeDoAlvo) {
    return 0;
  }

  const posicaoDoAlvo = posicoes[nomeDoAlvo];

  if (posicaoDoAlvo === undefined) {
    return 0;
  }

  const posicaoDoCorredor = posicoes[corredor.nome] ?? 0;

  return estaSobInfluencia(posicaoDoCorredor, posicaoDoAlvo) ? modificador : 0;
}

export function calcularBuffDeAliado(corredor, posicoes = {}) {
  return calcularModificador(corredor.aliado, corredor, posicoes, BONUS_ALIADO);
}

export function calcularDebuffDeInimigo(corredor, posicoes = {}) {
  return calcularModificador(
    corredor.inimigo,
    corredor,
    posicoes,
    PENALIDADE_INIMIGO,
  );
}
