/**
 * energiaCresim.js
 * -------------------------------------------------------------------------
 * REQUISITO 02 - ENERGIA
 *
 * Versão simples e independente: não depende de criacaoCresim.js nem de
 * tempoCresim.js. Quando vocês tiverem esses arquivos prontos, é só trocar
 * a função `descontarVida` abaixo por uma chamada ao `consumirTempo` real.
 * -------------------------------------------------------------------------
 */

// ----------------------------- Constantes ---------------------------------

const ENERGIA_MAXIMA = 32;
const ENERGIA_MINIMA = 0;

const DURACAO_BLOCO_MS = 5000; // cada bloco de sono dura 5.000ms
const GANHO_BASE_POR_BLOCO = 4; // pontos de energia por bloco
const GANHO_BONUS_POR_BLOCO_EXTRA = 2; // bônus por bloco além do primeiro

const TEMPO_SONECA_MS = DURACAO_BLOCO_MS; // soneca = 1 bloco (5.000ms)

// ------------------------------ Validação -----------------------------------

/**
 * Valida se o Cresim e o tempo informados são válidos para a ação de dormir.
 * Lança um erro (com mensagem clara) caso algo esteja errado.
 */
function validarParametrosDormir(cresim, tempo) {
  if (!cresim || typeof cresim !== 'object') {
    throw new Error('Cresim inválido.');
  }

  if (typeof cresim.energia !== 'number') {
    throw new Error('O Cresim precisa ter o campo "energia" (número).');
  }

  if (typeof cresim.vida !== 'number') {
    throw new Error('O Cresim precisa ter o campo "vida" (número, em ms).');
  }

  if (typeof tempo !== 'number' || Number.isNaN(tempo) || tempo <= 0) {
    throw new Error('O tempo de sono deve ser um número positivo, em milissegundos.');
  }

  if (tempo % DURACAO_BLOCO_MS !== 0) {
    throw new Error(`O tempo de sono deve ser múltiplo de ${DURACAO_BLOCO_MS}ms.`);
  }

  if (cresim.energia >= ENERGIA_MAXIMA) {
    throw new Error('O Cresim já está com a energia no máximo.');
  }
}

// ------------------------------- Cálculos -----------------------------------

/**
 * Calcula quantos pontos de energia um sono de `tempo` ms vai gerar.
 * Regra: +4 pontos a cada bloco de 5.000ms, +2 de bônus a cada bloco ALÉM
 * do primeiro.
 *
 * Exemplo do requisito: 10.000ms = 2 blocos -> base 8 + bônus 2 = 10 ✅
 */
function calcularGanhoDeEnergia(tempo) {
  const blocos = tempo / DURACAO_BLOCO_MS;
  const ganhoBase = GANHO_BASE_POR_BLOCO * blocos;
  const ganhoBonus = blocos > 1 ? GANHO_BONUS_POR_BLOCO_EXTRA * (blocos - 1) : 0;
  return ganhoBase + ganhoBonus;
}

/**
 * Calcula quantos ms de sono (em blocos de 5.000ms) são necessários para
 * o Cresim recuperar 100% da energia, a partir da energia atual.
 */
function calcularTempoParaDormirCompleto(cresim) {
  const energiaFaltante = ENERGIA_MAXIMA - cresim.energia;
  if (energiaFaltante <= 0) return 0;

  let blocos = 1;
  while (calcularGanhoDeEnergia(blocos * DURACAO_BLOCO_MS) < energiaFaltante) {
    blocos++;
  }

  return blocos * DURACAO_BLOCO_MS;
}

/** Garante que a energia fique sempre entre 0 e ENERGIA_MAXIMA. */
function limitarEnergia(valor) {
  return Math.min(ENERGIA_MAXIMA, Math.max(ENERGIA_MINIMA, valor));
}

// -------------------------------- Vida ---------------------------------------

/**
 * Desconta o tempo dormido da vida do Cresim.
 * (Placeholder simples — trocar pela chamada real a consumirTempo() quando
 * tempoCresim.js estiver pronto.)
 */
function descontarVida(cresim, tempo) {
  cresim.vida = Math.max(0, cresim.vida - tempo);
}

// -------------------------------- Ações ---------------------------------------

/**
 * Faz o Cresim dormir por `tempo` ms: desconta a vida gasta, soma a
 * energia ganha (sem passar do máximo) e retorna o Cresim atualizado.
 */
function dormir(cresim, tempo) {
  validarParametrosDormir(cresim, tempo);

  descontarVida(cresim, tempo);

  const ganho = calcularGanhoDeEnergia(tempo);
  cresim.energia = limitarEnergia(cresim.energia + ganho);

  return cresim;
}

/** Opção predefinida: soneca rápida (1 bloco = 5.000ms, +4 de energia). */
function tirarSoneca(cresim) {
  return dormir(cresim, TEMPO_SONECA_MS);
}

/** Opção predefinida: dormir até encher a energia por completo. */
function dormirCompletamente(cresim) {
  const tempoNecessario = calcularTempoParaDormirCompleto(cresim);
  if (tempoNecessario === 0) return cresim; // já está com energia cheia
  return dormir(cresim, tempoNecessario);
}

// ---------------------- Utilidades para outros requisitos ---------------------

/** Verifica se o Cresim está sem energia (só pode dormir nesse caso). */
function estaSemEnergia(cresim) {
  return cresim.energia <= ENERGIA_MINIMA;
}

/** Desconta pontos de energia (usado por treino, trabalho, etc). */
function descontarEnergia(cresim, pontos) {
  if (typeof pontos !== 'number' || pontos < 0) {
    throw new Error('A quantidade de energia a descontar deve ser um número positivo.');
  }
  cresim.energia = limitarEnergia(cresim.energia - pontos);
}

module.exports = {
  ENERGIA_MAXIMA,
  ENERGIA_MINIMA,
  dormir,
  tirarSoneca,
  dormirCompletamente,
  estaSemEnergia,
  descontarEnergia,
  calcularGanhoDeEnergia,
  calcularTempoParaDormirCompleto,
};