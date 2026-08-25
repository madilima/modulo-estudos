import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { comprarItemDeHabilidade } from '../cresim/evolucaoDeHabilidades.js';
import { ASPIRACOES_VALIDAS } from '../cresim/criacao.js';
import requestAPIData from '../services/request/request-method.js';

// Loja: escolhe a habilidade, depois o item, e efetua a compra.
async function menuComprarItem(cresim){

    let itens = {};

    // O catálogo vem da API; sem ele a loja não abre.
    try {
        itens = await requestAPIData('/itens-habilidades.json');
    } catch (error_) {
        console.error('\n🚫 Não foi possível carregar os itens: ', error_.message || error_);
        return;
    }

    console.log(`
╔═════════════════════╗        
║  🏪 Loja de itens   ║
╚═════════════════════╝         
  💰 ${cresim.cresceleons}    
`);
    console.log('\nEscolha a habilidade:');

    for (let i = 0; i < ASPIRACOES_VALIDAS.length; i++){
        console.log(`[${i + 1}] ${ASPIRACOES_VALIDAS[i]}`);
    }

    console.log('[0] 🔙 Voltar');

    const ESCOLHA_HABILIDADE = await perguntar('➢  Escolha uma habilidade:', cresim);

    if (ESCOLHA_HABILIDADE === '0'){
        return;
    }

    // Converte o número digitado na habilidade correspondente.
    const HABILIDADE = ASPIRACOES_VALIDAS[Number(ESCOLHA_HABILIDADE) - 1];

    if (!HABILIDADE){
        console.log('\n🚫 Habilidade inválida.');
        return;
    }

    const LISTA = itens[HABILIDADE];

    // A API pode não trazer alguma categoria, aí não dá para montar a lista.
    if (!LISTA || LISTA.length === 0){
        console.log(`\n❌ Não há itens de ${HABILIDADE} para comprar.`);
        return;
    }

    console.log(` 
╔═════════════════════╗        
     ${HABILIDADE}   
╚═════════════════════╝
 `);


    // Vitrine da categoria: nome, pontos e preço de cada item.
    for (let i = 0; i < LISTA.length; i++){
        const ITEM = LISTA[i];
        console.log(`[${i + 1}] ${ITEM.nome} (${ITEM.pontos} pontos, ${ITEM.preco} Cresceleons)`);
    }

    const ESCOLHA_ITEM = await perguntar('➢  Escolha um item:', cresim);
    const INDICE = Number(ESCOLHA_ITEM) - 1;

    if (!LISTA[INDICE]){
        console.log('\n🚫 Item inválido.');
        return;
    }

    // A checagem de saldo acontece dentro de comprarItemDeHabilidade.
    await executarAcao(cresim, async () => {
        await comprarItemDeHabilidade(cresim, HABILIDADE, INDICE);
    });

    console.log(`\n💰 Cresceleons: ${cresim.cresceleons}`);
}

export { menuComprarItem };
