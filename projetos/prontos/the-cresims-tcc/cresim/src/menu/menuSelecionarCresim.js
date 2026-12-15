import { perguntar } from './perguntar.js';
import { cresims } from '../stores/cresims.js';
import { estaVivo } from '../cresim/estado.js';
import { listarCresims } from './listarCresims.js';
import { menuCresim } from './menuCresim.js';

// Lista os Cresims e abre o menu de ações do que for escolhido.
async function menuSelecionarCresim(){

    if (cresims.length === 0){
        console.log('\n🔒 Nenhum Cresim criado ainda.');
        return;
    }

    listarCresims();

    console.log(`🪪  - Cartão ID`)
    const ESCOLHA = await perguntar('➢  Escolha um Cresim:');
    // A lista é exibida a partir de 1, por isso o -1.
    const CRESIM = cresims[Number(ESCOLHA) - 1];

    if (!CRESIM){
        console.log('\n🚫 Cresim inválido.');
        return;
    }

    // Cresim sem tempo de vida não pode mais ser jogado.
    if (!estaVivo(CRESIM)){
        console.log(`\n🌹 ${CRESIM.nome} não tem mais tempo de vida e não pode ser jogado.`);
        return;
    }

    await menuCresim(CRESIM);
}

export { menuSelecionarCresim };
