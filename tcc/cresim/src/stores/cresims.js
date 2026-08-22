/**
 * PERSISTÊNCIA DE DADOS + STORE (estado global do jogo)
 *
 * Salvar o jogo não estava no escopo: é um acréscimo do grupo. Sem isso,
 * fechar o terminal perderia os 60 dias do Cresim.
 *
 * Aqui vive a lista de todos os Cresims da partida. É a fonte da verdade:
 * menus, cheats e gerenciadores importam este mesmo array. Como todo mundo
 * importa a mesma referência, ela nunca pode ser trocada (`cresims = []`
 * quebraria os outros arquivos). Por isso usamos `push()` para adicionar e
 * `length = 0` para limpar.
 *
 * Ciclo de vida do save:
 *   main.js                -> carregarCresims()  lê o disco ao abrir o jogo
 *   executarAcao.js        -> salvarCresims()    grava duas vezes por ação:
 *                             antes da espera (protege o progresso se o jogo
 *                             for fechado no meio) e depois dela (para gravar
 *                             o `ocupado: false`)
 *   menuApagarJogoSalvo.js -> apagarCresims()    zera a lista e o arquivo
 *
 * Três problemas que este arquivo resolve:
 *   1. JSON não guarda referência. Ao recarregar, cada Cresim vira um objeto
 *      novo. Por isso o relacionamento é gravado como { nome: pontos } dos
 *      dois lados, e não como um ponteiro para o outro Cresim — se fosse
 *      ponteiro, o JSON.stringify entraria em referência circular.
 *   2. Save antigo sem campos novos: `completarCresim()` preenche os buracos.
 *   3. Jogo fechado durante uma ação: o `ocupado` volta como false, senão o
 *      personagem ficaria travado para sempre.
 */
import { useLocalStorage } from '../services/use-local-storage.js';

// Nome do "arquivo/chave" dentro da pasta db.
const CHAVE = 'cresims';

export const cresims = [];

// Le os Cresims salvos e coloca no array que o jogo todo usa.
// Precisa dar push porque os outros arquivos importam esse mesmo array.
export function carregarCresims(pasta){

    const LOCAL_STORAGE = useLocalStorage(pasta);
    const SALVOS = LOCAL_STORAGE.getObject(CHAVE);

    // Primeira vez jogando: não existe save ainda, começa com a lista vazia.
    if (SALVOS === null){
        return;
    }

    for (const cresim of SALVOS){
        cresims.push(completarCresim(cresim));
    }
}

/** Grava a lista atual por cima do save. Chamado depois de cada ação. */
export function salvarCresims(pasta){

    const LOCAL_STORAGE = useLocalStorage(pasta);

    LOCAL_STORAGE.setObject(CHAVE, cresims);
}

// Limpa a lista da sessao atual e grava a lista vazia por cima do save
export function apagarCresims(pasta){

    cresims.length = 0;

    salvarCresims(pasta);
}

//Completa o que estiver faltando para o Cresim nao voltar todo quebrado.
// Serve como "migração" de saves antigos: se um save foi feito antes de o
// inventário existir, por exemplo, ele volta com inventário vazio em vez de
// `undefined` (que quebraria `cresim.inventario.length`).
export function completarCresim(cresim){

    cresim.dia = valorOuPadrao(cresim.dia, 0);
    cresim.tempoDecorridoNoDia = valorOuPadrao(cresim.tempoDecorridoNoDia, 0);
    cresim.vida = valorOuPadrao(cresim.vida, 3600000);
    cresim.cresceleons = valorOuPadrao(cresim.cresceleons, 1500);
    cresim.energia = valorOuPadrao(cresim.energia, 32);
    cresim.pontosDeHigiene = valorOuPadrao(cresim.pontosDeHigiene, 28);
    cresim.relacionamentos = valorOuPadrao(cresim.relacionamentos, {});
    cresim.inventario = valorOuPadrao(cresim.inventario, []);
    cresim.pontuacoesAspiracoes = valorOuPadrao(cresim.pontuacoesAspiracoes, {});
    cresim.senioridadeAspiracoes = valorOuPadrao(cresim.senioridadeAspiracoes, {});

    // Ninguem continua ocupado depois que o jogo foi fechado.
    // (Se o jogo fechasse no meio de uma ação, o Cresim ficaria travado para sempre.)
    cresim.ocupado = false;

    return cresim;
}

// Se o valor for undefined ou null, retorna o padrao. Senao, retorna o valor.
// Obs.: não dá para usar `||` aqui, porque 0 é um valor legítimo
// (energia 0, vida 0) e seria substituído pelo padrão por engano.
function valorOuPadrao(valor, padrao){

    if (valor === undefined || valor === null){
        return padrao;
    }

    return valor;
}
