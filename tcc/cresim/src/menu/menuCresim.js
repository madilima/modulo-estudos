import { perguntar } from './perguntar.js';
import { estaVivo, precisaDormir, podeRealizarAcao } from '../cresim/estado.js';
import { mostrarInformacoes } from './mostrarInformacoes.js';
import { menuDormir } from './menuDormir.js';
import { menuInteragir } from './menuInteragir.js';
import { menuTrabalhar } from './menuTrabalhar.js';
import { menuComprarItem } from './menuComprarItem.js';
import { menuTreinar } from './menuTreinar.js';
import { menuBanho } from './menuBanho.js';


// Opções que dependem de energia/disponibilidade e passam pelas checagens abaixo.
const acoesCresim = {
    '3': (cresim) => menuInteragir(cresim),
    '4': (cresim) => menuTrabalhar(cresim),
    '5': (cresim) => menuComprarItem(cresim),
    '6': (cresim) => menuTreinar(cresim),
    '7': (cresim) => menuBanho(cresim)
}
// Desenha o menu de ações do Cresim selecionado.
function exibirMenu(nome){
    console.log(`
╔═══════════════════════════════════╗
          👤 ${nome}          
╚═══════════════════════════════════╝

   [1] 🔍 Ver informações                
   [2] 😴 Dormir          
   [3] 🤝 Interagir com outro Cresim              
   [4] 💻 Trabalhar           
   [5] 🛒 Comprar item de habilidade 
   [6] 💪 Treinar habilidade
   [7] 🚿 Tomar banho       
   [0] 🔙 Voltar ao menu principal
              `);
}

// Loop de ações de um Cresim: fica aberto até o jogador voltar ou o Cresim morrer.
async function menuCresim(cresim){

    let jogando = true;

    while (jogando){

        // Morreu no meio do jogo: volta para a seleção.
        if (!estaVivo(cresim)){
            console.log(`\n⌛ ${cresim.nome} não tem mais tempo de vida. Escolha outro Cresim.`);
            return;
        }
        exibirMenu(cresim.nome)

        const OPCAO = await perguntar('➢  Escolha uma opção:', cresim);

        if(OPCAO === '0') return

        // Ver informações e dormir sempre são permitidos, mesmo sem energia.
        if(OPCAO === '1'){
            mostrarInformacoes(cresim)
            continue
        }
        if(OPCAO === '2'){
            await menuDormir(cresim)
            continue
        }

        // Demais opções vêm do mapa e passam por três checagens antes de rodar.
        const acaoCresim = acoesCresim[OPCAO]

        if(!acaoCresim){
            console.log(`\n🚫 Opção inválida.`)
            continue
        }
        if(!podeRealizarAcao(cresim)){
            console.log(`\n❌ ${cresim.nome} não pode realizar ações agora`)
            continue
        }
        if(precisaDormir(cresim)){
            console.log(`\n🪫 ${cresim.nome} está sem energia e só pode dormir.`)
            continue
        }
        await acaoCresim(cresim)
    }
}

export {menuCresim};
