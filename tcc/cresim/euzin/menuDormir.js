import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { dormir, tirarSoneca, dormirCompletamente, calcularGanhoDeEnergia, calcularTempoParaDormirCompleto, energiaMaxima } from '../cresim/energia.js';

async function menuDormir(cresim){

    const TEMPO_COMPLETO = calcularTempoParaDormirCompleto(cresim);

    // Mostra o menu de opções de sono para o Cresim, incluindo a energia atual, opções para tirar uma soneca, dormir completamente ou escolher um tempo específico para dormir.
    console.log('\n--- Dormir ---');
    console.log(`Energia atual: ${cresim.energia}/${energiaMaxima}`);
    console.log('1 - Tirar uma soneca');
    console.log(`2 - Dormir até recuperar toda a energia (${TEMPO_COMPLETO}ms)`);
    console.log('3 - Escolher o tempo');
    console.log('0 - Voltar');

    const OPCAO = await perguntar('Escolha uma opção:', cresim);

    // Executa a ação correspondente à opção escolhida pelo usuário, chamando as funções apropriadas para tirar uma soneca, dormir completamente ou dormir por um tempo específico, e atualizando a energia do Cresim de acordo.
    if (OPCAO === '1'){
        await executarAcao(cresim, () => tirarSoneca(cresim));
    } else if (OPCAO === '2'){
        await executarAcao(cresim, () => dormirCompletamente(cresim));
    } else if (OPCAO === '3'){
        const RESPOSTA = await perguntar('Quantos ms deseja dormir?', cresim);
        const TEMPO = Number(RESPOSTA);

        await executarAcao(cresim, () => {
            dormir(cresim, TEMPO);
            console.log(`\nDormiu ${TEMPO}ms e ganhou ${calcularGanhoDeEnergia(TEMPO)} pontos de energia.`);
        });
    } else if (OPCAO === '0'){
        return;
    } else {
        console.log('\nOpção inválida.');
        return;
    }
    
    console.log(`\nEnergia atual: ${cresim.energia}/${energiaMaxima}`);
}

export { menuDormir };