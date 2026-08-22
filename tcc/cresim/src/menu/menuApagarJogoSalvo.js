/**
 * CAMADA: MENU - APAGAR JOGO SALVO (opção 4 do menu principal)
 *
 * Ação destrutiva e irreversível, por isso tem confirmação: mostramos quantos
 * Cresims serão perdidos e só apagamos se o jogador responder "s".
 * Qualquer outra resposta cancela.
 */
import { perguntar } from './perguntar.js';
import { cresims, apagarCresims } from '../stores/cresims.js';

async function menuApagarJogoSalvo(){

    if (cresims.length === 0){
        console.log('\nNão existe jogo salvo para apagar.');
        return;
    }

    console.log(`\nIsso vai apagar ${cresims.length} Cresim(s) para sempre.`);

    const RESPOSTA = await perguntar('Tem certeza? (s/n)');

    // trim + toLowerCase para aceitar "S", "s" ou " s ".
    if (RESPOSTA.trim().toLowerCase() !== 's'){
        console.log('\nNada foi apagado.');
        return;
    }

    // Limpa a lista em memória E grava a lista vazia por cima do arquivo.
    apagarCresims();

    console.log('\nJogo salvo apagado.');
}

export { menuApagarJogoSalvo };
