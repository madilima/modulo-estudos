/**
 * CAMADA: MENU - VELOCIDADE (opção 5 do menu principal)
 *
 * Deixa o jogador escolher entre 1x, 2x e 4x. Vale lembrar na apresentação:
 * isso acelera só a ESPERA no terminal, não o envelhecimento do Cresim.
 *
 * A configuração é global da partida (não é por Cresim) e não é salva no disco:
 * ao reabrir o jogo, volta para 1x.
 */
import { perguntar } from './perguntar.js';
import { obterVelocidade, definirVelocidade, VELOCIDADES } from '../gameplay/velocidade.js';

async function menuVelocidade(){

    console.log('\n--- Velocidade do jogo ---');
    console.log('Acelera o tempo de espera');
    console.log(`Velocidade atual: ${obterVelocidade()}x`);

    for (let i = 0; i < VELOCIDADES.length; i++){
        console.log(`${i + 1} - ${VELOCIDADES[i]}x`);
    }

    console.log('0 - Voltar');

    // Sem cresim: este menu é do jogo, não de um personagem específico.
    const ESCOLHA = await perguntar('Escolha uma velocidade:');

    if (ESCOLHA === '0'){
        return;
    }

    const NOVA = VELOCIDADES[Number(ESCOLHA) - 1];

    // Escolha fora da lista deixa NOVA como undefined; `definirVelocidade`
    // recusa e o catch transforma isso em mensagem amigável.
    try {
        definirVelocidade(NOVA);
        console.log(`\nVelocidade alterada para ${obterVelocidade()}x.`);
    } catch (erro) {
        console.log(`\n${erro.message}`);
    }
}

export { menuVelocidade };
