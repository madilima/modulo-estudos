// Orquestra a corrida: junta as jogadas individuais (movimento.js) em rodadas
// e roda tudo até alguém cruzar a linha de chegada.
import { calcularProximaPosicao } from "./movimento.js";

// Trava de segurança: se ninguém vencer em 500 rodadas, a corrida acaba
// mesmo assim. Evita laço infinito quando todos ficam parados.
export const LIMITE_DE_RODADAS_PADRAO = 500;

/**
 * Monta o estado da largada: rodada 0 e todo mundo na casa 0.
 *
 * - posicoes: { "Dick Vigarista": 0, ... } — onde cada um está
 * - passagens: quantas vezes cada casa de bônus já foi usada
 * - movimentos: jogadas da última rodada executada
 */
export function criarEstadoInicial(corredores) {
  return {
    rodada: 0,
    // Object.fromEntries transforma pares [nome, 0] em um objeto.
    posicoes: Object.fromEntries(corredores.map(({ nome }) => [nome, 0])),
    passagens: {},
    movimentos: [],
  };
}

/**
 * Executa uma rodada inteira e devolve o estado seguinte.
 *
 * Detalhe importante: todos os corredores calculam a jogada olhando as
 * posições do INÍCIO da rodada (`posicoesIniciais`), então quem joga primeiro
 * não leva vantagem. Já o contador de `passagens` vai sendo atualizado
 * corredor a corredor, porque a ordem importa para o bônus das casas.
 */
export function executarRodada({ pista, corredores, estado }) {
  const rodada = estado.rodada + 1;
  const posicoesIniciais = estado.posicoes;

  const resultado = corredores.reduce(
    (acumulado, corredor) => {
      // Separa `passagens` (controle interno) do resto, que é o movimento
      // que será exibido na narração.
      const { passagens, ...movimento } = calcularProximaPosicao({
        corredor,
        pista,
        rodada,
        posicoes: posicoesIniciais, // fotografia do início da rodada
        passagens: acumulado.passagens, // contador atualizado pelos anteriores
      });

      return {
        posicoes: { ...acumulado.posicoes, [corredor.nome]: movimento.posicao },
        passagens,
        movimentos: [...acumulado.movimentos, movimento],
      };
    },
    {
      posicoes: posicoesIniciais,
      passagens: estado.passagens,
      movimentos: [],
    },
  );

  return { rodada, ...resultado };
}

/**
 * Descobre quem venceu a corrida.
 *
 * Vence quem alcançou ou passou o tamanho da pista; se mais de um chegou na
 * mesma rodada, ganha quem foi mais longe.
 *
 * @returns {string|null} nome do vencedor, ou null se ninguém chegou ainda
 */
export function encontrarVencedor({ pista, posicoes }) {
  // Object.entries vira uma lista de pares [nome, posicao].
  const queChegaram = Object.entries(posicoes).filter(
    ([, posicao]) => posicao >= pista.tamanho,
  );

  if (queChegaram.length === 0) {
    return null;
  }

  // reduce guarda o par com a maior posição; o [nome] extrai só o nome dele.
  const [nome] = queChegaram.reduce(
    (lider, atual) => (atual[1] > lider[1] ? atual : lider),
    queChegaram[0],
  );

  return nome;
}

/**
 * Monta o pódio: lista de { corredor, posicao } da maior para a menor posição.
 */
export function classificacao(posicoes) {
  return Object.entries(posicoes)
    .map(([corredor, posicao]) => ({ corredor, posicao }))
    .sort((a, b) => b.posicao - a.posicao);
}

/**
 * Roda a corrida do início ao fim.
 *
 * Repete rodada após rodada até aparecer um vencedor ou até estourar o
 * limite de rodadas, guardando o histórico de cada rodada no caminho.
 *
 * @returns {{vencedor: string|null, rodadas: Array, posicoes: Object, classificacao: Array}}
 * @throws {Error} quando faltam pista ou corredores
 */
export function realizarCorrida({
  pista,
  corredores,
  limiteDeRodadas = LIMITE_DE_RODADAS_PADRAO,
}) {
  // Validações de entrada antes de começar a gastar rodadas.
  if (!pista?.tamanho) {
    throw new Error("É necessário informar uma pista com tamanho");
  }

  if (!Array.isArray(corredores) || corredores.length === 0) {
    throw new Error("É necessário informar ao menos um corredor");
  }

  let estado = criarEstadoInicial(corredores);
  let vencedor = null;
  const rodadas = []; // histórico usado depois para narrar a corrida

  // Para quando alguém vence OU quando o limite de segurança é atingido.
  while (vencedor === null && estado.rodada < limiteDeRodadas) {
    estado = executarRodada({ pista, corredores, estado });

    rodadas.push({
      rodada: estado.rodada,
      movimentos: estado.movimentos,
      posicoes: estado.posicoes,
    });

    vencedor = encontrarVencedor({ pista, posicoes: estado.posicoes });
  }

  return {
    vencedor,
    rodadas,
    posicoes: estado.posicoes,
    classificacao: classificacao(estado.posicoes),
  };
}
