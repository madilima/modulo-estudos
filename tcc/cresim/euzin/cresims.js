import { useLocalStorage } from '../services/use-local-storage.js';

const CHAVE = 'cresims';

export const cresims = []; // Array global que armazena todos os Cresims do jogo
// Le os Cresims salvos e coloca no array que o jogo inteiro usa.
// Precisa dar push porque os outros arquivos importam esse mesmo array.
export function carregarCresims(pasta){

    const LOCAL_STORAGE = useLocalStorage(pasta); // Cria uma instância do serviço de armazenamento local para a pasta especificada, permitindo acessar e manipular os dados salvos.    
    const SALVOS = LOCAL_STORAGE.getObject(CHAVE); // Obtém os Cresims salvos no armazenamento local usando a chave definida, retornando um array de objetos representando os Cresims salvos. Se não houver dados salvos, retorna null.

    if (SALVOS === null){
        return;
    } // Se não houver Cresims salvos, retorna sem fazer nada.

    for (const cresim of SALVOS){
        cresims.push(completarCresim(cresim));
    } // Coloca cada Cresim salvo no array cresims, completando os atributos que estiverem faltando para evitar que o Cresim volte quebrado.
}

export function salvarCresims(pasta){
// Grava os Cresims salvos no localStorage, sobrescrevendo o que já estava lá.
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

    cresim.dia = valorOuPadrao(cresim.dia, 0); // Se o valor de dia for undefined ou null, retorna 0. Senao, retorna o valor.
    cresim.tempoDecorridoNoDia = valorOuPadrao(cresim.tempoDecorridoNoDia, 0); // Se o valor de tempoDecorridoNoDia for undefined ou null, retorna 0. Senao, retorna o valor.
    cresim.vida = valorOuPadrao(cresim.vida, 3600000); // Se o valor de vida for undefined ou null, retorna 3600000. Senao, retorna o valor.
    cresim.cresceleons = valorOuPadrao(cresim.cresceleons, 1500); // Se o valor de cresceleons for undefined ou null, retorna 1500. Senao, retorna o valor.
    cresim.energia = valorOuPadrao(cresim.energia, 32); //  Se o valor de energia for undefined ou null, retorna 32. Senao, retorna o valor.
    cresim.pontosDeHigiene = valorOuPadrao(cresim.pontosDeHigiene, 28); // Se o valor de pontosDeHigiene for undefined ou null, retorna 28. Senao, retorna o valor.
    cresim.relacionamentos = valorOuPadrao(cresim.relacionamentos, {}); // Se o valor de relacionamentos for undefined ou null, retorna um objeto vazio. Senao, retorna o valor.
    cresim.inventario = valorOuPadrao(cresim.inventario, []); // Se o valor de inventario for undefined ou null, retorna um array vazio. Senao, retorna o valor.
    cresim.pontuacoesAspiracoes = valorOuPadrao(cresim.pontuacoesAspiracoes, {}); // Se o valor de pontuacoesAspiracoes for undefined ou null, retorna um objeto vazio. Senao, retorna o valor.
    cresim.senioridadeAspiracoes = valorOuPadrao(cresim.senioridadeAspiracoes, {}); // Se o valor de senioridadeAspiracoes for undefined ou null, retorna um objeto vazio. Senao, retorna o valor.

    // Ninguem continua ocupado depois que o jogo foi fechado.
    cresim.ocupado = false;

    return cresim;
}
// Completa o que estiver faltando para o Cresim não voltar quebrado.
// Se o valor for undefined ou null, retorna o padrao. Senao, retorna o valor.
function valorOuPadrao(valor, padrao){

    if (valor === undefined || valor === null){
        return padrao;
    }

    return valor;
}
