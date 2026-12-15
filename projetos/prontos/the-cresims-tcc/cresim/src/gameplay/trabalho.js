import { estaVivo } from '../cresim/estado.js';
import { consumirTempo } from '../cresim/tempo.js';
import requestAPIData from '../services/request/request-method.js';

// Faz o Cresim trabalhar em uma categoria: gasta energia/higiene/tempo e paga o salário.
export async function trabalhar(cresim, categoria){

    // Adicionar validacões de parametros posteriormente (Possivel mudança em análise)

    const energiaInicial = cresim.energia

    if (!estaVivo(cresim)) {
        throw new Error('O Cresim não tem mais tempo de vida');
    }

    // Abaixo de 4 de energia não dá para trabalhar (o mínimo reservado é 2).
    if (energiaInicial <= 4) {
        throw new Error('Energia insuficiente para trabalhar');
    }

    // Busca a lista de empregos na API e seleciona o da categoria pedida.
    const empregos =  await requestAPIData('/empregos.json');
    const empregoEncontrado = encontrarEmpregoPorCategoria(empregos, categoria);

    if (!empregoEncontrado) {
        throw new Error('Emprego não encontrado para essa categoria');
    }

    // O salário depende do nível de habilidade do Cresim naquela categoria.
    const nivelDeHabilidade = calcularNivelHabilidade(cresim, categoria);
    const salarioPorHabilidade = descobrirSalarioPorHabilidade(nivelDeHabilidade, empregoEncontrado);

    // A jornada é proporcional à energia disponível.
    const tempoDeTrabalho =  calcularTempoDeTrabalho(energiaInicial);

    if (cresim.vida < tempoDeTrabalho) {
        throw new Error('Tempo de vida insuficiente para uma jornada de trabalho');
    }

    const salarioAReceber = calcularSalarioTrabalho(energiaInicial, salarioPorHabilidade.valor);

    // Custos da jornada: energia proporcional ao tempo e 4 pontos de higiene.
    const energiaDisponivelParaGastar = calcularEnergiaGasta(tempoDeTrabalho);
    const higieneFinal = calcularHigieneFinal(cresim.pontosDeHigiene);

    // Trabalhar sujo tira 10% do salário.
    const salarioFinal = aplicarDescontoHigiene(salarioAReceber, higieneFinal);

    // Aplica tudo no Cresim.
    cresim.energia -= energiaDisponivelParaGastar;
    cresim.pontosDeHigiene = higieneFinal;
    cresim.cresceleons += salarioFinal;

    consumirTempo(cresim, tempoDeTrabalho);

    // Para usar no MENU (possibilidade de mudanca)
    return {
        emprego: empregoEncontrado.cargo,
        nivel: nivelDeHabilidade,
        tempo: tempoDeTrabalho,
        salario: salarioFinal
    }
}

// Procura o emprego correspondente à categoria dentro da lista da API.
export function encontrarEmpregoPorCategoria(empregos, categoria){
     return empregos.find((emprego) => { return emprego.categoria === categoria });
}

// Converte os pontos de treino da categoria em nível de carreira.
function calcularNivelHabilidade(cresim, categoria) {
    const pontos = cresim.pontuacoesAspiracoes[categoria] || 0;

    if (pontos <= 16){
        return 'JUNIOR';
    }

    if (pontos <= 26){
        return 'PLENO';
    }

    return 'SENIOR';
}

// Pega a faixa salarial do emprego correspondente ao nível.
export function descobrirSalarioPorHabilidade(nivel, empregoEncontrando){
       return empregoEncontrando.salario.find((salario) => { return salario.nivel === nivel });
}

// Calcula a duração da jornada a partir da energia disponível (teto de 20s).
export function calcularTempoDeTrabalho(energiaAtual){
    const energiaMinima = 2;
    const jornadaTrabalhoCompleta = 20000;
    const energiaConsumidaJornadaCompleta = 10;

    if (energiaAtual <= 4) {
        throw new Error('Energia insuficiente para trabalhar');
    }

    // Com 12+ de energia dá para cumprir a jornada inteira.
    if (energiaAtual >= 12) {
        return jornadaTrabalhoCompleta;
    }

    // Senão, trabalha proporcionalmente à energia acima do mínimo reservado.
    const msParaCadaPontoDeEnergia = jornadaTrabalhoCompleta / energiaConsumidaJornadaCompleta;
    const pontosEnergiaParaGastar = energiaAtual - energiaMinima;

    return pontosEnergiaParaGastar * msParaCadaPontoDeEnergia;
}

// Calcula o salário: parte normal + parte cansada (com desconto de 10%).
export function calcularSalarioTrabalho(energiaInicial, salarioDiario){
    const energiaMinima = 2;
    const energiaLimiteCansaco = 5;
    const energiaConsumidaJornadaCompleta = 10;
    const percentualSalarioMantidoComCansaco = 0.9;

    // A jornada completa gasta no máximo 10 pontos, então o salário não passa do diário.
    let energiaDisponivelParaGastar = energiaInicial - energiaMinima;

    if (energiaDisponivelParaGastar > energiaConsumidaJornadaCompleta) {
        energiaDisponivelParaGastar = energiaConsumidaJornadaCompleta;
    }
    const salarioPorPontoDeEnergiaGasto = salarioDiario / energiaConsumidaJornadaCompleta;

    // Por padrão toda a energia é paga como hora normal.
    let energiaNormal = energiaDisponivelParaGastar;
    let energiaCansada = 0;

    // Se energiaInicial iniciar com 10, cai na regra do cansaço
    if (energiaInicial <= 10){

        // Tudo que for trabalhado abaixo de 5 pontos de energia recebe 10% de desconto
        if (energiaInicial > energiaLimiteCansaco) {
            energiaNormal = energiaInicial- energiaLimiteCansaco; // sempre será da energiainicial até limite cansaço (5) como valores normais
            energiaCansada = energiaLimiteCansaco - energiaMinima; // e a cansada sempre será de 5 até o energiaMinima (2)
        } else {
            // Já começou cansado: tudo entra com desconto.
            energiaNormal = 0;
            energiaCansada = energiaDisponivelParaGastar;
        }
    }

    const salarioNormal = energiaNormal * salarioPorPontoDeEnergiaGasto;
    const salarioCansado = energiaCansada * salarioPorPontoDeEnergiaGasto * percentualSalarioMantidoComCansaco; // -> 10% de desconto aplicado aqui, mantendo 90% do salario!

    return salarioNormal + salarioCansado;

}

// Cada 2000ms de trabalho custam 1 ponto de energia.
function calcularEnergiaGasta(tempo){
    return tempo / 2000;
}

// Todo turno de trabalho tira 4 de higiene, sem passar de zero.
function calcularHigieneFinal(higiene) {
    const higieneFinal = higiene - 4;

    if (higieneFinal < 0) {
        return 0;
    }

    return higieneFinal
}

// Terminar o dia com higiene baixa custa 10% do salário.
function aplicarDescontoHigiene(salario, higieneFinal){
    if (higieneFinal < 4) {
        return salario * 0.9;
    }

    return salario;
}
