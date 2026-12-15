import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { treinarHabilidade } from '../cresim/evolucaoDeHabilidades.js';

// Treino: escolhe um item do inventário e ganha pontos na habilidade dele.
async function menuTreinar(cresim){

    // Sem item comprado não há treino possível.
    if (cresim.inventario.length === 0){
        console.log('\n🔙 O Cresim não tem nenhum item para treinar. Compre um item primeiro.');
        return;
    }

    const barraEnergia = "█".repeat(Math.floor(cresim.energia / 32 * 15)) + "░".repeat(15 - Math.floor(cresim.energia / 32 * 15));
    const barraHigiene = "█".repeat(Math.floor(cresim.pontosDeHigiene / 28 * 15)) + "░".repeat(15 - Math.floor(cresim.pontosDeHigiene / 28 * 15));

    console.log(`
╔═══════════════╗
║  🎧 Treinar   ║ 
╚═══════════════╝ 

 ⚡ Energia: ${barraEnergia}  ${cresim.energia} 
 🚿 Higiene: ${barraHigiene}  ${cresim.pontosDeHigiene}

   Itens do inventário:
    `);

    // Lista o inventário numerado a partir de 1.
    for (let i = 0; i < cresim.inventario.length; i++){
        const ITEM = cresim.inventario[i];
        console.log(`[${i + 1}] ${ITEM.nome} (${ITEM.pontos} pontos)`);
    }

    console.log('[0] Voltar');

    const ESCOLHA = await perguntar('➢  Escolha um item para treinar:', cresim);

    if (ESCOLHA === '0'){
        return;
    }

    const INDICE = Number(ESCOLHA) - 1;

    if (!cresim.inventario[INDICE]){
        console.log('\n🚫 Item inválido.');
        return;
    }

    // treinarHabilidade cobra energia, higiene e tempo, e sobe a pontuação.
    await executarAcao(cresim, async () => {
        await treinarHabilidade(cresim, INDICE);
        console.log(`\n👤 ${cresim.nome} treinou com ${cresim.inventario[INDICE].nome}.`);
    });

    const barraEnergiaAtualizada = "█".repeat(Math.floor(cresim.energia / 32 * 15)) + "░".repeat(15 - Math.floor(cresim.energia / 32 * 15));
    const barraHigieneAtualizada = "█".repeat(Math.floor(cresim.pontosDeHigiene / 28 * 15)) + "░".repeat(15 - Math.floor(cresim.pontosDeHigiene / 28 * 15));

    console.log(`\n⚡ Energia: ${barraEnergiaAtualizada}  ${cresim.energia} | 🚿 Higiene: ${barraHigieneAtualizada} ${cresim.pontosDeHigiene}`);
}

export { menuTreinar };
