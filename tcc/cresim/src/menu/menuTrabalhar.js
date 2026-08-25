import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { trabalhar } from '../gameplay/trabalho.js';
import requestAPIData from '../services/request/request-method.js';

// Lista os empregos da API, deixa escolher um e executa a jornada de trabalho.
async function menuTrabalhar(cresim){

    let empregos = [];

    // Sem a API não há lista de empregos, então o menu nem abre.
    try {
        empregos = await requestAPIData('/empregos.json');
    } catch (error_) {
        console.error('\n🚫 Não foi possível carregar os empregos.', error_.message|| error_);
        return;
    }

    const barraEnergia = "█".repeat(Math.floor(cresim.energia / 32 * 15)) + "░".repeat(15 - Math.floor(cresim.energia / 32 * 15));


    console.log(`
 ╔═══════════════════════╗
 ║     👔 Empregos       ║
 ╚═══════════════════════╝ 
 ⚡ Energia Atual  ${barraEnergia}  ${cresim.energia}
`);


    // Empregos numerados a partir de 1.
    for (let i = 0; i < empregos.length; i++){
        const EMPREGO = empregos[i];
        console.log(`┠ [${i + 1}] ${EMPREGO.cargo} (${EMPREGO.categoria})`);
    }

    console.log('┠ [0] Voltar\n');

    const ESCOLHA = await perguntar('➢ Escolha um emprego:', cresim);

    if (ESCOLHA === '0'){
        return;
    }

    const EMPREGO = empregos[Number(ESCOLHA) - 1];

    if (!EMPREGO){
        console.log('\n🚫 Emprego inválido.');
        return;
    }

    // trabalhar() devolve cargo, nível, tempo e salário para exibir aqui.
    await executarAcao(cresim, async () => {
        const RESULTADO = await trabalhar(cresim, EMPREGO.categoria);
        console.log(`\n👤 ${cresim.nome} trabalhou como ${RESULTADO.emprego} (${RESULTADO.nivel}) por ${RESULTADO.tempo}ms.`);
        console.log(`💵 Recebeu ${RESULTADO.salario} Cresceleons.`)
    });

    const barraEnergiaAtualizada = "█".repeat(Math.floor(cresim.energia / 32 * 15)) + "░".repeat(15 - Math.floor(cresim.energia / 32 * 15));
    const barraHigiene = "█".repeat(Math.floor(cresim.pontosDeHigiene / 28 * 15)) + "░".repeat(15 - Math.floor(cresim.pontosDeHigiene / 28 * 15));

    console.log(`\n⚡ Energia: ${barraEnergiaAtualizada}  ${cresim.energia} | 🚿 Higiene: ${barraHigiene} ${cresim.pontosDeHigiene} | 💰 Cresceleons: ${cresim.cresceleons}`);

}

export { menuTrabalhar };
