import { consumirTempo } from './tempo.js';

const energiaMaxima = 32;
const energiaMinima = 0;

const tempoBloco = 5000;
const ganhoPorBloco = 4;
const bonusBloco = 2;

const tempoSoneca = tempoBloco;

// Não retorna nada quando tudo está correto, mas lança erros caso os parâmetros não sejam válidos.
// Funções auxiliares: Faz validações e cálculos relacionados à energia e ao tempo de sono do Cresim. 
// E Lança erros caso os parâmetros não sejam válidos, garantindo que o Cresim possa dormir corretamente e recuperar energia de forma adequada.
function validaAtributos(cresim, tempo) {
  if (typeof cresim !== 'object' || cresim === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  } // Verifica se o objeto cresim é válido(não pode ser nulo, undefined, string ou número e deve ser do tipo objeto)

  if (typeof tempo !== 'number' || tempo <= 0) {
    throw new Error('Tempo inválido, adicione um número maior que 0');
  } // Verifica se o tempo é um número positivo maior que 0, caso contrário lança um erro.

  if (tempo % tempoBloco !== 0) {
    throw new Error(`Tempo inválido, o tempo de sono deve ser múltiplo de ${tempoBloco}ms`);
  } // Verifica se o tempo é múltiplo de tempoBloco(5000ms), caso contrário lança um erro.
  // Usa o operador % (resto da divisão) para garantir que tempo seja um múltiplo exato de tempoBloco.

  if (cresim.energia >= energiaMaxima) {
    throw new Error('O Cresim já está com a energia no máximo');
  } // Verifica se a energia do Cresim já está no máximo, caso esteja lança um erro.
}

// Calcula o ganho de energia com base no tempo de sono fornecido.
function calcularGanhoDeEnergia(tempo) {
  const blocos = tempo / tempoBloco;
  // Calcula o número de blocos de tempoBloco que cabem no tempo fornecido.
  const ganhoBase = ganhoPorBloco * blocos;
  // Calcula o ganho base de energia multiplicando o ganhoPorBloco pelo número de blocos.
  const ganhoBonus = blocos > 1 ? bonusBloco * (blocos - 1) : 0;
  // Calcula o ganho bônus de energia, que é aplicado apenas se houver mais de um bloco de tempoBloco.
  return ganhoBase + ganhoBonus;
  // Retorna a soma do ganho base e do ganho bônus, representando o total de energia recuperada pelo Cresim após dormir o tempo especificado.
}

// Calcula o tempo necessário para o Cresim dormir completamente e recuperar toda a energia.
function calcularTempoParaDormirCompleto(cresim) {
  const energiaFaltante = energiaMaxima - cresim.energia;
  // Calcula a quantidade de energia que falta para o Cresim atingir o máximo.
  if (energiaFaltante <= 0) return 0;
  // Se a energia faltante for menor ou igual a 0, significa que o Cresim já está com a energia no máximo, então retorna 0.

  let blocos = 1;
  while (calcularGanhoDeEnergia(blocos * tempoBloco) < energiaFaltante) {
    blocos++;
  } // Incrementa o número de blocos até que o ganho de energia seja suficiente para atingir a energia máxima.

  return blocos * tempoBloco;
  // Retorna o tempo total necessário para o Cresim dormir completamente, que é o número de blocos multiplicado pelo tempo de cada bloco.
}

function limitarEnergia(valor) {
  return Math.min(energiaMaxima, Math.max(energiaMinima, valor));
} // Limita o valor da energia entre energiaMinima e energiaMaxima, garantindo que a energia do Cresim não ultrapasse os limites definidos.

// Função principal que permite ao Cresim dormir por um determinado tempo, recuperando energia.
export function dormir(cresim, tempo) {
  validaAtributos(cresim, tempo); //Valida se os parâmetros fornecidos são válidos, lançando erros caso contrário.

  consumirTempo(cresim, tempo); // Chama a função consumirTempo para simular o tempo de sono do Cresim, reduzindo o tempo disponível para outras ações.

  const ganho = calcularGanhoDeEnergia(tempo);
  cresim.energia = limitarEnergia(cresim.energia + ganho); // Calcula o ganho de energia com base no tempo de sono e atualiza a energia do Cresim, garantindo que não ultrapasse os limites definidos.

  return cresim;
}

export function tirarSoneca(cresim) {
  return dormir(cresim, tempoSoneca);
} // Permite ao Cresim tirar uma soneca, chamando a função dormir com o tempo definido para a soneca (tempoSoneca).

export function dormirCompletamente(cresim) {
  const tempoNecessario = calcularTempoParaDormirCompleto(cresim);
  if (tempoNecessario === 0) return cresim;
  return dormir(cresim, tempoNecessario);
} // Permite ao Cresim dormir completamente, chamando a função calcularTempoParaDormirCompleto para determinar o tempo necessário para recuperar toda a energia e, em seguida, chamando a função dormir com esse tempo. Se o Cresim já estiver com a energia no máximo, retorna o próprio Cresim sem alterações.

export { energiaMaxima, energiaMinima, calcularGanhoDeEnergia, calcularTempoParaDormirCompleto };