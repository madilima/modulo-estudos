/**
 * REQUISITO - GERENCIADOR DE CRESIMS (adicionar / listar / selecionar)
 *
 * Camada de acesso à lista de Cresims com validação. Enquanto a `store` só
 * guarda o array, o gerenciador oferece operações seguras sobre ele: cada
 * função valida a entrada e lança erro claro quando algo não existe.
 *
 * Observação honesta para a apresentação: hoje os menus acessam o array
 * `cresims` da store diretamente, então quem exercita estas funções são os
 * testes automatizados (`__tests__/gerenciadorCresims`). Elas cumprem o
 * requisito de "gerenciar múltiplos Cresims" com as validações no lugar.
 */
import { cresims } from '../stores/cresims.js';

/** Adiciona um Cresim já criado à lista da partida. */
export function adicionarCresim(cresim){
    validaCresim(cresim);

    cresims.push(cresim);
}

/** Devolve a lista completa (a mesma referência da store). */
export function listarCresims(){
    return cresims;
}

/**
 * Busca um Cresim por POSIÇÃO ou por NOME — o que vier preenchido primeiro.
 *
 * @param {number|null} indice - posição no array (0 é o primeiro).
 * @param {string|null} nome - nome exato do Cresim.
 * @throws se nada for informado, ou se o nome não existir na lista.
 */
export function selecionarCresim(indice = null, nome = null){

     if (indice !== null) {
        validaIndice(indice);

        return cresims[indice]
    }

    if (nome !== null) {
        validaNome(nome);

         for ( let indice = 0; indice < cresims.length; indice++ ){
            if ( cresims[indice].nome === nome ) { return cresims[indice]; }
        }
    }

    // Chega aqui se não passaram nada OU se o nome não foi encontrado no loop.
    throw new Error('O Cresim passado não existe');
}

export function quantidadeDeCresims() {
    return cresims.length;
}


function validaCresim(cresim){
    if ( typeof cresim !== 'object' || cresim === null ){
        throw new Error('Cresim inválido, verifique se este Cresim realmente existe');
    }
}

/** O índice precisa ser inteiro E existir de fato dentro da lista atual. */
function validaIndice(indice){

    if(!Number.isInteger(indice) || indice < 0 || indice >= cresims.length){
        throw new Error('Indice inválido, verifique se este índice realmente existe')
    }
}

function validaNome(nome){
     if ( typeof nome !== 'string' || nome.trim() === ''){
        throw new Error('Nome inválido, verifique se o nome foi passado corretamente');
    }
}
