import { consumirTempo } from './tempoCresim.js';

const INTERACOES = {
  INIMIZADE: [
    { id: 1, interacao: 'Gritar', pontos: -4, energia: 2 },
    { id: 2, interacao: 'Bater', pontos: -8, energia: 4 },
    { id: 3, interacao: 'Discutir', pontos: -4, energia: 2 },
    { id: 4, interacao: 'Ridicularizar', pontos: -6, energia: 2 },
  ],
  NEUTRO: [
    { id: 1, interacao: 'Cumprimentar', pontos: 1, energia: 0 },
    { id: 2, interacao: 'Dar uma dica', pontos: 1, energia: 1 },
    { id: 3, interacao: 'Elogiar', pontos: 4, energia: 1 },
    { id: 4, interacao: 'Conversar', pontos: 2, energia: 2 },
    { id: 5, interacao: 'Piada', pontos: 2, energia: 1 },
    { id: 6, interacao: 'Criticar', pontos: -3, energia: 2 },
    { id: 7, interacao: 'Falar sobre politica', pontos: -2, energia: 2 },
    { id: 8, interacao: 'Reclamar', pontos: -2, energia: 2 },
    { id: 9, interacao: 'Ignorar', pontos: -1, energia: 0 },
  ],
  AMIZADE: [
    { id: 1, interacao: 'Abraçar', pontos: 3, energia: 1 },
    { id: 2, interacao: 'Ficar orgulhoso', pontos: 2, energia: 1 },
    { id: 3, interacao: 'Comemorar', pontos: 2, energia: 2 },
    { id: 4, interacao: 'Fazer um favor', pontos: 4, energia: 3 },
  ],
  AMOR: [
    { id: 1, interacao: 'Beijar', pontos: 3, energia: 2 },
    { id: 2, interacao: 'Fazer carinho', pontos: 1, energia: 1 },
    { id: 3, interacao: 'Abraçar romanticamente', pontos: 2, energia: 1 },
  ],
};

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
  }

  if (typeof cresimB !== 'object' || cresimB === null) {
    throw new Error('Cresim inválido, adicione um Cresim válido');
  }

  if (cresimA === cresimB) {
    throw new Error('Um Cresim não pode interagir com ele mesmo');
  }

  if (typeof categoria !== 'string') {
    throw new Error('Categoria de interação inválida');
  }

  if (typeof idInteracao !== 'number') {
    throw new Error('Id da interação inválido');
  }
}

export function interagir(cresimA, cresimB, categoria, idInteracao) {
  validarAtributos(cresimA, cresimB, categoria, idInteracao);

  const pontosAtuais = obterPontos(cresimA, cresimB.nome);
  const categoriasDisponiveis = obterCategoriasDisponiveis(pontosAtuais);

  if (!categoriasDisponiveis.includes(categoria)) {
    throw new Error(`A interação de categoria "${categoria}" ainda não está disponível para esse relacionamento`);
  }

  const interacao = buscarInteracao(categoria, idInteracao);

  const energiaCresimA = interacao.energia;
  const energiaCresimB = Math.ceil(interacao.energia / 2);
  const tempo = interacao.energia * 2000;

  if (cresimA.energia < energiaCresimA) {
    throw new Error(`${cresimA.nome} não tem energia suficiente para essa interação`);
  }

  if (cresimB.energia < energiaCresimB) {
    throw new Error(`${cresimB.nome} não tem energia suficiente para essa interação`);
  }

  if (tempo > 0) {
    consumirTempo(cresimA, tempo);
    consumirTempo(cresimB, tempo);
  }

  cresimA.energia -= energiaCresimA;
  cresimB.energia -= energiaCresimB;

  const novosPontos = pontosAtuais + interacao.pontos;

  definirPontos(cresimA, cresimB.nome, novosPontos);
  definirPontos(cresimB, cresimA.nome, novosPontos);

  return {
    interacao: interacao.interacao,
    pontos: novosPontos,
    nivel: calcularNivelRelacionamento(novosPontos),
  };
}

export { INTERACOES, calcularNivelRelacionamento, obterCategoriasDisponiveis };