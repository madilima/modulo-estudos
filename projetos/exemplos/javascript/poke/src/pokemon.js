import { pokemons } from "./pokemons.js";

/**
 * Procura o pokemon "de fábrica" na lista pelo seu id.
 * Retorna null quando o id não existe.
 */
export function buscarPokemonPorId(id) {
  const encontrado = pokemons.find((pokemon) => pokemon.id === id);
  return encontrado ?? null;
}

/**
 * Cria uma instância de pokemon a partir da lista.
 * A instância nasce no levelInicial e é um objeto novo,
 * então mexer nela nunca altera a lista original.
 */
export function criarPokemon(id) {
  const base = buscarPokemonPorId(id);

  if (base === null) {
    return null;
  }

  return {
    id: base.id,
    nome: base.nome,
    poderAtaque: base.poderAtaque,
    level: base.levelInicial,
    evolucao: base.evolucao,
  };
}

/**
 * Devolve um novo pokemon com 1 level a mais (o original fica intacto).
 */
export function subirLevel(pokemon) {
  return { ...pokemon, level: pokemon.level + 1 };
}

/**
 * Um pokemon evolui quando tem evolução e já alcançou o level exigido.
 */
export function podeEvoluir(pokemon) {
  if (!pokemon.evolucao) {
    return false;
  }

  return pokemon.level >= pokemon.evolucao.level;
}

/**
 * Devolve a forma evoluída do pokemon.
 * Se ele ainda não pode evoluir, devolve o próprio pokemon.
 */
export function evoluir(pokemon) {
  if (!podeEvoluir(pokemon)) {
    return pokemon;
  }

  return criarPokemon(pokemon.evolucao.id);
}
