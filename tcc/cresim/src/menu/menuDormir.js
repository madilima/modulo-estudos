/**
 * REQUISITO 02 - MENU DORMIR (opção 2 do menu do Cresim)
 *
 * Três formas de dormir, todas caindo nas mesmas regras de cresim/energia.js:
 *   1. soneca ......... 1 bloco fixo de 5.000ms
 *   2. dormir tudo .... o menu calcula e mostra quantos ms são necessários
 *   3. tempo à escolha  o jogador digita (precisa ser múltiplo de 5.000)
 *
 * Este menu não tem regra de negócio: ele só monta a tela e entrega a ação ao
 * `executarAcao`, que ocupa o Cresim, espera e salva.
 *
 * Dormir é a única opção liberada quando a energia chega a 0 — o bloqueio das
 * demais está em menu/menuCresim.js.
 */
import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { dormir, tirarSoneca, dormirCompletamente, calcularGanhoDeEnergia, calcularTempoParaDormirCompleto, energiaMaxima } from '../cresim/energia.js';

async function menuDormir(cresim){

    // Calculado antes de imprimir para o jogador ver o custo antes de escolher.
    const TEMPO_COMPLETO = calcularTempoParaDormirCompleto(cresim);

    console.log('\n--- Dormir ---');
    console.log(`Energia atual: ${cresim.energia}/${energiaMaxima}`);
    console.log('1 - Tirar uma soneca');
    console.log(`2 - Dormir até recuperar toda a energia (${TEMPO_COMPLETO}ms)`);
    console.log('3 - Escolher o tempo');
    console.log('0 - Voltar');

    const OPCAO = await perguntar('Escolha uma opção:', cresim);

    if (OPCAO === '1'){
        await executarAcao(cresim, () => tirarSoneca(cresim));
    } else if (OPCAO === '2'){
        await executarAcao(cresim, () => dormirCompletamente(cresim));
    } else if (OPCAO === '3'){
        const RESPOSTA = await perguntar('Quantos ms deseja dormir?', cresim);
        const TEMPO = Number(RESPOSTA);

        // Se o tempo for inválido (texto, negativo ou não múltiplo de 5.000),
        // `dormir` lança erro e o `executarAcao` mostra a mensagem sem quebrar.
        await executarAcao(cresim, () => {
            dormir(cresim, TEMPO);
            console.log(`\nDormiu ${TEMPO}ms e ganhou ${calcularGanhoDeEnergia(TEMPO)} pontos de energia.`);
        });
    } else if (OPCAO === '0'){
        return;
    } else {
        console.log('\nOpção inválida.');
        return; // sai antes para não imprimir o resumo sem ter dormido nada
    }

    console.log(`\nEnergia atual: ${cresim.energia}/${energiaMaxima}`);
}

export { menuDormir };
