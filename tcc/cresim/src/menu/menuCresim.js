/**
 * CAMADA: MENU DO CRESIM (as ações do personagem)
 *
 * Segundo loop do jogo: aqui o jogador comanda um Cresim específico.
 * Cada opção abre um submenu que, no fim, chama `executarAcao`.
 *
 * DUAS TRAVAS IMPORTANTES ACONTECEM AQUI:
 *   - MORTE: a cada volta do loop conferimos se ele ainda está vivo. Se
 *     morreu durante a última ação, o menu se fecha sozinho.
 *   - SEM ENERGIA: com energia 0 o Cresim só pode ver informações e dormir.
 *     As opções 3 a 7 ficam bloqueadas até ele descansar.
 */
import { perguntar } from './perguntar.js';
import { estaVivo, precisaDormir, podeRealizarAcao } from '../cresim/estado.js';
import { mostrarInformacoes } from './mostrarInformacoes.js';
import { menuDormir } from './menuDormir.js';
import { menuInteragir } from './menuInteragir.js';
import { menuTrabalhar } from './menuTrabalhar.js';
import { menuComprarItem } from './menuComprarItem.js';
import { menuTreinar } from './menuTreinar.js';
import { menuBanho } from './menuBanho.js';

async function menuCresim(cresim){

    let jogando = true;

    while (jogando){

        // Checado a cada volta: a ação anterior pode ter zerado a vida dele.
        if (!estaVivo(cresim)){
            console.log(`\n${cresim.nome} não tem mais tempo de vida. Escolha outro Cresim.`);
            return;
        }

        console.log(`\n===== ${cresim.nome} =====`);
        console.log('1 - Ver informações');
        console.log('2 - Dormir');
        console.log('3 - Interagir com outro Cresim');
        console.log('4 - Trabalhar');
        console.log('5 - Comprar item de habilidade');
        console.log('6 - Treinar habilidade');
        console.log('7 - Tomar banho');
        console.log('0 - Voltar ao menu principal');

        // Passamos o `cresim` para os cheats terem em quem ser aplicados.
        const OPCAO = await perguntar('Escolha uma opção:', cresim);

        if (OPCAO === '1'){
            mostrarInformacoes(cresim);
        } else if (OPCAO === '2'){
            // Dormir fica fora do bloqueio: é justamente a saída de quem zerou a energia.
            await menuDormir(cresim);
        } else if (OPCAO === '0'){
            jogando = false;
        } else if (OPCAO === '3' || OPCAO === '4' || OPCAO === '5' || OPCAO === '6' || OPCAO === '7'){

            // Sem energia o Cresim só consegue dormir.
            if (!podeRealizarAcao(cresim)){
                console.log(`\n${cresim.nome} não pode realizar ações agora.`);
            } else if (precisaDormir(cresim)){
                console.log(`\n${cresim.nome} está sem energia e só pode dormir.`);
            } else if (OPCAO === '3'){
                await menuInteragir(cresim);
            } else if (OPCAO === '4'){
                await menuTrabalhar(cresim);
            } else if (OPCAO === '5'){
                await menuComprarItem(cresim);
            } else if (OPCAO === '6'){
                await menuTreinar(cresim);
            } else if (OPCAO === '7'){
                await menuBanho(cresim);
            }

        } else {
            console.log('\nOpção inválida.');
        }
    }
}

export {menuCresim};
