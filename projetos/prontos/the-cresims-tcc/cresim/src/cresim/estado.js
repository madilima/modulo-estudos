// Cresim está vivo enquanto sobrar tempo de vida.
export function estaVivo(cresim){
    return cresim.vida > 0;
}

// Precisa dormir quando a energia zera.
export function precisaDormir(cresim){
    return cresim.energia <= 0;
}

// Só pode agir se estiver vivo e não estiver no meio de outra ação.
export function podeRealizarAcao(cresim){
    return estaVivo(cresim) && !cresim.ocupado;
}

// Marca o Cresim como ocupado (trava novas ações).
export function definirCresimComoOcupado(cresim){
    cresim.ocupado = true;
}

// Libera o Cresim ao fim da ação.
export function liberarCresim(cresim){
    cresim.ocupado = false;
}
