import { criarPokemon } from "./src/pokemon.js";
import { capturarPokemon, criarTreinador } from "./src/treinador.js";

/**
 * Monta uma linha de texto com os pokemons da equipe e seus levels.
 * Ex.: "Squirtle (level 2), Cyndaquil (level 1)"
 */
function descreverEquipe(treinador) {
  return treinador.pokemons
    .map((pokemon) => `${pokemon.nome} (level ${pokemon.level})`)
    .join(", ");
}

/**
 * Simula a jornada do Ash: ele começa com o Squirtle e vai capturando
 * outros pokemons, o que faz a equipe inteira subir de level a cada captura.
 */
function main() {
  const ash = criarTreinador("Ash", 10, criarPokemon(1));
  console.log(`${ash.nome}, ${ash.idade} anos -> ${descreverEquipe(ash)}`);

  // Ids dos pokemons capturados na ordem: Cyndaquil, Bulbasaur, Cyndaquil...
  const capturas = [4, 7, 4, 7, 4].map((id) => criarPokemon(id));

  // Como capturarPokemon devolve um treinador NOVO (nunca altera o antigo),
  // usamos reduce para ir passando o treinador atualizado adiante.
  const ashFinal = capturas.reduce((treinador, capturado) => {
    const atualizado = capturarPokemon(treinador, capturado);
    console.log(`Capturou ${capturado.nome}! -> ${descreverEquipe(atualizado)}`);
    return atualizado;
  }, ash);

  // Ao final o Squirtle já subiu levels suficientes para ter evoluído.
  console.log(`Equipe final: ${descreverEquipe(ashFinal)}`);
}

// Executa a simulação assim que o arquivo é rodado com `node index.js`.
main();
