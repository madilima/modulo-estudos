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

// Traduz os pontos acumulados em um nível de relacionamento.
function calcularNivelRelacionamento(pontos) {
  if (pontos < 0) return 'INIMIZADE';
  if (pontos <= 10) return 'NEUTRO';
  if (pontos <= 25) return 'AMIZADE';
  return 'AMOR';
}

// Diz quais categorias de interação estão liberadas no nível atual.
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

// Lê os pontos que um Cresim tem com outro (0 se ainda não se conhecem).
function obterPontos(cresim, nomeOutroCresim) {
  cresim.relacionamentos = cresim.relacionamentos || {};
  return cresim.relacionamentos[nomeOutroCresim] || 0;
}

// Grava os pontos de um Cresim em relação a outro.
function definirPontos(cresim, nomeOutroCresim, pontos) {
  cresim.relacionamentos = cresim.relacionamentos || {};
  cresim.relacionamentos[nomeOutroCresim] = pontos;
}

// Procura uma interação pelo id dentro da categoria carregada da API.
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

// Valida os dois Cresims e os parâmetros da interação.
function validarAtributos(cresimA, cresimB, categoria, idInteracao) {
  if (typeof cresimA !== 'object' || cresimA === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  }

  if (typeof cresimB !== 'object' || cresimB === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  }

  if (cresimA === cresimB) {
    throw new Error('Um Cresim não pode interagir com ele mesmo');
  }

  if (typeof categoria !== 'string') {
    throw new TypeError('Categoria de interação inválida');
  }

  if (typeof idInteracao !== 'number') {
    throw new TypeError('Id da interação inválido');
  }
}

// Executa uma interação entre dois Cresims: cobra energia/tempo dos dois e atualiza os pontos.
export function interagir(cresimA, cresimB, categoria, idInteracao) {
  validarAtributos(cresimA, cresimB, categoria, idInteracao);

  // A categoria precisa estar liberada para o nível de relacionamento atual.
  const pontosAtuais = obterPontos(cresimA, cresimB.nome);
  const categoriasDisponiveis = obterCategoriasDisponiveis(pontosAtuais);

  if (!categoriasDisponiveis.includes(categoria)) {
    throw new Error(`A interação de categoria "${categoria}" ainda não está disponível para esse relacionamento`);
  }

  const interacao = buscarInteracao(categoria, idInteracao);

  // Quem inicia gasta a energia cheia; o outro gasta metade. O tempo é o mesmo para ambos.
  const energiaCresimA = interacao.energia;
  const energiaCresimB = Math.ceil(interacao.energia / 2);
  const tempo = interacao.energia * 2000;

  if (cresimA.energia < energiaCresimA) {
    throw new Error(`${cresimA.nome} não tem energia suficiente para essa interação`);
  }

  if (cresimB.energia < energiaCresimB) {
    throw new Error(`${cresimB.nome} não tem energia suficiente para essa interação`);
  }

  // Os dois gastam o mesmo tempo, então os dois precisam ter esse tempo de vida.
  // Sem essa checagem o primeiro Cresim perderia a vida e a interação nem aconteceria.
  if (cresimA.vida < tempo) {
    throw new Error(`${cresimA.nome} não tem tempo de vida suficiente para essa interação`);
  }

  if (cresimB.vida < tempo) {
    throw new Error(`${cresimB.nome} não tem tempo de vida suficiente para essa interação`);
  }

  // Passadas todas as checagens, cobra tempo e energia dos dois.
  if (tempo > 0) {
    consumirTempo(cresimA, tempo);
    consumirTempo(cresimB, tempo);
  }

  cresimA.energia -= energiaCresimA;
  cresimB.energia -= energiaCresimB;

  // O relacionamento é recíproco: os dois lados ficam com a mesma pontuação.
  const novosPontos = pontosAtuais + interacao.pontos;

  definirPontos(cresimA, cresimB.nome, novosPontos);
  definirPontos(cresimB, cresimA.nome, novosPontos);

  return {
    interacao: interacao.interacao,
    pontos: novosPontos,
    nivel: calcularNivelRelacionamento(novosPontos),
  };
}

export { INTERACOES, carregarInteracoes, calcularNivelRelacionamento, obterCategoriasDisponiveis, pontosParaProximoNivel,
  buscarInteracao};
