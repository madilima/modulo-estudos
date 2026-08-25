import {validaCresim} from "../services/validation/validaCresim.js";
import { consumirTempo } from './tempo.js';

// Teto da barra de higiene e custo/duração do banho.
const MAXIMO_HIGIENE = 28
const PRECO_BANHO = 10
const TEMPO_BANHO = 3000

// Tira pontos de higiene, sem deixar o valor ficar negativo.
export function descontarPontosDeHigiene(cresim, pontosADescontar){
    validaCresim(cresim)
    validarPontos(pontosADescontar)
    if( cresim.pontosDeHigiene - pontosADescontar < 0){
        cresim.pontosDeHigiene = 0
        return
    }
    cresim.pontosDeHigiene -= pontosADescontar
}
// Soma pontos de higiene, limitando ao máximo permitido.
export function adicionarPontosDeHigiene(cresim, pontosAAdicionar){
    validaCresim(cresim)
    validarPontos(pontosAAdicionar)
    if(cresim.pontosDeHigiene + pontosAAdicionar  > MAXIMO_HIGIENE){
        cresim.pontosDeHigiene = MAXIMO_HIGIENE
        return
    }
    cresim.pontosDeHigiene += pontosAAdicionar
}
// Banho: enche a higiene, cobra cresceleons e gasta tempo do dia.
export async function tomarBanho(cresim){
    validaCresim(cresim)
    if(cresim.cresceleons < PRECO_BANHO){
        throw new Error('Cresceleons insuficientes para o banho')
    }
    if(cresim.vida < TEMPO_BANHO){
        throw new Error('Tempo de vida insuficiente para um banho')
    }
    adicionarPontosDeHigiene(cresim, MAXIMO_HIGIENE)
    cresim.cresceleons -= PRECO_BANHO
    consumirTempo(cresim, TEMPO_BANHO)
}

// Garante que a quantidade de pontos informada é um número positivo.
function validarPontos(pontos){
    if(typeof pontos !== 'number' || Number.isNaN(pontos)|| pontos < 0){
        throw new Error("Os pontos devem ser um número positivo")
    }
}

export { MAXIMO_HIGIENE, PRECO_BANHO, TEMPO_BANHO }
