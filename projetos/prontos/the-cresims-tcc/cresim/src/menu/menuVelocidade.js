import { perguntar } from './perguntar.js';
import { obterVelocidade, definirVelocidade, VELOCIDADES } from '../gameplay/velocidade.js';

// Deixa o jogador escolher o multiplicador de velocidade do jogo.
async function menuVelocidade(){

    console.log(`
╔══════════════════════════════════════╗
║        ⏱️ VELOCIDADE DO JOGO          ║ 
╚══════════════════════════════════════╝
   📋 Acelera o tempo de espera 
   ⏳ velocidade atual: ${obterVelocidade()}x

   [1] ▶️  1x                
   [2] ⏩ 2x           
   [3] ⏭️  4x                    
   [0] 🔙 Voltar 
  `);

    const ESCOLHA = await perguntar('➢ Escolha uma velocidade:');

    if (ESCOLHA === '0'){
        return;
    }

    // Converte a opção digitada na velocidade correspondente da lista.
    const NOVA = VELOCIDADES[Number(ESCOLHA) - 1];

    // Opção fora da lista cai no catch com a mensagem de erro.
    try {
        definirVelocidade(NOVA);
        console.log(`\n✔️ Velocidade alterada para ${obterVelocidade()}x.`);
    } catch (error_) {
        console.log(`\n🚫 ${error_.message}`);
    }
}

export { menuVelocidade };
