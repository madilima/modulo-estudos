/**
 * Catálogo "de fábrica" dos pokemons disponíveis no jogo.
 *
 * Cada item guarda os dados fixos de uma espécie:
 * - id: identificador único, usado para buscar o pokemon na lista
 * - nome: como ele aparece na tela
 * - poderAtaque: força de ataque daquela forma
 * - levelInicial: level em que ele nasce quando é criado/evoluído
 * - evolucao: { level, id } => a partir de qual level ele vira qual pokemon,
 *             ou null quando aquela é a forma final
 *
 * As três linhas evolutivas seguem o mesmo padrão (1 -> 5 -> 10 de level
 * e 1 -> 10 -> 100 de ataque): Squirtle, Cyndaquil e Bulbasaur.
 * Esta lista é só de leitura: quem cria cópias é o criarPokemon().
 */
export const pokemons = [
  // Linha evolutiva da água: Squirtle -> Wartortle -> Blastoise
  {
    id: 1,
    nome: "Squirtle",
    poderAtaque: 1,
    levelInicial: 1,
    evolucao: {
      level: 5,
      id: 2,
    },
  },
  {
    id: 2,
    nome: "Wartortle",
    poderAtaque: 10,
    levelInicial: 5,
    evolucao: {
      level: 10,
      id: 3,
    },
  },
  {
    id: 3,
    nome: "Blastoise",
    poderAtaque: 100,
    levelInicial: 10,
    evolucao: null, // forma final: não evolui mais
  },
  // Linha evolutiva do fogo: Cyndaquil -> Quilava -> Thyphlosion
  {
    id: 4,
    nome: "Cyndaquil",
    poderAtaque: 1,
    levelInicial: 1,
    evolucao: {
      level: 5,
      id: 5,
    },
  },
  {
    id: 5,
    nome: "Quilava",
    poderAtaque: 10,
    levelInicial: 5,
    evolucao: {
      level: 10,
      id: 6,
    },
  },
  {
    id: 6,
    nome: "Thyphlosion",
    poderAtaque: 100,
    levelInicial: 10,
    evolucao: null, // forma final: não evolui mais
  },
  // Linha evolutiva da planta: Bulbasaur -> Ivysaur -> Venusaur
  {
    id: 7,
    nome: "Bulbasaur",
    poderAtaque: 1,
    levelInicial: 1,
    evolucao: {
      level: 5,
      id: 8,
    },
  },
  {
    id: 8,
    nome: "Ivysaur",
    poderAtaque: 10,
    levelInicial: 5,
    evolucao: {
      level: 10,
      id: 9,
    },
  },
  {
    id: 9,
    nome: "Venusaur",
    poderAtaque: 100,
    levelInicial: 10,
    evolucao: null, // forma final: não evolui mais
  },
];
