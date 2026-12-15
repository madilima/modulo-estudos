// Dados fixos compartilhados pelos testes ("fixtures").
// São cópias do que a API devolve, para os testes rodarem sempre com os
// mesmos números e sem depender da internet.
//
// O nome do arquivo termina em .tests.js (e não .test.js) de propósito:
// assim o `node --test` não tenta executá-lo como um arquivo de testes.

export const PISTAS = [
  {
    id: 1,
    nome: "Himalaia",
    tipo: "MONTANHA",
    descricao:
      "Uma montanha nevada, os corredores devem dar uma volta inteira nela, como existe muita neve eles terão dificuldade em enxergar",
    tamanho: 30,
    debuff: -2,
    posicoesBuffs: [6, 17],
  },
  {
    id: 2,
    nome: "F1",
    tipo: "CIRCUITO",
    descricao:
      "Um circuito de corrida feito para os carros mais rápidos, possui curvas muitos fechadas",
    tamanho: 20,
    debuff: -1,
    posicoesBuffs: [3, 12],
  },
  {
    id: 8,
    nome: "Submundo",
    tipo: "TREVAS",
    descricao: "Um local trevoso e quente, de onde nenhum corredor jamais retornou",
    tamanho: 36,
    debuff: -3,
    posicoesBuffs: [6, 16, 26],
  },
];

// Personagens com seus três atributos (velocidade, drift, aceleração)
// e o tipo de pista em que levam vantagem.
export const PERSONAGENS = [
  {
    id: 1,
    nome: "Dick Vigarista",
    velocidade: 5,
    drift: 2,
    aceleracao: 4,
    vantagem: "CIRCUITO",
  },
  {
    id: 6,
    nome: "Penélope Charmosa",
    velocidade: 4,
    drift: 3,
    aceleracao: 5,
    vantagem: "CIDADE",
  },
  {
    id: 10,
    nome: "Peter Perfeito",
    velocidade: 7,
    drift: 1,
    aceleracao: 2,
    vantagem: "CIRCUITO",
  },
];

// Desestruturação de array: dá um nome fácil a cada item, na ordem em que
// aparecem nas listas acima.
export const [PISTA_HIMALAIA, PISTA_F1, PISTA_SUBMUNDO] = PISTAS;
export const [DICK, PENELOPE, PETER] = PERSONAGENS;

// Variação do Himalaia com debuff -1, usada no teste de mesa feito no papel:
// é essa pista que produz os números conferidos rodada a rodada nos testes.
export const PISTA_TESTE_DE_MESA = { ...PISTA_HIMALAIA, debuff: -1 };

/**
 * Cria um fetch falso (mock) que responde sempre a mesma coisa.
 *
 * Imita só o que o código usa de uma resposta real: `ok`, `status` e `json()`.
 * Passe `{ ok: false, status: 404 }` para simular uma falha de rede.
 *
 * @param {any} corpo o que o json() vai devolver
 * @returns {Function} função no formato do fetch
 */
export function criarFetchFalso(corpo, { ok = true, status = 200 } = {}) {
  return async () => ({
    ok,
    status,
    json: async () => corpo,
  });
}
