/**
 * CAMADA: MENU - CRIAR CRESIM (opção 1 do menu principal)
 *
 * Coleta nome e aspiração, manda criar e já salva no disco.
 * Nenhuma regra de jogo mora aqui: a validação e os valores iniciais são
 * responsabilidade de `cresim/criacao.js`.
 */
import { perguntar } from './perguntar.js';
import criarCresim, { ASPIRACOES_VALIDAS } from '../cresim/criacao.js';
import { cresims, salvarCresims } from '../stores/cresims.js';

async function menuCriarCresim(){

    const NOME = await perguntar('\nQual o nome do Cresim?');

    console.log('\nAspirações disponíveis:');

    for (let i = 0; i < ASPIRACOES_VALIDAS.length; i++){
        console.log(`${i + 1} - ${ASPIRACOES_VALIDAS[i]}`);
    }

    const RESPOSTA = await perguntar('Qual a aspiração do Cresim? (número ou nome)');
    const ASPIRACAO = converterEmAspiracao(RESPOSTA);

    try {
        const CRESIM = criarCresim(NOME, ASPIRACAO);
        cresims.push(CRESIM);
        salvarCresims(); // grava na hora: o Cresim já existe mesmo se fechar o jogo
        console.log(`\n${CRESIM.nome} foi criado com sucesso! Aspiração: ${CRESIM.aspiracao}`);
    } catch (erro) {
        // Nome vazio ou aspiração inválida caem aqui e viram mensagem na tela.
        console.log(`\n${erro.message}`);
    }
}

// O jogador pode tanto digitar o número da lista ou o nome da aspiração. Ambos irão ser recebidos como resposta
// Se o texto for um número válido da lista, traduz para o nome. Se não for
// (Number("pintura") vira NaN e o índice não existe), devolve o texto puro e
// deixa `criarCresim` validar.
function converterEmAspiracao(resposta){

    const ESCOLHA = ASPIRACOES_VALIDAS[Number(resposta) - 1];

    if (ESCOLHA){
        return ESCOLHA;
    }

    return resposta;
}

export { menuCriarCresim };
