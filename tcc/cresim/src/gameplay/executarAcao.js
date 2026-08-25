import { salvarCresims } from '../stores/cresims.js';
import { podeRealizarAcao, definirCresimComoOcupado, liberarCresim } from '../cresim/estado.js';
import { obterVelocidade } from './velocidade.js';

// Pausa a execução por um tempo (Promise em cima do setTimeout).
function esperar(tempo){

    return new Promise((resolve) => {
        setTimeout(resolve, tempo);
    });
}

// Envelopa qualquer ação do jogo: trava o Cresim, executa, espera o tempo gasto e salva.
async function executarAcao(cresim, acao){

    // Cresim morto ou já ocupado não faz nada.
    if (!podeRealizarAcao(cresim)){
        console.log('\nO Cresim não pode realizar ações agora.');
        return;
    }

    definirCresimComoOcupado(cresim);

    // A vida antes/depois é usada para descobrir quanto tempo a ação custou.
    const vidaAnterior = cresim.vida;

    try {
        await acao();
    } catch (error_) {
        // Erro de regra de negócio vira mensagem na tela, sem derrubar o jogo.
        console.log(`\n${error_.message}`);
    }

    const tempoAcao = vidaAnterior - cresim.vida;

    salvarCresims();

    if (tempoAcao > 0){

        // A espera real é dividida pela velocidade escolhida pelo jogador.
        const VELOCIDADE = obterVelocidade();
        const TEMPO_DE_ESPERA = tempoAcao / VELOCIDADE;

        if (VELOCIDADE === 1){
            console.log(`\n⏳ ${cresim.nome} está ocupado por ${tempoAcao}ms...`);
        } else {
            console.log(`\n⌛ ${cresim.nome} está ocupado por ${tempoAcao}ms (esperando ${TEMPO_DE_ESPERA}ms em ${VELOCIDADE}x)...`);
        }

        await esperar(TEMPO_DE_ESPERA);
    }

    // Libera o Cresim e persiste o estado final.
    liberarCresim(cresim);

    salvarCresims();
}

export { executarAcao };
