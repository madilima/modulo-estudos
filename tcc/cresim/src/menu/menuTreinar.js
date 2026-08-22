/**
 * CAMADA: MENU - TREINAR (opção 6 do menu do Cresim)
 *
 * Segunda metade do ciclo de evolução: usa um item já comprado para ganhar
 * pontos de habilidade. Sem item no inventário, nem chega a abrir a tela.
 *
 * Custo fixo do treino (definido em `cresim/evolucaoDeHabilidades.js`):
 * 8.000ms de vida, 4 de energia e 2 de higiene.
 */
import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { treinarHabilidade } from '../cresim/evolucaoDeHabilidades.js';

async function menuTreinar(cresim){

    // Atalho: manda o jogador para a loja antes de tentar treinar.
    if (cresim.inventario.length === 0){
        console.log('\nO Cresim não tem nenhum item para treinar. Compre um item primeiro.');
        return;
    }

    console.log('\n--- Treinar ---');
    // Energia e higiene aparecem porque são os dois recursos que o treino cobra.
    console.log(`Energia: ${cresim.energia} | Higiene: ${cresim.pontosDeHigiene}`);
    console.log('\nItens do inventário:');

    for (let i = 0; i < cresim.inventario.length; i++){
        const ITEM = cresim.inventario[i];
        console.log(`${i + 1} - ${ITEM.nome} (${ITEM.pontos} pontos)`);
    }

    console.log('0 - Voltar');

    const ESCOLHA = await perguntar('Escolha um item para treinar:', cresim);

    if (ESCOLHA === '0'){
        return;
    }

    const INDICE = Number(ESCOLHA) - 1;

    if (!cresim.inventario[INDICE]){
        console.log('\nItem inválido.');
        return;
    }

    await executarAcao(cresim, async () => {
        await treinarHabilidade(cresim, INDICE);
        console.log(`\n${cresim.nome} treinou com ${cresim.inventario[INDICE].nome}.`);
    });

    console.log(`\nEnergia: ${cresim.energia} | Higiene: ${cresim.pontosDeHigiene}`);
}

export { menuTreinar };
