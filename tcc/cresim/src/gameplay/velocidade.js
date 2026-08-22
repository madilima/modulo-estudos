/**
 * REQUISITO - VELOCIDADE DO JOGO
 *
 * Como as ações travam o terminal em tempo real (uma jornada de trabalho são
 * 20 segundos de espera de verdade), o jogador pode acelerar em 2x ou 4x.
 *
 * ATENÇÃO na apresentação: a velocidade encurta apenas a ESPERA DO JOGADOR.
 * O tempo descontado da vida do Cresim continua sendo o cheio — quem joga em
 * 4x não ganha mais dias de vida, só espera menos. Quem aplica essa divisão é
 * o `gameplay/executarAcao.js`.
 *
 * O valor fica em uma variável de módulo (só existe uma no processo inteiro),
 * então é uma configuração global da partida.
 */

// Velocidade alterada para o jogador

const VELOCIDADES = [1, 2, 4];

let velocidade = 1;

export function obterVelocidade(){
    return velocidade;
}

/** Troca a velocidade, recusando qualquer valor fora da lista permitida. */
export function definirVelocidade(nova){

    if (!VELOCIDADES.includes(nova)){
        throw new Error(`Velocidade inválida. Escolha entre: ${VELOCIDADES.join(', ')}.`);
    }

    velocidade = nova;
}

export { VELOCIDADES };
