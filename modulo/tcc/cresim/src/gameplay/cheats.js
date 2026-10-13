import {adicionarPontosDeHigiene} from "../cresim/higiene.js";

// Mapa de código de cheat -> efeito aplicado no Cresim.
const cheats =  {
    SORTENAVIDA:(cresim) => cresim.cresceleons += 1000,                              // +1000 de dinheiro
    DEITADONAREDE: (cresim) => cresim.energia = Math.min(cresim.energia + 10, 32),   // +10 de energia (até o máximo)
    DESODORANTE: (cresim) => adicionarPontosDeHigiene(cresim,15),                    // +15 de higiene
    WHEYPROTEIN: (cresim) => cresim.vida = Math.min(cresim.vida + 100000, 3600000),  // +100s de vida (até o máximo)
    SINUSITE: (cresim) => cresim.vida = 0,                                           // mata o Cresim na hora
    // Dá +5 de relacionamento entre o Cresim e todos os outros do jogo.
    TERAPIA: (cresim, cresims) => {
        cresims.forEach((outroCresim)=>{
            if(cresim === outroCresim) return

            cresim.relacionamentos[outroCresim.nome] = (cresim.relacionamentos[outroCresim.nome] || 0) + 5
            outroCresim.relacionamentos[cresim.nome] = (outroCresim.relacionamentos[cresim.nome] || 0) + 5
        })
    }
}

// Aplica o cheat se o código existir. Retorna false quando o comando não é um cheat.
export function executarCheat(cresim, comando, cresims){
    if(!cresim){
        return
    }
    const acao = cheats[comando]
    if(!acao){
        return false
    }
    acao(cresim, cresims)
    return true
}


// Normaliza o texto digitado (sem espaços, em maiúsculas) e tenta executá-lo como cheat.
export function interpretarComando(comando, cresim, cresims){
    if(!comando || typeof comando !== 'string') return

    const comandoFormatado = comando.trim().toUpperCase();

    executarCheat(cresim, comandoFormatado, cresims);
}

