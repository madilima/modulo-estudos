/**
 * CAMADA: MENU - LISTAGEM (opção 3 do menu principal)
 *
 * Mostra todos os Cresims da partida, numerados a partir de 1 (o array começa
 * em 0, por isso o `i + 1` na tela). Essa mesma numeração é a que o jogador
 * digita para escolher um Cresim em `menuSelecionarCresim`.
 */
import {estaVivo} from '../cresim/estado.js';
import {cresims} from '../stores/cresims.js';

function listarCresims(){

    if (cresims.length === 0){
        console.log('\nNenhum Cresim criado ainda.');
        return;
    }

    console.log('\nCresims criados:');

    for (let i = 0; i < cresims.length; i++){
        const cresim = cresims[i];
        // Cresims mortos continuam na lista (viram histórico), mas marcados.
        const situacao = estaVivo(cresim) ? 'vivo' : 'morto';
        console.log(`${i + 1} - ${cresim.nome} (${cresim.aspiracao}) - ${situacao}`);
    }
}

export {listarCresims};
