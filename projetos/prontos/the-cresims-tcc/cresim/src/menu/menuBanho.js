import { executarAcao } from '../gameplay/executarAcao.js';
import { tomarBanho, MAXIMO_HIGIENE, PRECO_BANHO, TEMPO_BANHO } from '../cresim/higiene.js';

// Mostra o custo do banho e executa a ação direto (não tem opções).
async function menuBanho(cresim){

    const barraHigiene = "█".repeat(Math.floor(cresim.pontosDeHigiene / 28 * 15)) + "░".repeat(15 - Math.floor(cresim.pontosDeHigiene / 28 * 15));

    console.log(`
╔══════════════════════╗
║       🛁 Banho       ║
╚══════════════════════╝
  🚿  Higiene: ${barraHigiene} ${cresim.pontosDeHigiene}/${MAXIMO_HIGIENE}
  ⚠️  O banho custa ${PRECO_BANHO} Cresceleons e leva ${TEMPO_BANHO}ms.
    `);

    await executarAcao(cresim, async () => {
        await tomarBanho(cresim);
        console.log(`\n👤  ${cresim.nome} tomou banho e ficou limpinho!`);
    });
    
    // Redesenha a barra e mostra o saldo depois do banho.
    const barraHigieneAtualizada = "█".repeat(Math.floor(cresim.pontosDeHigiene / 28 * 15)) + "░".repeat(15 - Math.floor(cresim.pontosDeHigiene / 28 * 15));

    console.log(`\n🚿 Higiene: ${barraHigieneAtualizada} ${cresim.pontosDeHigiene}/${MAXIMO_HIGIENE} | 💰 Cresceleons: ${cresim.cresceleons}`);
}

export { menuBanho };
