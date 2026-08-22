import { consumirTempo } from './tempo.js';
import requestAPIData from '../services/request/request-method.js';

// Começam vazias e são preenchidas pelo carregarInteracoes().
const INTERACOES = {};

// Busca as interações na API
async function carregarInteracoes() {
  const DADOS = await requestAPIData('/interacoes.json');

  for (const categoria in DADOS) {
    INTERACOES[categoria] = DADOS[categoria];
  }

  return INTERACOES;
}

function calcularNivelRelacionamento(pontos) {
  if (pontos < 0) return 'INIMIZADE';
  if (pontos <= 10) return 'NEUTRO';
  if (pontos <= 25) return 'AMIZADE';
  return 'AMOR';
}

function obterCategoriasDisponiveis(pontos) {
  const nivel = calcularNivelRelacionamento(pontos);

  if (nivel === 'INIMIZADE') return ['NEUTRO', 'INIMIZADE'];
  if (nivel === 'AMIZADE') return ['NEUTRO', 'AMIZADE'];
  if (nivel === 'AMOR') return ['NEUTRO', 'AMIZADE', 'AMOR'];
  return ['NEUTRO'];
}

// Quantos pontos faltam para chegar no proximo nivel de relacionamento.
// Devolve null quando o Cresim ja esta no nivel mais alto (AMOR).
function pontosParaProximoNivel(pontos) {
  const nivel = calcularNivelRelacionamento(pontos);

  if (nivel === 'INIMIZADE') return { proximo: 'NEUTRO', faltam: 0 - pontos };
  if (nivel === 'NEUTRO') return { proximo: 'AMIZADE', faltam: 11 - pontos };
  if (nivel === 'AMIZADE') return { proximo: 'AMOR', faltam: 26 - pontos };

  return null;
}

function obterPontos(cresim, nomeOutroCresim) {
  cresim.relacionamentos = cresim.relacionamentos || {};
  return cresim.relacionamentos[nomeOutroCresim] || 0;
}

function definirPontos(cresim, nomeOutroCresim, pontos) {
  cresim.relacionamentos = cresim.relacionamentos || {};
  cresim.relacionamentos[nomeOutroCresim] = pontos;
}

function buscarInteracao(categoria, idInteracao) {
  const lista = INTERACOES[categoria];

  if (!lista) {
    throw new Error('Categoria de interação inválida');
  }

  const interacao = lista.find((item) => item.id === idInteracao);

  if (!interacao) {
    throw new Error('Interação não encontrada nessa categoria');
  }

  return interacao;
}

function validarAtributos(cresimA, cresimB, categoria, idInteracao) {
  if (typeof cresimA !== 'object' || cresimA === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  } //

  if (typeof cresimB !== 'object' || cresimB === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  }

  if (cresimA === cresimB) {
    throw new Error('Um Cresim não pode interagir com ele mesmo');
  } // Verifica se os dois Cresims são diferentes, caso contrário lança um erro.

  if (typeof categoria !== 'string') {
    throw new TypeError('Categoria de interação inválida');
  } // Verifica se a categoria é uma string, caso contrário lança um erro.

  if (typeof idInteracao !== 'number') {
    throw new TypeError('Id da interação inválido');
  } // Verifica se o id da interação é um número, caso contrário lança um erro. 
}

export function interagir(cresimA, cresimB, categoria, idInteracao) {
  validarAtributos(cresimA, cresimB, categoria, idInteracao);

  const pontosAtuais = obterPontos(cresimA, cresimB.nome); // Obtém os pontos atuais de relacionamento entre os dois Cresims, caso não exista, retorna 0.
  const categoriasDisponiveis = obterCategoriasDisponiveis(pontosAtuais); // Obtém as categorias de interação disponíveis com base nos pontos atuais de relacionamento entre os dois Cresims.

  if (!categoriasDisponiveis.includes(categoria)) {
    throw new Error(`A interação de categoria "${categoria}" ainda não está disponível para esse relacionamento`);
  } // Verifica se a categoria de interação escolhida está disponível para o relacionamento atual entre os dois Cresims, caso contrário lança um erro.

  const interacao = buscarInteracao(categoria, idInteracao);

  const energiaCresimA = interacao.energia;
  const energiaCresimB = Math.ceil(interacao.energia / 2);
  const tempo = interacao.energia * 2000;

  if (cresimA.energia < energiaCresimA) {
    throw new Error(`${cresimA.nome} não tem energia suficiente para essa interação`);
  }// Verifica se o Cresim A tem energia suficiente para realizar a interação, caso contrário lança um erro.

  if (cresimB.energia < energiaCresimB) {
    throw new Error(`${cresimB.nome} não tem energia suficiente para essa interação`);
  } // Verifica se o Cresim B tem energia suficiente para realizar a interação

  // Os dois gastam o mesmo tempo, então os dois precisam ter esse tempo de vida.
  // Sem essa checagem o primeiro Cresim perderia a vida e a interação nem aconteceria.
  if (cresimA.vida < tempo) {
    throw new Error(`${cresimA.nome} não tem tempo de vida suficiente para essa interação`);
  }

  if (cresimB.vida < tempo) {
    throw new Error(`${cresimB.nome} não tem tempo de vida suficiente para essa interação`);
  }

  if (tempo > 0) {
    consumirTempo(cresimA, tempo);
    consumirTempo(cresimB, tempo);
  } // Simula o consumo de tempo para ambos os Cresims.

  cresimA.energia -= energiaCresimA;
  cresimB.energia -= energiaCresimB;
  // Atualiza a energia de ambos os Cresims após a interação, subtraindo a energia necessária para realizar a interação.

  const novosPontos = pontosAtuais + interacao.pontos; // Calcula os novos pontos de relacionamento entre os dois Cresims após a interação, somando os pontos atuais com os pontos ganhos na interação.

  definirPontos(cresimA, cresimB.nome, novosPontos); // Atualiza os pontos de relacionamento do Cresim A com o Cresim B após a interação.
  definirPontos(cresimB, cresimA.nome, novosPontos);

  return {
    interacao: interacao.interacao,
    pontos: novosPontos,
    nivel: calcularNivelRelacionamento(novosPontos),
  }; // Retorna um objeto contendo informações sobre a interação realizada, incluindo o nome da interação, os novos pontos de relacionamento e o nível de relacionamento atualizado entre os dois Cresims.
}

export { INTERACOES, carregarInteracoes, calcularNivelRelacionamento, obterCategoriasDisponiveis, pontosParaProximoNivel, 
  buscarInteracao};