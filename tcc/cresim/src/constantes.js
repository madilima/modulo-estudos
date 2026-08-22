/**
 * Constantes gerais do jogo (REQUISITO 01 - REGRAS GERAIS).
 *
 * ⚠️ Faz parte da VERSÃO ALTERNATIVA em classe (ver `src/cresim.js`).
 * O jogo que roda de fato repete esses números dentro de `src/cresim/*` e
 * `src/gameplay/*`; nada em `src/menu/` importa este arquivo.
 */

/** O Cresim tem 60 "dias" de vida. */
export const TOTAL_DE_DIAS = 60;

/** Um dia de um Cresim dura 60.000ms (1 minuto). */
export const DIA_EM_MS = 60_000;

/** 60 dias * 60.000ms = 3.600.000ms (1 hora). */
export const VIDA_MAXIMA_EM_MS = TOTAL_DE_DIAS * DIA_EM_MS;

/** Todo Cresim comeca com 1.500 Cresceleons. */
export const CRESCELEONS_INICIAIS = 1_500;

/** Pontos maximos (e iniciais) de energia. */
export const ENERGIA_MAXIMA = 32;

/** Pontos maximos (e iniciais) de higiene. */
export const HIGIENE_MAXIMA = 28;

/**
 * Aspiracoes disponiveis na criacao do personagem.
 * Sao as mesmas 5 habilidades usadas no REQUISITO 03.
 */
export const ASPIRACOES = Object.freeze({
  GASTRONOMIA: "GASTRONOMIA",
  PINTURA: "PINTURA",
  JOGOS: "JOGOS",
  JARDINAGEM: "JARDINAGEM",
  MUSICA: "MUSICA",
});

export const LISTA_DE_ASPIRACOES = Object.freeze(Object.values(ASPIRACOES));

/**
 * Multiplicador de velocidade do jogo.
 * O tempo real de espera do JOGADOR e dividido por esse valor, mas o tempo
 * descontado da vida do Cresim continua sendo o tempo cheio da acao.
 * Ex.: com velocidade 4, uma acao de 8.000ms trava o terminal por 2.000ms,
 * porem ainda desconta 8.000ms da vida do Cresim.
 */
export const VELOCIDADE_DO_JOGO = 1;
