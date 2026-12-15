import { evoluir, subirLevel } from "./pokemon.js";

/**
 * Cria um treinador com nome, idade e o pokemon inicial já na equipe.
 */
export function criarTreinador(nome, idade, pokemonInicial) {
  return {
    nome,
    idade,
    pokemons: [pokemonInicial],
  };
}

/**
 * A cada captura:
 *   1. todos os pokemons da equipe sobem 1 level;
 *   2. os que atingiram o level necessário evoluem;
 *   3. o pokemon capturado entra na equipe (no level dele, sem subir).
 *
 * Retorna um NOVO treinador — o original não é alterado.
 */
export function capturarPokemon(treinador, pokemonCapturado) {
  const equipeAtualizada = treinador.pokemons.map(subirLevel).map(evoluir);

  return {
    ...treinador,
    pokemons: [...equipeAtualizada, pokemonCapturado],
  };
}
