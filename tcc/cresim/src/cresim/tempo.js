/**
 * REQUISITO 01 - PASSAGEM DO TEMPO (o "relógio" do Cresim)
 *
 * O tempo do Cresim NÃO passa sozinho: ele só anda quando o Cresim faz alguma
 * coisa. Toda ação (dormir, trabalhar, treinar, banho, interagir) termina
 * chamando `consumirTempo()`, que desconta o custo da vida.
 *
 * Conversão usada no jogo:
 *   1 dia do Cresim = 60.000ms  |  vida cheia = 3.600.000ms = 60 dias
 *
 * Este é o arquivo mais importante da regra de negócio: é ele que faz o
 * personagem envelhecer e, no fim, morrer (vida chega a 0).
 */

/**
 * Desconta o tempo de uma ação da vida do Cresim e avança o calendário.
 *
 * @param {object} crescim - o Cresim que está agindo.
 * @param {number} tempo - custo da ação em milissegundos.
 */
export function consumirTempo(crescim, tempo){

    validaAtributos(crescim, tempo);

    crescim.vida -= tempo;              // envelhece: vida restante diminui
    crescim.tempoDecorridoNoDia += tempo; // acumula dentro do dia corrente

    calcularDia(crescim);
}

/**
 * Converte o tempo acumulado em dias.
 *
 * É um `while` (e não um `if`) porque uma única ação longa pode atravessar
 * mais de um dia de uma vez — nesse caso o dia precisa avançar várias vezes.
 */
function calcularDia(crescim){

    while (crescim.tempoDecorridoNoDia >= 60000 ){
        crescim.tempoDecorridoNoDia -= 60000;
        crescim.dia ++;
    }
}

function validaAtributos(crescim, tempo){

    if (typeof crescim !== 'object' || crescim === null){
        throw new Error('Crescim inválido, adicione um Crescim válido');
    };

    if (typeof tempo !== 'number'){
        throw new Error('Formato inválido, digite um tempo com formato correto');
    }

    // Duas travas importantes:
    // - tempo > vida  : o Cresim não pode "dever" tempo; a ação simplesmente
    //                   não acontece se ele não tem vida suficiente para ela.
    // - tempo <= 0    : impede rejuvenescer ou fazer uma ação de custo zero.
    if ( tempo > crescim.vida || tempo <= 0 ){
        throw new Error('Tempo inválido, adicione um tempo válido');
    }
}
