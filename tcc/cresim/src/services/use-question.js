/**
 * CAMADA: SERVIÇO DE ENTRADA (teclado)
 *
 * Este arquivo é o único ponto do projeto que lê o que o jogador digita.
 * Todo o resto do jogo pergunta as coisas através daqui (via `perguntar.js`).
 *
 * O `readline` do Node é baseado em callback (avisa depois que o usuário
 * apertou Enter). Como o jogo inteiro usa async/await, envolvemos o readline
 * em uma Promise para poder escrever `const resposta = await useQuestion(...)`.
 */
import readline from 'readline'

/**
 * Mostra uma pergunta no terminal e espera o jogador responder.
 *
 * @param {string} str - texto da pergunta exibido na tela.
 * @returns {Promise<string>} a linha digitada pelo jogador.
 */
export const useQuestion = (str) => new Promise(
    resolve =>{
        // Cria um "canal" de leitura entre o teclado (stdin) e a tela (stdout).
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            terminal: false
        })
        // Só resolvemos a Promise quando o jogador apertar Enter.
        rl.question(`${str}\n`, (result) =>{
            rl.close() // fecha o canal para não vazar recurso a cada pergunta
            resolve(result)
        })
    }
)
