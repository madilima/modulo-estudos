// Efeitos que os corredores causam uns nos outros: correr perto de um aliado
// dá impulso, correr perto de um inimigo atrapalha.

export const DISTANCIA_DE_INFLUENCIA = 2; // casas de distância para o efeito valer

export const BONUS_ALIADO = 1;
export const PENALIDADE_INIMIGO = -1;

/**
 * Dois corredores se influenciam quando estão a até 2 casas um do outro.
 * Math.abs serve para não importar quem está na frente.
 */
function estaSobInfluencia(posicaoCorredor, posicaoAlvo) {
  return Math.abs(posicaoCorredor - posicaoAlvo) <= DISTANCIA_DE_INFLUENCIA;
}

/**
 * Lógica compartilhada por aliado e inimigo: só muda o valor do modificador.
 * Devolve 0 (nenhum efeito) em três situações:
 * 1. o corredor não tem aliado/inimigo definido;
 * 2. o alvo não está nesta corrida (não aparece em `posicoes`);
 * 3. o alvo está longe demais.
 */
function calcularModificador(nomeDoAlvo, corredor, posicoes, modificador) {
  if (!nomeDoAlvo) {
    return 0;
  }

  const posicaoDoAlvo = posicoes[nomeDoAlvo];

  // undefined significa que esse personagem não está correndo.
  if (posicaoDoAlvo === undefined) {
    return 0;
  }

  const posicaoDoCorredor = posicoes[corredor.nome] ?? 0;

  return estaSobInfluencia(posicaoDoCorredor, posicaoDoAlvo) ? modificador : 0;
}

/** +1 na velocidade quando o aliado está por perto. */
export function calcularBuffDeAliado(corredor, posicoes = {}) {
  return calcularModificador(corredor.aliado, corredor, posicoes, BONUS_ALIADO);
}

/** -1 na velocidade quando o inimigo está por perto. */
export function calcularDebuffDeInimigo(corredor, posicoes = {}) {
  return calcularModificador(
    corredor.inimigo,
    corredor,
    posicoes,
    PENALIDADE_INIMIGO,
  );
}
