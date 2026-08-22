/**
 * CAMADA: VALIDAÇÃO COMPARTILHADA
 *
 * Guarda simples usada pelas regras que mexem em higiene/habilidades.
 * Além de conferir que veio um objeto, checa `pontosDeHigiene` como uma
 * "assinatura" barata de que o objeto realmente é um Cresim, e não qualquer
 * objeto solto (ex.: `{}` ou um array).
 */
export function validaCresim(cresim){
    if (!cresim|| typeof cresim !== 'object'|| typeof cresim.pontosDeHigiene !== 'number'){
        throw new Error("Cresim invalido")
    }
}
