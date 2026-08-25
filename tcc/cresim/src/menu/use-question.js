import readline from 'node:readline'

// Lê uma linha do terminal e devolve como Promise.
export const useQuestion = (str) => new Promise(
    resolve =>{
        // Interface nova a cada pergunta, fechada logo depois de responder.
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
            terminal: false
        })
        rl.question(`${str} `, (result) =>{
            rl.close()
            resolve(result)
        })
    }
)
