import {estaVivo} from '../cresim/estado.js';
import {cresims} from '../stores/cresims.js';

// Imprime na tela todos os Cresims criados, com barras de vida, energia e higiene.
function listarCresims(){

    // Nada para mostrar quando ninguém foi criado ainda.
    if (cresims.length === 0){
        console.log('\n🔒 Nenhum Cresim criado ainda.');
        return;
    }

    console.log(`
╔══════════════════════════════════════╗
║         👥 CRESIMS CRIADOS           ║
╚══════════════════════════════════════╝`);

    // Monta uma ficha por Cresim.
    for (let i = 0; i < cresims.length; i++){
        const cresim = cresims[i];
        // Barras: proporção do valor atual sobre o máximo, desenhada em 15 blocos.
        const situacao = estaVivo(cresim) ? '❤️  vivo' : '☠️  morto';
        const barraEnergia = "█".repeat(Math.floor(cresim.energia / 32 * 15)) + "░".repeat(15 - Math.floor(cresim.energia / 32 * 15));
        const barraHigiene = "█".repeat(Math.floor(cresim.pontosDeHigiene / 28 * 15)) + "░".repeat(15 - Math.floor(cresim.pontosDeHigiene / 28 * 15));
        const barraVida = "█".repeat(Math.floor(cresim.vida / 3600000 * 15)) + "░".repeat(15 - Math.floor(cresim.vida / 3600000 * 15));
        const status = cresim.ocupado === true ? `${cresim.nome} está ocupado` : `${cresim.nome} está disponível`

        console.log(`                                                                                                      
  🪪  ${i + 1} 👤 ${cresim.nome} | 💰 ${cresim.cresceleons} | ${situacao}                                
                                                   
  ❤️  Vida     ${barraVida}  ${cresim.vida}ms  
  ⚡ Energia  ${barraEnergia}  ${cresim.energia}
  🚿 Higiene  ${barraHigiene}  ${cresim.pontosDeHigiene}

  💼 status:   ${status}
            `);
    }
}

export {listarCresims};