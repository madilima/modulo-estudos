import { cresims } from '../stores/cresims.js';

// Adiciona um Cresim válido na lista em memória do jogo.
export function adicionarCresim(cresim){
    validaCresim(cresim);

    cresims.push(cresim);
}

// Devolve a lista completa de Cresims.
export function listarCresims(){
    return cresims;
}

// Busca um Cresim por índice ou por nome (o índice tem prioridade).
export function selecionarCresim(indice = null, nome = null){

     if (indice !== null) {
        validaIndice(indice);

        return cresims[indice]
    }

    if (nome !== null) {
        validaNome(nome);

        // Percorre a lista procurando pelo nome exato.
         for ( let cresim of cresims){
            if ( cresim.nome === nome ) { return cresim; }
        }
    }

    // Não achou por nome, ou nenhum critério foi informado.
    throw new Error('O Cresim passado não existe');
}

// Quantos Cresims existem no jogo.
export function quantidadeDeCresims() {
    return cresims.length;
}


// Garante que o que está sendo adicionado é um objeto.
function validaCresim(cresim){
    if ( typeof cresim !== 'object' || cresim === null ){
        throw new Error('Cresim inválido, verifique se este Cresim realmente existe');
    }
}

// Garante que o índice é inteiro e está dentro da lista.
function validaIndice(indice){

    if(!Number.isInteger(indice) || indice < 0 || indice >= cresims.length){
        throw new Error('Indice inválido, verifique se este índice realmente existe')
    }
}

// Garante que o nome é texto não vazio.
function validaNome(nome){
     if ( typeof nome !== 'string' || nome.trim() === ''){
        throw new Error('Nome inválido, verifique se o nome foi passado corretamente');
    }
}

