import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { dormir, tirarSoneca, dormirCompletamente, calcularGanhoDeEnergia, calcularTempoParaDormirCompleto, energiaMaxima } from '../cresim/energia.js';

// Menu de sono: soneca, dormir até encher a energia ou informar um tempo.
async function menuDormir(cresim){

    // Já calcula quanto tempo levaria para recuperar tudo, só para exibir na opção 2.
    const TEMPO_COMPLETO = calcularTempoParaDormirCompleto(cresim);

    const barraEnergia = "█".repeat(Math.floor(cresim.energia / 32 * 15)) + "░".repeat(15 - Math.floor(cresim.energia / 32 * 15));

    console.log(`
╔═════════════════════════╗
║        😴 Dormir        ║
╚═════════════════════════╝           
 ⚡ EnergiaAtual  ${barraEnergia}  ${cresim.energia}/${energiaMaxima}

   [1] 💤 Tirar uma soneca                
   [2] 🐻 Dormir até recuperar toda a energia (${TEMPO_COMPLETO}ms)     
   [3] ⌛ Escolher o tempo                     
   [0] 🔙 Voltar ao menu principal
`);

    const OPCAO = await perguntar('➢  Escolha uma opção:', cresim);

    // Toda ação passa por executarAcao, que trava o Cresim e aplica a espera.
    if (OPCAO === '1'){
        await executarAcao(cresim, () => tirarSoneca(cresim));
    } else if (OPCAO === '2'){
        await executarAcao(cresim, () => dormirCompletamente(cresim));
    } else if (OPCAO === '3'){
        const RESPOSTA = await perguntar('⏰ Ajustando seu despertador: Quantos ms deseja dormir?', cresim);
        const TEMPO = Number(RESPOSTA);

        await executarAcao(cresim, () => {
            dormir(cresim, TEMPO);
            console.log(`\n🥱 Dormiu ${TEMPO}ms e ganhou ${calcularGanhoDeEnergia(TEMPO)} pontos de energia.`);
        });
    } else if (OPCAO === '0'){
        return;
    } else {
        console.log('\n🚫 Opção inválida.');
        return;
    }

    // Redesenha a barra depois de dormir para mostrar o ganho.
    const barraEnergiaAtualizada ="█".repeat(Math.floor(cresim.energia / 32 * 15)) + "░".repeat(15 - Math.floor(cresim.energia / 32 * 15));

    console.log(`\n⚡ Energia Atual  ${barraEnergiaAtualizada}  ${cresim.energia}/${energiaMaxima}`);
}

export { menuDormir };