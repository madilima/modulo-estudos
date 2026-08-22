/**
 * REQUISITO - HIGIENE E BANHO
 *
 * A higiene cai quando o Cresim treina e trabalha. Se ficar baixa demais
 * (abaixo de 4), ele leva 10% de desconto no salário — ver `gameplay/trabalho.js`.
 *
 * O banho é a única forma de recuperar: enche a higiene de uma vez, mas custa
 * 10 Cresceleons e 3.000ms de vida.
 */
import {validaCresim} from "../services/validation/validaCresim.js";
import { consumirTempo } from './tempo.js';

const MAXIMO_HIGIENE = 28
const PRECO_BANHO = 10
const TEMPO_BANHO = 3000

/**
 * Tira pontos de higiene (usado por treino e trabalho).
 * Nunca deixa negativar: o piso é 0.
 */
export function descontarPontosDeHigiene(cresim, pontosADescontar){
    validaCresim(cresim)
    validarPontos(pontosADescontar)
    if( cresim.pontosDeHigiene - pontosADescontar < 0){
        cresim.pontosDeHigiene = 0
        return
    }
    cresim.pontosDeHigiene -= pontosADescontar
}

/**
 * Devolve pontos de higiene, com teto em 28.
 */
export function adicionarPontosDeHigiene(cresim, pontosAAdicionar){
    validaCresim(cresim)
    validarPontos(pontosAAdicionar)
    if(cresim.pontosDeHigiene + pontosAAdicionar  > MAXIMO_HIGIENE){
        cresim.pontosDeHigiene = MAXIMO_HIGIENE
        return
    }
    cresim.pontosDeHigiene += pontosAAdicionar
}

/**
 * Ação de banho: valida se dá para pagar (moeda e vida), enche a higiene,
 * cobra os Cresceleons e desconta o tempo.
 */
export async function tomarBanho(cresim){
    validaCresim(cresim)
    if(cresim.cresceleons < PRECO_BANHO){
        throw new Error('Cresceleons insuficientes para o banho')
    }
    if(cresim.vida < TEMPO_BANHO){
        throw new Error('Tempo de vida insuficiente para um banho')
    }
    // Soma o máximo: `adicionarPontosDeHigiene` corta no teto, então isso
    // sempre resulta em higiene cheia, independente de quanto ele tinha.
    adicionarPontosDeHigiene(cresim, MAXIMO_HIGIENE)
    cresim.cresceleons -= PRECO_BANHO
    consumirTempo(cresim, TEMPO_BANHO)
}

/** Impede passar string, NaN ou número negativo para as funções acima. */
function validarPontos(pontos){
    if(typeof pontos !== 'number' || Number.isNaN(pontos)|| pontos < 0){
        throw new Error("Os pontos devem ser um número positivo")
    }
}

export { MAXIMO_HIGIENE, PRECO_BANHO, TEMPO_BANHO }
