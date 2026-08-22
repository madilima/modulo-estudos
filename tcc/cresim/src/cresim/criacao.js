/**
 * REQUISITO 01/02 - CRIAÇÃO DO PERSONAGEM
 *
 * Este arquivo é a "fábrica" do Cresim: recebe nome + aspiração e devolve o
 * objeto com todos os atributos zerados/cheios nos valores iniciais das regras.
 *
 * O Cresim é um objeto literal simples (não uma classe). Todas as regras do
 * jogo são funções que RECEBEM esse objeto e o modificam (energia.js,
 * higiene.js, tempo.js, relacionamentos.js...).
 *
 * Valores iniciais definidos pelas regras:
 *   vida            3.600.000ms = 60 dias de 60.000ms (1 minuto real cada)
 *   cresceleons     1500 (moeda do jogo)
 *   energia         32 (máximo)
 *   pontosDeHigiene 28 (máximo)
 */

/** As 5 aspirações/habilidades do jogo. Usada também na loja e nos menus. */
export const ASPIRACOES_VALIDAS = ['GASTRONOMIA', 'PINTURA', 'JOGOS', 'JARDINAGEM', 'MUSICA']

/**
 * Cria um novo Cresim já validado.
 *
 * @param {string} nome
 * @param {string} aspiracao - aceita minúsculo; é normalizado para maiúsculo.
 * @returns {object} o novo Cresim.
 */
function criarCresim(nome, aspiracao){

        validaAtributos(nome, aspiracao);

        return {
            nome: nome,
            aspiracao: aspiracao.toUpperCase(),

            // --- Passagem do tempo (ver cresim/tempo.js) ---
            dia: 0,                    // dia atual da vida (0 a 60)
            tempoDecorridoNoDia: 0,    // ms já gastos dentro do dia atual
            vida: 3600000,             // ms restantes de vida; chega a 0 = morreu

            // --- Recursos ---
            cresceleons: 1500,
            energia: 32,
            pontosDeHigiene: 28,

            // --- Progressão ---
            relacionamentos: {},       // { nomeDoOutroCresim: pontos }
            inventario: [],            // itens de habilidade comprados na loja
            pontuacoesAspiracoes:{},   // { GASTRONOMIA: 12, ... } pontos de treino
            senioridadeAspiracoes: {}, // { GASTRONOMIA: 'JUNIOR', ... } derivado dos pontos

            // Fica true enquanto uma ação está rolando; impede jogar em cima.
            ocupado: false
        };
}

/** Barra nome vazio/não-string e aspiração fora da lista das 5 válidas. */
function validaAtributos (nome, aspiracao ) {

    if (typeof nome !== 'string' || nome.trim() === ''){
        throw new Error('Nome passado é inválido, verifique se não existe inconsistências');
    }

    if (typeof aspiracao !== 'string'){
        throw new Error('Aspiração deve ser uma string');
    }

    // toUpperCase para o jogador poder digitar "pintura" ou "Pintura".
    if (!ASPIRACOES_VALIDAS.includes(aspiracao.toUpperCase())){
        throw new Error('Aspiração passada é inválida, verifique se não existe inconsistências');
    }
}

export default criarCresim;
