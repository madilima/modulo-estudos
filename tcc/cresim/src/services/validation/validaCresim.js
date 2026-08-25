// Checagem básica usada pelas regras de negócio: precisa ser um objeto com higiene numérica.
export function validaCresim(cresim){
    if (!cresim|| typeof cresim !== 'object'|| typeof cresim.pontosDeHigiene !== 'number'){
        throw new Error("Cresim invalido")
    }
}
