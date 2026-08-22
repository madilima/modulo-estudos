/**
 * REQUISITO 04 - TRABALHO (como o Cresim ganha Cresceleons)
 *
 * Trabalhar é a ação mais completa do jogo: gasta energia, higiene e tempo de
 * vida, e devolve dinheiro. O valor recebido depende de TRÊS fatores:
 *
 *   1. NÍVEL DE HABILIDADE  - JUNIOR/PLENO/SENIOR na categoria do emprego,
 *                             calculado pelos pontos de treino. Define o
 *                             salário-base (vem da API, em /empregos.json).
 *   2. ENERGIA INICIAL      - define quanto tempo ele aguenta trabalhar e
 *                             quanto do salário diário ele chega a receber.
 *   3. HIGIENE              - se terminar o expediente com menos de 4 pontos,
 *                             leva 10% de desconto no total.
 *
 * NÚMEROS-CHAVE DA JORNADA:
 *   jornada completa .......... 20.000ms
 *   energia gasta na completa .. 10 pontos (1 ponto a cada 2.000ms)
 *   reserva intocável .......... 2 pontos (ele nunca zera a energia trabalhando)
 *   faixa de cansaço ........... abaixo de 5 pontos de energia -> paga 90%
 */
import { estaVivo } from '../cresim/estado.js';
import { consumirTempo } from '../cresim/tempo.js';
import requestAPIData from '../services/request/request-method.js';

/**
 * Ação de trabalhar: monta a jornada, cobra os custos e credita o salário.
 *
 * @param {object} cresim
 * @param {string} categoria - a área do emprego, ex.: 'GASTRONOMIA'.
 * @returns {Promise<{emprego: string, nivel: string, tempo: number, salario: number}>}
 */
export async function trabalhar(cresim, categoria){

    // Adicionar validacões de parametros posteriormente (Possivel mudança em análise)

    // Toda a matemática usa a energia do INÍCIO do expediente, por isso ela é
    // guardada antes de qualquer desconto.
    const energiaInicial = cresim.energia

    if (!estaVivo(cresim)) {
        throw new Error('O Cresim não tem mais tempo de vida');
    }

    // Com 4 ou menos ele não sai da reserva: não vale a pena trabalhar.
    if (energiaInicial <= 4) {
        throw new Error('Energia insuficiente para trabalhar');
    }

    // --- 1. Descobre o emprego e o salário-base pelo nível de habilidade ---
    const empregos =  await requestAPIData('/empregos.json');
    const empregoEncontrado = encontrarEmpregoPorCategoria(empregos, categoria);

    if (!empregoEncontrado) {
        throw new Error('Emprego não encontrado para essa categoria');
    }

    const nivelDeHabilidade = calcularNivelHabilidade(cresim, categoria);
    const salarioPorHabilidade = descobrirSalarioPorHabilidade(nivelDeHabilidade, empregoEncontrado);

    // --- 2. Calcula a duração da jornada a partir da energia ---
    const tempoDeTrabalho =  calcularTempoDeTrabalho(energiaInicial);

    if (cresim.vida < tempoDeTrabalho) {
        throw new Error('Tempo de vida insuficiente para uma jornada de trabalho');
    }

    // --- 3. Calcula o salário e aplica os descontos ---
    const salarioAReceber = calcularSalarioTrabalho(energiaInicial, salarioPorHabilidade.valor);

    const energiaDisponivelParaGastar = calcularEnergiaGasta(tempoDeTrabalho);
    const higieneFinal = calcularHigieneFinal(cresim.pontosDeHigiene);

    const salarioFinal = aplicarDescontoHigiene(salarioAReceber, higieneFinal);

    // --- 4. Aplica tudo no Cresim ---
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

/** Acha na lista da API o emprego daquela categoria/habilidade. */
export function encontrarEmpregoPorCategoria(empregos, categoria){
     return empregos.find((emprego) => { return emprego.categoria === categoria });
}

/**
 * Traduz os pontos de treino da categoria em nível profissional.
 * Mesmas faixas usadas em `cresim/evolucaoDeHabilidades.js`.
 * Sem nenhum treino na área, o Cresim trabalha como JUNIOR.
 */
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

/** Dentro do emprego, pega a faixa salarial correspondente ao nível. */
export function descobrirSalarioPorHabilidade(nivel, empregoEncontrando){
       return empregoEncontrando.salario.find((salario) => { return salario.nivel === nivel });
}

/**
 * Quanto tempo ele consegue trabalhar com a energia que tem.
 *
 * Ele nunca gasta os 2 últimos pontos (reserva), e cada ponto vale 2.000ms.
 *   energia >= 12 -> jornada cheia de 20.000ms (10 pontos utilizáveis)
 *   energia 5..11 -> (energia - 2) * 2.000ms, uma jornada parcial
 */
export function calcularTempoDeTrabalho(energiaAtual){
    const energiaMinima = 2;
    const jornadaTrabalhoCompleta = 20000;
    const energiaConsumidaJornadaCompleta = 10;

    if (energiaAtual <= 4) {
        throw new Error('Energia insuficiente para trabalhar');
    }

    if (energiaAtual >= 12) {
        return jornadaTrabalhoCompleta;
    }

    const msParaCadaPontoDeEnergia = jornadaTrabalhoCompleta / energiaConsumidaJornadaCompleta;
    const pontosEnergiaParaGastar = energiaAtual - energiaMinima;

    return pontosEnergiaParaGastar * msParaCadaPontoDeEnergia;
}

/**
 * Calcula o salário proporcional à energia gasta, aplicando a regra do cansaço.
 *
 * O salário é pago POR PONTO DE ENERGIA: cada ponto vale 1/10 do salário diário.
 * Pontos gastos abaixo da faixa de 5 são "trabalho cansado" e valem só 90%.
 *
 * Exemplos (salário diário = 100, então 10 por ponto):
 *   energia 32 -> 10 pontos normais                      = 100
 *   energia  8 -> 3 normais (8→5) + 3 cansados (5→2)     = 30 + 27 = 57
 *   energia  5 -> 0 normais + 3 cansados                 = 27
 */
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

    // Por padrão (energia alta) o expediente inteiro é pago cheio.
    let energiaNormal = energiaDisponivelParaGastar;
    let energiaCansada = 0;

    // Se energiaInicial iniciar com 10, cai na regra do cansaço
    if (energiaInicial <= 10){

        // Tudo que for trabalhado abaixo de 5 pontos de energia recebe 10% de desconto
        if (energiaInicial > energiaLimiteCansaco) {
            energiaNormal = energiaInicial- energiaLimiteCansaco; // sempre será da energiainicial até limite cansaço (5) como valores normais
            energiaCansada = energiaLimiteCansaco - energiaMinima; // e a cansada sempre será de 5 até o energiaMinima (2)
        } else {
            // Começou já dentro da faixa de cansaço: tudo é pago com desconto.
            energiaNormal = 0;
            energiaCansada = energiaDisponivelParaGastar;
        }
    }

    const salarioNormal = energiaNormal * salarioPorPontoDeEnergiaGasto;
    const salarioCansado = energiaCansada * salarioPorPontoDeEnergiaGasto * percentualSalarioMantidoComCansaco; // -> 10% de desconto aplicado aqui, mantendo 90% do salario!

    return salarioNormal + salarioCansado;

}

/** Converte a duração da jornada de volta em pontos de energia (1 ponto = 2.000ms). */
function calcularEnergiaGasta(tempo){
    return tempo / 2000;
}

/** Todo expediente suja 4 pontos de higiene, sem deixar negativar. */
function calcularHigieneFinal(higiene) {
    const higieneFinal = higiene - 4;

    if (higieneFinal < 0) {
        return 0;
    }

    return higieneFinal
}

/**
 * Penalidade por trabalhar sujo: terminar o dia com menos de 4 pontos de
 * higiene corta 10% do salário. É um desconto sobre o total, aplicado depois
 * da regra do cansaço (os dois podem se acumular).
 */
function aplicarDescontoHigiene(salario, higieneFinal){
    if (higieneFinal < 4) {
        return salario * 0.9;
    }

    return salario;
}
