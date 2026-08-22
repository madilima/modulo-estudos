/**
 * CAMADA: MENU - TRABALHAR (opção 4 do menu do Cresim)
 *
 * Lista os empregos vindos da API e manda executar a jornada.
 * O cálculo de tempo, energia e salário fica todo em `gameplay/trabalho.js`.
 *
 * Detalhe: o menu mostra os cargos, mas o que é passado para `trabalhar` é a
 * CATEGORIA do emprego — é ela que casa com os pontos de habilidade do Cresim.
 */
import { perguntar } from './perguntar.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { trabalhar } from '../gameplay/trabalho.js';
import requestAPIData from '../services/request/request-method.js';

async function menuTrabalhar(cresim){

    let empregos = [];

    // Sem a API não há lista de empregos: avisa e volta em vez de quebrar.
    try {
        empregos = await requestAPIData('/empregos.json');
    } catch (erro) {
        console.log('\nNão foi possível carregar os empregos.');
        return;
    }

    console.log('\n--- Empregos ---');
    // A energia é mostrada porque é ela que define a duração e o salário.
    console.log(`Energia atual: ${cresim.energia}`);

    for (let i = 0; i < empregos.length; i++){
        const EMPREGO = empregos[i];
        console.log(`${i + 1} - ${EMPREGO.cargo} (${EMPREGO.categoria})`);
    }

    console.log('0 - Voltar');

    const ESCOLHA = await perguntar('Escolha um emprego:', cresim);

    if (ESCOLHA === '0'){
        return;
    }

    const EMPREGO = empregos[Number(ESCOLHA) - 1];

    if (!EMPREGO){
        console.log('\nEmprego inválido.');
        return;
    }

    // A callback é `async` porque `trabalhar` consulta a API por dentro.
    await executarAcao(cresim, async () => {
        const RESULTADO = await trabalhar(cresim, EMPREGO.categoria);
        console.log(`\n${cresim.nome} trabalhou como ${RESULTADO.emprego} (${RESULTADO.nivel}) por ${RESULTADO.tempo}ms.`);
        console.log(`Recebeu ${RESULTADO.salario} Cresceleons.`);
    });

    // Resumo do "antes e depois" do expediente.
    console.log(`\nEnergia: ${cresim.energia} | Higiene: ${cresim.pontosDeHigiene} | Cresceleons: ${cresim.cresceleons}`);
}

export { menuTrabalhar };
