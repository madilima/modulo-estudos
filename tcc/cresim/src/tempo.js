/**
 * ⚠️ VERSÃO ALTERNATIVA (não é a usada pelo jogo).
 *
 * Equivalente ao par `src/cresim/tempo.js` + `src/gameplay/executarAcao.js`,
 * mas escrito para a classe `Cresim` de `src/cresim.js`. Usado só pelo teste
 * `__tests__/cresim.test.js`.
 */
import { setTimeout as aguardar } from "node:timers/promises";
import { DIA_EM_MS, VELOCIDADE_DO_JOGO } from "./constantes.js";

/**
 * Espera o tempo real equivalente a uma acao do jogo, aplicando o
 * multiplicador de velocidade.
 */
export function esperar(duracaoEmMs) {
  return aguardar(duracaoEmMs / VELOCIDADE_DO_JOGO);
}

/**
 * Executa uma acao do jogo: o Cresim fica ocupado durante toda a duracao
 * (o jogador nao consegue interagir com ele) e, ao final, o tempo cheio da
 * acao e descontado da sua vida.
 *
 * E o ponto de entrada usado pelos proximos requisitos (dormir, treinar,
 * trabalhar, tomar banho, interagir...).
 */
export async function realizarTarefa(cresim, descricao, duracaoEmMs) {
  cresim.iniciarTarefa(descricao);

  try {
    await esperar(duracaoEmMs);
  } finally {
    cresim.concluirTarefa(duracaoEmMs);
  }

  return cresim;
}

/** Formata um tempo em ms como "X dia(s) e Ys" para exibicao no terminal. */
export function formatarTempoDeVida(duracaoEmMs) {
  const dias = Math.floor(duracaoEmMs / DIA_EM_MS);
  const segundos = Math.floor((duracaoEmMs % DIA_EM_MS) / 1_000);
  const ms = duracaoEmMs.toLocaleString("pt-BR");

  return `${dias} dia(s) e ${segundos}s (${ms}ms)`;
}
