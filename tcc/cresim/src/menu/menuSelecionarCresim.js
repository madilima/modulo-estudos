/**
 * CAMADA: MENU - SELECIONAR CRESIM (opção 2 do menu principal)
 *
 * Faz a ponte entre o menu principal e o menu de um Cresim específico.
 * Traduz o número digitado em um Cresim e barra as duas situações inválidas:
 * número que não existe e Cresim que já morreu.
 */
import { perguntar } from './perguntar.js';
import { cresims } from '../stores/cresims.js';
import { estaVivo } from '../cresim/estado.js';
import { listarCresims } from './listarCresims.js';
import { menuCresim } from './menuCresim.js';

async function menuSelecionarCresim(){

    if (cresims.length === 0){
        console.log('\nNenhum Cresim criado ainda.');
        return;
    }

    listarCresims();

    const ESCOLHA = await perguntar('Escolha um Cresim:');
    // A lista mostra a partir de 1, o array começa em 0 -> por isso o "- 1".
    const CRESIM = cresims[Number(ESCOLHA) - 1];

    // Índice fora da lista devolve undefined; texto qualquer vira NaN.
    if (!CRESIM){
        console.log('\nCresim inválido.');
        return;
    }

    if (!estaVivo(CRESIM)){
        console.log(`\n${CRESIM.nome} não tem mais tempo de vida e não pode ser jogado.`);
        return;
    }

    // Entra no submenu do Cresim; só volta pra cá quando o jogador escolher 0.
    await menuCresim(CRESIM);
}

export { menuSelecionarCresim };
