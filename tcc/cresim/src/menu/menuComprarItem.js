/**
 * CAMADA: MENU - LOJA DE ITENS (opção 5 do menu do Cresim)
 *
 * Primeira metade do ciclo de evolução: comprar o item que depois será usado
 * no treino. A escolha é em dois passos — primeiro a habilidade (a categoria),
 * depois o item dentro dela.
 *
 * O catálogo (`/itens-habilidades.json`) vem no formato:
 *   { GASTRONOMIA: [ {nome, pontos, preco}, ... ], PINTURA: [...], ... }
 */
import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { comprarItemDeHabilidade } from '../cresim/evolucaoDeHabilidades.js';
import { ASPIRACOES_VALIDAS } from '../cresim/criacao.js';
import requestAPIData from '../services/request/request-method.js';

async function menuComprarItem(cresim){

    let itens = {};

    try {
        itens = await requestAPIData('/itens-habilidades.json');
    } catch (erro) {
        console.log('\nNão foi possível carregar os itens.');
        return;
    }

    console.log('\n--- Loja de itens ---');
    // Mostra o saldo para o jogador saber o que consegue pagar.
    console.log(`Cresceleons: ${cresim.cresceleons}`);
    console.log('\nEscolha a habilidade:');

    for (let i = 0; i < ASPIRACOES_VALIDAS.length; i++){
        console.log(`${i + 1} - ${ASPIRACOES_VALIDAS[i]}`);
    }

    console.log('0 - Voltar');

    const ESCOLHA_HABILIDADE = await perguntar('Escolha uma habilidade:', cresim);

    if (ESCOLHA_HABILIDADE === '0'){
        return;
    }

    const HABILIDADE = ASPIRACOES_VALIDAS[Number(ESCOLHA_HABILIDADE) - 1];

    if (!HABILIDADE){
        console.log('\nHabilidade inválida.');
        return;
    }

    const LISTA = itens[HABILIDADE];

    // A API pode não trazer alguma categoria, aí não dá para montar a lista.
    if (!LISTA || LISTA.length === 0){
        console.log(`\nNão há itens de ${HABILIDADE} para comprar.`);
        return;
    }

    console.log(`\n--- ${HABILIDADE} ---`);

    for (let i = 0; i < LISTA.length; i++){
        const ITEM = LISTA[i];
        // pontos = o quanto rende no treino | preco = quanto custa agora
        console.log(`${i + 1} - ${ITEM.nome} (${ITEM.pontos} pontos, ${ITEM.preco} Cresceleons)`);
    }

    const ESCOLHA_ITEM = await perguntar('Escolha um item:', cresim);
    const INDICE = Number(ESCOLHA_ITEM) - 1;

    if (!LISTA[INDICE]){
        console.log('\nItem inválido.');
        return;
    }

    // Comprar não gasta tempo de vida, mas passa pelo executarAcao mesmo assim
    // para reaproveitar o tratamento de erro e o salvamento automático.
    await executarAcao(cresim, async () => {
        await comprarItemDeHabilidade(cresim, HABILIDADE, INDICE);
    });

    console.log(`\nCresceleons: ${cresim.cresceleons}`);
}

export { menuComprarItem };
