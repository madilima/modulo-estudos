import { consumirTempo } from './tempo.js';

// Limites da barra de energia.
const energiaMaxima = 32;
const energiaMinima = 0;

// Regra de sono: cada bloco de 5s rende 4 de energia, com +2 de bônus por bloco extra.
const tempoBloco = 5000;
const ganhoPorBloco = 4;
const bonusBloco = 2;

// Soneca = dormir exatamente um bloco.
const tempoSoneca = tempoBloco;

// Valida o Cresim e o tempo antes de dormir.
function validaAtributos(cresim, tempo) {
  // Cresim precisa ser um objeto válido.
  if (typeof cresim !== 'object' || cresim === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  }

  // Tempo precisa ser número positivo.
  if (typeof tempo !== 'number' || tempo <= 0) {
    throw new Error('Tempo inválido, adicione um número maior que 0');
  }

  // Só aceita tempos fechados em blocos.
  if (tempo % tempoBloco !== 0) {
    throw new Error(`Tempo inválido, o tempo de sono deve ser múltiplo de ${tempoBloco}ms`);
  }

  // Não faz sentido dormir com energia cheia.
  if (cresim.energia >= energiaMaxima) {
    throw new Error('O Cresim já está com a energia no máximo');
  }
}

// Converte tempo dormido em energia ganha (base + bônus dos blocos seguidos).
function calcularGanhoDeEnergia(tempo) {
  const blocos = tempo / tempoBloco;
  const ganhoBase = ganhoPorBloco * blocos; // Cada bloco dá 4 de energia.
  const ganhoBonus = blocos > 1 ? bonusBloco * (blocos - 1) : 0; // O primeiro bloco não dá bônus, apenas os blocos seguintes.
  return ganhoBase + ganhoBonus;
}

// Descobre o menor tempo (em blocos) suficiente para encher a energia.
function calcularTempoParaDormirCompleto(cresim) {
  const energiaFaltante = energiaMaxima - cresim.energia;
  if (energiaFaltante <= 0) return 0;

  // Vai somando blocos até o ganho cobrir o que falta.
  let blocos = 1;
  while (calcularGanhoDeEnergia(blocos * tempoBloco) < energiaFaltante) {
    blocos++;
  }

  return blocos * tempoBloco;
}

// Mantém a energia dentro de [0, 32].
function limitarEnergia(valor) {
  return Math.min(energiaMaxima, Math.max(energiaMinima, valor));
}

// Dorme por um tempo específico: gasta o tempo do dia e soma a energia ganha.
export function dormir(cresim, tempo) {
  validaAtributos(cresim, tempo);

  consumirTempo(cresim, tempo);

  const ganho = calcularGanhoDeEnergia(tempo);
  cresim.energia = limitarEnergia(cresim.energia + ganho);

  return cresim;
}

// Soneca: dorme um único bloco.
export function tirarSoneca(cresim) {
  return dormir(cresim, tempoSoneca);
}

// Dorme o necessário para chegar na energia máxima (não faz nada se já estiver cheia).
export function dormirCompletamente(cresim) {
  const tempoNecessario = calcularTempoParaDormirCompleto(cresim);
  if (tempoNecessario === 0) return cresim;
  return dormir(cresim, tempoNecessario);
}

export { energiaMaxima, energiaMinima, calcularGanhoDeEnergia, calcularTempoParaDormirCompleto };
