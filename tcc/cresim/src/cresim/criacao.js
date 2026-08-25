// Lista fechada de aspirações que um Cresim pode ter.
export const ASPIRACOES_VALIDAS = ['GASTRONOMIA', 'PINTURA', 'JOGOS', 'JARDINAGEM', 'MUSICA']

// Cria um novo Cresim já com todos os atributos iniciais do jogo.
function criarCresim(nome, aspiracao){

        // Barra a criação se nome ou aspiração forem inválidos.
        validaAtributos(nome, aspiracao);

        return {
            nome: nome,
            aspiracao: aspiracao.toUpperCase(),
            dia: 0,                      // dia atual da vida do Cresim
            tempoDecorridoNoDia: 0,      // ms já gastos no dia corrente
            vida: 3600000,               // tempo de vida restante em ms (1 hora)
            cresceleons: 1500,           // dinheiro do jogo
            energia: 32,                 // começa com energia cheia
            pontosDeHigiene: 28,         // começa com higiene cheia
            relacionamentos: {},         // nome do outro Cresim -> pontos de amizade
            inventario: [],              // itens comprados
            pontuacoesAspiracoes:{},     // pontos de treino por aspiração
            senioridadeAspiracoes: {},   // nível (júnior/pleno/sênior) por aspiração
            ocupado: false               // true enquanto executa uma ação
        };
}

// Valida os dados informados na criação e lança erro na primeira inconsistência.
function validaAtributos (nome, aspiracao ) {

    // Nome precisa ser texto não vazio.
    if (typeof nome !== 'string' || nome.trim() === ''){
        throw new Error('Nome passado é inválido, verifique se não existe inconsistências');
    }

    // Aspiração precisa ser texto antes de comparar com a lista.
    if (typeof aspiracao !== 'string'){
        throw new TypeError('Aspiração deve ser uma string');
    }

    // Aspiração precisa estar entre as permitidas (comparação sem diferenciar maiúsculas).
    if (!ASPIRACOES_VALIDAS.includes(aspiracao.toUpperCase())){
        throw new Error('Aspiração passada é inválida, verifique se não existe inconsistências');
    }
}

export default criarCresim;
