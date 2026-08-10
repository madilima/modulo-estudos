import { criarPokemon } from "./src/pokemon.js";
import { capturarPokemon, criarTreinador } from "./src/treinador.js";

function descreverEquipe(treinador) {
  return treinador.pokemons
    .map((pokemon) => `${pokemon.nome} (level ${pokemon.level})`)
    .join(", ");
}

function main() {
  const ash = criarTreinador("Ash", 10, criarPokemon(1));
  console.log(`${ash.nome}, ${ash.idade} anos -> ${descreverEquipe(ash)}`);

  const capturas = [4, 7, 4, 7, 4].map((id) => criarPokemon(id));

  const ashFinal = capturas.reduce((treinador, capturado) => {
    const atualizado = capturarPokemon(treinador, capturado);
    console.log(`Capturou ${capturado.nome}! -> ${descreverEquipe(atualizado)}`);
    return atualizado;
  }, ash);

  console.log(`Equipe final: ${descreverEquipe(ashFinal)}`);
}

main();
