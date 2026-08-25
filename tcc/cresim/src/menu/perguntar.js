import { cresims, salvarCresims } from '../stores/cresims.js';
import { interpretarComando } from '../gameplay/cheats.js';
import {useQuestion} from "./use-question.js";

// Códigos que são tratados como cheat em qualquer pergunta do jogo.
const CHEATS = new Set(['SORTENAVIDA', 'DEITADONAREDE', 'TERAPIA', 'DESODORANTE', 'WHEYPROTEIN', 'SINUSITE']);

// Pergunta algo ao jogador; se a resposta for um cheat, aplica e pergunta de novo.
async function perguntar(texto, cresim = null){

    let resposta = await useQuestion(texto);

    // Fica no loop enquanto o jogador só digitar cheats.
    while (CHEATS.has(resposta.trim().toUpperCase())){

        const CHEAT = resposta.trim().toUpperCase();

        // Cheat sem Cresim selecionado não tem em quem ser aplicado.
        if (cresim === null){
            console.log('\n🔎 Não foi encontrado nenhum Cresim selecionado, o cheat não fez nada.');
        } else {
            interpretarComando(CHEAT, cresim, cresims);
            salvarCresims();
            console.log(`\n👾 Cheat ${CHEAT} ativado para ${cresim.nome}!`);
        }

        // Repete a mesma pergunta até vir uma resposta de verdade.
        resposta = await useQuestion(texto);
    }

    return resposta;
}

export { perguntar };

