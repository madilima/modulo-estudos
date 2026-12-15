// Retorno usado quando a operação pedida não existe na calculadora.
const OPERACAO_INVALIDA = "OPERACAO_INVALIDA";

/**
 * Aplica uma operação matemática sobre uma lista de valores.
 *
 * A conta sempre começa no primeiro valor e vai acumulando os demais,
 * da esquerda para a direita. Por isso funciona com 2 ou mais números:
 * calcular("subtracao", [5, 2, 1]) => (5 - 2) - 1 => 2
 *
 * @param {string} operacao "soma", "subtracao", "multiplicacao" ou "divisao"
 * @param {number[]} valores números da conta, em ordem
 * @returns {number|string} o resultado, ou "OPERACAO_INVALIDA"
 */
export function calcular(operacao, valores) {
    // O primeiro valor é o ponto de partida do acumulador.
    let resultado = valores[0];

    // Cada caso repete a mesma ideia, mudando apenas o operador usado.
    switch (operacao) {
        case "soma":
            // Começa do índice 1 porque o índice 0 já está no resultado.
            for (let i = 1; i < valores.length; i++) {
                resultado = resultado + valores[i];
            }
            break;
        case "subtracao":
            for (let i = 1; i < valores.length; i++) {
                resultado = resultado - valores[i];
            }
            break;
        case "multiplicacao":
            for (let i = 1; i < valores.length; i++) {
                resultado = resultado * valores[i];
            }
            break;
        case "divisao":
            for (let i = 1; i < valores.length; i++) {
                resultado = resultado / valores[i];
            }
            break;
        default:
            // Nome de operação desconhecido: sai antes de calcular qualquer coisa.
            return OPERACAO_INVALIDA;
    }

    return resultado;
}

/**
 * Demonstra a calculadora com um exemplo de cada operação.
 * Serve só para ver o resultado no console ao rodar o arquivo.
 */
function main() {
    const tresMaisQuatro = calcular("soma", [3, 4]);
    console.log(tresMaisQuatro); // 7

    const cincoMenosDoisMenosUm = calcular("subtracao", [5, 2, 1]);
    console.log(cincoMenosDoisMenosUm); // 2

    const doisVezesCinco = calcular("multiplicacao", [2, 5]);
    console.log(doisVezesCinco); // 10

    const dezDivididoPorDois = calcular("divisao", [10, 2]);
    console.log(dezDivididoPorDois); // 5

    const operacaoInvalida = calcular("ma oe", [1, 2, 3]);
    console.log(operacaoInvalida); // "OPERACAO_INVALIDA"
}

// Executa a demonstração assim que o arquivo é rodado com `node index.js`.
main();
