import { useLocalStorage } from '../services/use-local-storage.js';

// Chave usada no localStorage para guardar o save.
const CHAVE = 'cresims';

// Lista única de Cresims compartilhada por todo o jogo.
export const cresims = [];

// Le os Cresims salvos e coloca no array que o jogo inteiro usa.
// Precisa dar push porque os outros arquivos importam esse mesmo array.
export function carregarCresims(pasta){

    const LOCAL_STORAGE = useLocalStorage(pasta);
    const SALVOS = LOCAL_STORAGE.getObject(CHAVE);

    // Primeira partida: não existe save ainda.
    if (SALVOS === null){
        return;
    }

    for (const cresim of SALVOS){
        cresims.push(completarCresim(cresim));
    }
}

// Grava a lista atual de Cresims no save.
export function salvarCresims(pasta){

    const LOCAL_STORAGE = useLocalStorage(pasta);

    LOCAL_STORAGE.setObject(CHAVE, cresims);
}

// Limpa a lista da sessao atual e grava a lista vazia por cima do save
export function apagarCresims(pasta){

    cresims.length = 0;

    salvarCresims(pasta);
}

//Completa o que estiver faltando para o Cresim não voltar quebrado.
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
    cresim.ocupado = false;

    return cresim;
}

// Se o valor for undefined ou null, retorna o padrao. Senao, retorna o valor.
function valorOuPadrao(valor, padrao){

    if (valor === undefined || valor === null){
        return padrao;
    }

    return valor;
}
