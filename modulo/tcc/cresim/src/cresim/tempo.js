// Gasta tempo do Cresim: reduz a vida, avança o relógio do dia e vira o dia se preciso.
export function consumirTempo(crescim, tempo){

    validaAtributos(crescim, tempo);

    crescim.vida -= tempo;
    crescim.tempoDecorridoNoDia += tempo;

    calcularDia(crescim);
}

// A cada 60.000ms acumulados o Cresim passa para o dia seguinte.
function calcularDia(crescim){

    while (crescim.tempoDecorridoNoDia >= 60000 ){
        crescim.tempoDecorridoNoDia -= 60000;
        crescim.dia ++;
    }
}

// Garante que o Cresim é válido e que o tempo cabe no que resta de vida.
function validaAtributos(crescim, tempo){

    if (typeof crescim !== 'object' || crescim === null){
        throw new Error('Crescim inválido, adicione um Crescim válido');
    }

    if (typeof tempo !== 'number'){
        throw new TypeError('Formato inválido, digite um tempo com formato correto');
    }

    if ( tempo > crescim.vida || tempo <= 0 ){
        throw new Error('Tempo inválido, adicione um tempo válido');
    }
}
