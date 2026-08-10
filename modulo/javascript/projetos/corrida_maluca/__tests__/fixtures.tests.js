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

export const [PISTA_HIMALAIA, PISTA_F1, PISTA_SUBMUNDO] = PISTAS;
export const [DICK, PENELOPE, PETER] = PERSONAGENS;

export const PISTA_TESTE_DE_MESA = { ...PISTA_HIMALAIA, debuff: -1 };

export function criarFetchFalso(corpo, { ok = true, status = 200 } = {}) {
  return async () => ({
    ok,
    status,
    json: async () => corpo,
  });
}
