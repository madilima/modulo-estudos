/**
 * CAMADA: MENU PRINCIPAL (ponto de partida do jogo)
 *
 * Chamado pelo `index.js`. É o loop principal: mostra as opções, lê a escolha
 * e chama o submenu correspondente — repetindo até o jogador digitar 0.
 *
 * PREPARAÇÃO ANTES DE COMEÇAR:
 *   1. `carregarCresims()`     -> traz o save do disco (db/cresims);
 *   2. `carregarInteracoes()`  -> baixa o catálogo de interações da API.
 *
 * A API é opcional para entrar no jogo: se ela estiver fora do ar, avisamos e
 * seguimos, porque criar, dormir e tomar banho continuam funcionando offline.
 * Só as telas que dependem da API (trabalhar, loja, interagir) é que falham.
 */
import { carregarCresims } from '../stores/cresims.js';
import { perguntar } from './perguntar.js';
import { listarCresims } from './listarCresims.js';
import { menuCriarCresim } from './menuCriarCresim.js';
import { menuSelecionarCresim } from './menuSelecionarCresim.js';
import { menuApagarJogoSalvo } from './menuApagarJogoSalvo.js';
import { carregarInteracoes } from '../cresim/relacionamentos.js';
import { menuVelocidade } from './menuVelocidade.js';
import { obterVelocidade } from '../gameplay/velocidade.js';

async function main(){

    carregarCresims();

    try {
        await carregarInteracoes();
    } catch (erro) {
        console.log('\nNão foi possível carregar as interações da API.');
    }

    // Controla o loop: vira false quando o jogador escolhe sair.
    let jogando = true;

    while (jogando){

        console.log('\n===== THE CRESIMS =====');
        console.log('1 - Criar Cresim');
        console.log('2 - Selecionar Cresim');
        console.log('3 - Listar Cresims');
        console.log('4 - Apagar jogo salvo');
        console.log(`5 - Velocidade do jogo (${obterVelocidade()}x)`);
        console.log('0 - Sair');

        // `perguntar` (e não `useQuestion`) porque é ele que intercepta cheats.
        const OPCAO = await perguntar('Escolha uma opção:');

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
            // Opção errada não encerra o jogo: o loop só mostra o menu de novo.
            console.log('\nOpção inválida.');
        }
    }

    console.log('\nAté a próxima!');
}

export {main};
