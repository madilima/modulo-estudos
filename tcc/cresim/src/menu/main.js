import { carregarCresims } from '../stores/cresims.js';
import { perguntar } from './perguntar.js';
import { listarCresims } from './listarCresims.js';
import { menuCriarCresim } from './menuCriarCresim.js';
import { menuSelecionarCresim } from './menuSelecionarCresim.js';
import { menuApagarJogoSalvo } from './menuApagarJogoSalvo.js';
import { carregarInteracoes } from '../cresim/relacionamentos.js';
import { menuVelocidade } from './menuVelocidade.js';
import { obterVelocidade } from '../gameplay/velocidade.js';

// Menu principal: carrega o jogo salvo e fica em loop lendo a opção do jogador.
async function main(){

    // Traz os Cresims do save para a memória.
    carregarCresims();

    // Interações vêm da API; se falhar, o jogo continua sem elas.
    try {
        await carregarInteracoes();
    } catch (error_) {
        console.log('\n🚫 Não foi possível carregar as interações da API.',error_);
    }

    let jogando = true;

    // Loop principal do jogo: só sai quando o jogador escolhe 0.
    while (jogando){

        console.log(`
╔═══════════════════════════════════╗
║          ♦ THE CRESIMS            ║
╚═══════════════════════════════════╝

   [1] 👤 Criar Cresim
   [2] 🎯 Selecionar Cresim
   [3] 👥 Listar Cresims
   [4] 🗑️  Apagar jogo salvo
   [5] ⏱️  Velocidade jogo (${obterVelocidade()}x)
   [0] 🚪 Sair
    `);

        const OPCAO = await perguntar('➢  Escolha uma opção:');

        // Cada opção chama o submenu correspondente.
        if (OPCAO === '1'){
            await menuCriarCresim();
        } else if (OPCAO === '2'){
            await menuSelecionarCresim();
        } else if (OPCAO === '3'){
            listarCresims();
        } else if (OPCAO === '4'){
            await menuApagarJogoSalvo();
        } else if (OPCAO === '5'){
            await menuVelocidade();
        } else if (OPCAO === '0'){
            jogando = false;
        } else {
            console.log('\nOpção inválida.');
        }
    }

    console.log('\n👋 Até a próxima!');
}

export {main};
