/**
 * REQUISITO 01 - EXECUTOR DE AÇÕES (o coração do gameplay)
 *
 * TODA ação do jogo (dormir, trabalhar, treinar, banho, interagir) passa por
 * aqui. Este arquivo é o "envelope" que garante as regras comuns a todas elas:
 *
 *   1. checa se o Cresim pode agir (vivo e livre);
 *   2. marca como OCUPADO — o jogador não consegue jogar com ele nesse meio-tempo;
 *   3. executa a ação em si (a função recebida por parâmetro);
 *   4. mede quanto tempo de vida a ação custou (comparando a vida antes/depois);
 *   5. trava o terminal por esse tempo, dividido pela velocidade escolhida;
 *   6. libera o Cresim e salva o jogo.
 *
 * Padrão usado: a ação chega como CALLBACK. Cada menu monta a sua ação e passa
 * para cá, então a regra de "ficar ocupado + esperar + salvar" fica escrita
 * uma vez só, em vez de repetida em cada menu.
 */
import { salvarCresims } from '../stores/cresims.js';
import { podeRealizarAcao, definirCresimComoOcupado, liberarCresim } from '../cresim/estado.js';
import { obterVelocidade } from './velocidade.js';

/** Pausa real do terminal. Envolve o setTimeout numa Promise para dar await. */
function esperar(tempo){

    return new Promise((resolve) => {
        setTimeout(resolve, tempo);
    });
}

/**
 * @param {object} cresim
 * @param {Function} acao - função (pode ser async) que aplica a regra do jogo.
 */
async function executarAcao(cresim, acao){

    if (!podeRealizarAcao(cresim)){
        console.log('\nO Cresim não pode realizar ações agora.');
        return;
    }

    definirCresimComoOcupado(cresim);

    // Guardamos a vida antes para descobrir o custo da ação depois.
    const vidaAnterior = cresim.vida;

    try {
        await acao();
    } catch (erro) {
        // Erros de regra (sem energia, sem dinheiro...) viram mensagem na tela.
        // O jogo NÃO quebra: o fluxo segue e o Cresim é liberado no final.
        console.log(`\n${erro.message}`);
    }

    // O custo não é fixo: cada ação desconta o que quiser via consumirTempo().
    // Medir pela diferença funciona para todas elas sem precisar informar nada.
    const tempoAcao = vidaAnterior - cresim.vida;

    // Salva já aqui: se o jogador fechar durante a espera, o progresso fica gravado.
    salvarCresims();

    if (tempoAcao > 0){

        // A VELOCIDADE afeta só a espera REAL do jogador. O tempo de vida
        // descontado do Cresim continua sendo o cheio — 2x não faz ele viver mais.
        const VELOCIDADE = obterVelocidade();
        const TEMPO_DE_ESPERA = tempoAcao / VELOCIDADE;

        if (VELOCIDADE === 1){
            console.log(`\n${cresim.nome} está ocupado por ${tempoAcao}ms...`);
        } else {
            console.log(`\n${cresim.nome} está ocupado por ${tempoAcao}ms (esperando ${TEMPO_DE_ESPERA}ms em ${VELOCIDADE}x)...`);
        }

        await esperar(TEMPO_DE_ESPERA);
    }

    liberarCresim(cresim);

    // Salva de novo para gravar o `ocupado: false`.
    salvarCresims();
}

export { executarAcao };
