/**
 * CAMADA: MENU - PERGUNTA COM SUPORTE A CHEATS
 *
 * Todo o jogo pergunta as coisas por aqui, e não direto pelo `useQuestion`.
 * O motivo é o requisito dos cheats: eles podem ser digitados em QUALQUER
 * pergunta do jogo, não em uma tela específica.
 *
 * Como funciona: antes de devolver a resposta, checamos se o que o jogador
 * digitou é um cheat. Se for, aplicamos o efeito, salvamos e PERGUNTAMOS DE
 * NOVO a mesma coisa — o cheat não conta como resposta. O `while` permite
 * encadear vários cheats seguidos antes de finalmente responder.
 */
import { useQuestion } from '../services/use-question.js';
import { cresims, salvarCresims } from '../stores/cresims.js';
import { interpretarComando } from '../gameplay/cheats.js';

const CHEATS = ['SORTENAVIDA', 'DEITADONAREDE', 'TERAPIA', 'DESODORANTE', 'WHEYPROTEIN', 'SINUSITE'];

/**
 * @param {string} texto - a pergunta exibida.
 * @param {object|null} cresim - o Cresim selecionado; sem ele o cheat não tem alvo.
 * @returns {Promise<string>} a resposta "de verdade" do jogador (nunca um cheat).
 */
async function perguntar(texto, cresim = null){

    let resposta = await useQuestion(texto);

    // trim + toUpperCase para aceitar "sortenavida" ou " SorteNaVida ".
    while (CHEATS.includes(resposta.trim().toUpperCase())){

        const CHEAT = resposta.trim().toUpperCase();

        // No menu principal ainda não há um Cresim escolhido: nada a fazer.
        if (cresim === null){
            console.log('\nNenhum Cresim selecionado, o cheat não fez nada.');
        } else {
            interpretarComando(CHEAT, cresim, cresims);
            salvarCresims();
            console.log(`\nCheat ${CHEAT} ativado para ${cresim.nome}!`);
        }

        // Repete a MESMA pergunta, já que o cheat não respondeu nada.
        resposta = await useQuestion(texto);
    }

    return resposta;
}

export { perguntar };
