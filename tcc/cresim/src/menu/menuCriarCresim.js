import { perguntar } from './perguntar.js';
import criarCresim, { ASPIRACOES_VALIDAS } from '../cresim/criacao.js';
import { cresims, salvarCresims } from '../stores/cresims.js';

// Fluxo de criação: pede nome e aspiração, cria o Cresim e salva.
async function menuCriarCresim(){

    console.log(`
╔═══════════════════════════════════╗
║  🏛️  Cartório de Registro Cresim   ║
╚═══════════════════════════════════╝`)
    const NOME = await perguntar('\n➢  📝 Qual o nome do seu Cresim?');

    console.log('\nEscolha uma das Aspirações disponíveis para o seu Cresim:');

    // Mostra as aspirações numeradas a partir de 1.
    for (let i = 0; i < ASPIRACOES_VALIDAS.length; i++){
        console.log(`┣ [${i + 1}] ${ASPIRACOES_VALIDAS[i]} `);
    }

    const RESPOSTA = await perguntar('➢  ✨ Qual a aspiração do Cresim? (número ou nome)');
    const ASPIRACAO = converterEmAspiracao(RESPOSTA);

    // A validação real acontece dentro de criarCresim; aqui só exibimos o erro.
    try {
        const CRESIM = criarCresim(NOME, ASPIRACAO);
        cresims.push(CRESIM);
        salvarCresims();
        console.log(`\n👤 ${CRESIM.nome} foi criado com sucesso! Aspiração: ${CRESIM.aspiracao}`);
    } catch (error_) {
        console.log(`\n🚫 ${error_.message}`);
    }
}

// O jogador pode tanto digitar o número da lista ou o nome da aspiração. Ambos irão ser recebidos como resposta
function converterEmAspiracao(resposta){

    const ESCOLHA = ASPIRACOES_VALIDAS[Number(resposta) - 1];

    // Se o número bateu com a lista, usa ele; senão devolve o texto digitado.
    if (ESCOLHA){
        return ESCOLHA;
    }

    return resposta;
}

export { menuCriarCresim };

