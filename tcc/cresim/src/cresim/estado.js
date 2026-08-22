/**
 * REQUISITO 01 - ESTADO DO CRESIM (pode jogar ou não?)
 *
 * Funções curtinhas de consulta e de marcação. Elas existem para o resto do
 * jogo não precisar checar `cresim.vida > 0` espalhado em todo lugar — a regra
 * fica escrita em um único ponto e com um nome que se lê como frase.
 *
 * Duas coisas impedem o jogador de agir:
 *   1. o Cresim morreu (vida chegou a 0);
 *   2. o Cresim está OCUPADO executando uma ação (ver gameplay/executarAcao.js).
 */

/** Ainda tem tempo de vida? Quando vira false, o Cresim está morto de vez. */
export function estaVivo(cresim){
    return cresim.vida > 0;
}

/** Sem energia o Cresim só consegue dormir — o menu usa isso para bloquear o resto. */
export function precisaDormir(cresim){
    return cresim.energia <= 0;
}

/** Regra combinada: vivo E livre. É a checagem feita antes de qualquer ação. */
export function podeRealizarAcao(cresim){
    return estaVivo(cresim) && !cresim.ocupado;
}

/** Trava o Cresim no começo de uma ação. */
export function definirCresimComoOcupado(cresim){
    cresim.ocupado = true;
}

/** Destrava o Cresim quando a ação termina. */
export function liberarCresim(cresim){
    cresim.ocupado = false;
}
