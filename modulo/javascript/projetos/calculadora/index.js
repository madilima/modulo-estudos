const OPERACAO_INVALIDA = "OPERACAO_INVALIDA";

export function calcular(operacao, valores) {
    let resultado = valores[0];

    switch (operacao) {
        case "soma":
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
            return OPERACAO_INVALIDA;
    }

    return resultado;
}

function main() {
    const tresMaisQuatro = calcular("soma", [3, 4]);
    console.log(tresMaisQuatro); // 7

    const cincoMenosDoisMenosUm = calcular("subtracao", [5, 2, 1]);
    console.log(cincoMenosDoisMenosUm); // 2

    const doisVezesCinco = calcular("multiplicacao", [2, 5]);
    console.log(doisVezesCinco);
    
    const dezDivididoPorDois = calcular("divisao", [10, 2]);
    console.log(dezDivididoPorDois);

    const operacaoInvalida = calcular("ma oe", [1, 2, 3]);
    console.log(operacaoInvalida); // "OPERACAO_INVALIDA"
}

main();
