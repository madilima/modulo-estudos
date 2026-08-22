/**
 * REQUISITO 05 - RELACIONAMENTOS
 *
 * Dois Cresims constroem um relacionamento medido em PONTOS. Os pontos sobem
 * ou descem conforme as interações escolhidas, e definem o NÍVEL:
 *
 *   pontos < 0    -> INIMIZADE
 *   0 a 10        -> NEUTRO      (nível inicial de todo mundo)
 *   11 a 25       -> AMIZADE
 *   26 ou mais    -> AMOR
 *
 * O nível desbloqueia categorias de interação, e elas acumulam:
 *   NEUTRO    -> [NEUTRO]
 *   AMIZADE   -> [NEUTRO, AMIZADE]
 *   AMOR      -> [NEUTRO, AMIZADE, AMOR]
 *   INIMIZADE -> [NEUTRO, INIMIZADE]
 *
 * Como se cai em INIMIZADE partindo do NEUTRO: a categoria NEUTRO do catálogo
 * já traz interações negativas — "Criticar" (-3), "Falar sobre politica" (-2),
 * "Reclamar" (-2), "Ignorar" (-1). Uma crítica no primeiro contato leva o
 * relacionamento a -3, e as interações hostis passam a ficar disponíveis.
 *
 * Custos de uma interação, a partir do campo `energia` que vem da API:
 *   quem inicia (A) ... paga a energia cheia
 *   quem recebe (B) ... paga metade, arredondada para cima (Math.ceil)
 *   os dois ........... gastam energia * 2000ms de tempo de vida
 *
 * O relacionamento é bidirecional: os dois Cresims guardam o mesmo número de
 * pontos um do outro, então trocar de personagem mostra o mesmo valor.
 */
import { consumirTempo } from './tempo.js';
import requestAPIData from '../services/request/request-method.js';

// Começam vazias e são preenchidas pelo carregarInteracoes().
const INTERACOES = {};

// Busca as interações na API
// Chamado uma vez no início do jogo (main.js). Preenchemos o objeto existente
// em vez de reatribuir, porque os menus importam esta mesma referência.
async function carregarInteracoes() {
  const DADOS = await requestAPIData('/interacoes.json');

  for (const categoria in DADOS) {
    INTERACOES[categoria] = DADOS[categoria];
  }

  return INTERACOES;
}

/** Traduz a pontuação para o nome do nível. */
function calcularNivelRelacionamento(pontos) {
  if (pontos < 0) return 'INIMIZADE';
  if (pontos <= 10) return 'NEUTRO';
  if (pontos <= 25) return 'AMIZADE';
  return 'AMOR';
}

/**
 * Diz quais categorias de interação estão liberadas para o nível atual.
 * NEUTRO está sempre disponível; os níveis mais altos acumulam os anteriores.
 */
function obterCategoriasDisponiveis(pontos) {
  const nivel = calcularNivelRelacionamento(pontos);

  if (nivel === 'INIMIZADE') return ['NEUTRO', 'INIMIZADE'];
  if (nivel === 'AMIZADE') return ['NEUTRO', 'AMIZADE'];
  if (nivel === 'AMOR') return ['NEUTRO', 'AMIZADE', 'AMOR'];
  return ['NEUTRO'];
}

// Quantos pontos faltam para chegar no proximo nivel de relacionamento.
// Devolve null quando o Cresim ja esta no nivel mais alto (AMOR).
// Serve só para o menu mostrar "faltam X pontos para AMIZADE".
function pontosParaProximoNivel(pontos) {
  const nivel = calcularNivelRelacionamento(pontos);

  if (nivel === 'INIMIZADE') return { proximo: 'NEUTRO', faltam: 0 - pontos };
  if (nivel === 'NEUTRO') return { proximo: 'AMIZADE', faltam: 11 - pontos };
  if (nivel === 'AMIZADE') return { proximo: 'AMOR', faltam: 26 - pontos };

  return null;
}

/** Lê os pontos que A tem com B. Se nunca interagiram, começa em 0 (NEUTRO). */
function obterPontos(cresim, nomeOutroCresim) {
  cresim.relacionamentos = cresim.relacionamentos || {};
  return cresim.relacionamentos[nomeOutroCresim] || 0;
}

function definirPontos(cresim, nomeOutroCresim, pontos) {
  cresim.relacionamentos = cresim.relacionamentos || {};
  cresim.relacionamentos[nomeOutroCresim] = pontos;
}

/** Procura uma interação pelo id dentro de uma categoria do catálogo da API. */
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

/**
 * Executa uma interação entre dois Cresims.
 *
 * Custos (derivados do campo `energia` da interação vinda da API):
 *   - quem inicia (A) paga a energia cheia;
 *   - quem recebe (B) paga metade, arredondada para cima;
 *   - os dois gastam o mesmo tempo de vida: energia * 2000ms.
 *
 * @returns {{interacao: string, pontos: number, nivel: string}} resultado para o menu exibir.
 */
export function interagir(cresimA, cresimB, categoria, idInteracao) {
  validarAtributos(cresimA, cresimB, categoria, idInteracao);

  // O nível ATUAL define o que pode ser feito agora.
  const pontosAtuais = obterPontos(cresimA, cresimB.nome);
  const categoriasDisponiveis = obterCategoriasDisponiveis(pontosAtuais);

  if (!categoriasDisponiveis.includes(categoria)) {
    throw new Error(`A interação de categoria "${categoria}" ainda não está disponível para esse relacionamento`);
  }

  const interacao = buscarInteracao(categoria, idInteracao);

  const energiaCresimA = interacao.energia;
  const energiaCresimB = Math.ceil(interacao.energia / 2);
  const tempo = interacao.energia * 2000;

  // Todas as checagens acontecem ANTES de qualquer desconto: assim, se um dos
  // dois não puder participar, nada é alterado (a interação é "tudo ou nada").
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

  // --- A partir daqui é só aplicar os efeitos ---
  // O `if (tempo > 0)` NÃO é decorativo: existem interações de energia 0 no
  // catálogo ("Cumprimentar" e "Ignorar"). Como `consumirTempo` recusa tempo
  // menor ou igual a 0, sem essa guarda essas duas interações quebrariam.
  if (tempo > 0) {
    consumirTempo(cresimA, tempo);
    consumirTempo(cresimB, tempo);
  }

  cresimA.energia -= energiaCresimA;
  cresimB.energia -= energiaCresimB;

  // `interacao.pontos` pode ser negativo (interações de INIMIZADE), então a
  // mesma linha serve tanto para melhorar quanto para piorar a relação.
  const novosPontos = pontosAtuais + interacao.pontos;

  // Grava dos dois lados para o relacionamento continuar recíproco.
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
