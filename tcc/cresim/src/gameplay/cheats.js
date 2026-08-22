/**
 * REQUISITO - CHEATS
 *
 * Códigos secretos que o jogador digita em QUALQUER pergunta do jogo (quem
 * detecta é o `menu/perguntar.js`, antes de tratar a resposta normal).
 *
 * Tabela de cheats:
 *   SORTENAVIDA    +1000 Cresceleons
 *   DEITADONAREDE  +10 de energia   (teto 32)
 *   DESODORANTE    +15 de higiene   (teto 28)
 *   WHEYPROTEIN    +100.000ms de vida (teto 3.600.000)
 *   SINUSITE       zera a vida — mata o Cresim na hora
 *   TERAPIA        +5 de relacionamento com todos os outros Cresims
 *
 * Os cheats são a única parte do jogo que altera atributos SEM gastar tempo
 * de vida — por isso não passam pelo `executarAcao`.
 */

/**
 * Aplica o efeito de um cheat já validado.
 *
 * @param {object} cresim - o Cresim selecionado no momento.
 * @param {string} comando - já em MAIÚSCULO.
 * @param {Array} cresims - lista completa; usada só pelo TERAPIA.
 */
export function executarCheat(cresim, comando, cresims){

    // Sem Cresim selecionado não há em quem aplicar o efeito.
    if (!cresim){
        return;
    }

    if (comando === 'SORTENAVIDA'){
        cresim.cresceleons += 1000;
        return
    }

    // O ternário aqui funciona como um "não passar do teto":
    // se estourar o máximo, crava no máximo; senão, soma normal.
    if (comando === 'DEITADONAREDE'){
        cresim.energia + 10 > 32 ? cresim.energia = 32 : cresim.energia += 10;
        return
    }

    if (comando === 'DESODORANTE'){
        cresim.pontosDeHigiene + 15 > 28 ? cresim.pontosDeHigiene = 28 : cresim.pontosDeHigiene += 15;
        return
    }

    if (comando === 'WHEYPROTEIN'){
        cresim.vida + 100000 > 3600000 ? cresim.vida = 3600000 : cresim.vida += 100000;
        return
    }

    // Cheat "negativo": mata o Cresim instantaneamente.
    if (comando === 'SINUSITE'){
        cresim.vida = 0;
        return
    }

    if (comando === 'TERAPIA'){

        cresims.forEach((outroCresim) => {

            // Ninguém tem relacionamento consigo mesmo.
            if (outroCresim === cresim) {
                return
            }

            const pontosAtuais = cresim.relacionamentos[outroCresim.nome] || 0;

            // Grava dos dois lados para manter o relacionamento recíproco,
            // igual faz a interação normal em cresim/relacionamentos.js.
            cresim.relacionamentos[outroCresim.nome] = pontosAtuais + 5;
            outroCresim.relacionamentos[cresim.nome] = pontosAtuais + 5;
        });
    }

}

/**
 * Porta de entrada dos cheats: normaliza o texto digitado e só executa se for
 * um comando conhecido. Texto qualquer é ignorado em silêncio.
 */
export function interpretarComando(comando, cresim, cresims){
    const comandosValidos = [ 'SORTENAVIDA', 'DEITADONAREDE', 'TERAPIA', 'DESODORANTE', 'WHEYPROTEIN', 'SINUSITE' ];

    const comandoFormatado = comando.toUpperCase();

    if (!comandosValidos.includes(comandoFormatado)){
        return;
    }

    executarCheat(cresim, comandoFormatado, cresims);
}
