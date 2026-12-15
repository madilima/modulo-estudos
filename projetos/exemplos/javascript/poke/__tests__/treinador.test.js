import { test } from "node:test";
import assert from "node:assert/strict";

import { criarPokemon } from "../src/pokemon.js";
import { capturarPokemon, criarTreinador } from "../src/treinador.js";

function criarAsh() {
  return criarTreinador("Ash", 10, criarPokemon(1));
}

test("Treinador será criado com nome correto", () => {
  const treinador = criarAsh();

  assert.strictEqual(treinador.nome, "Ash");
});

test("Treinador será criado com a idade correta", () => {
  const treinador = criarAsh();

  assert.strictEqual(treinador.idade, 10);
});

test("Treinador será criado com o pokemon inicial correto", () => {
  const treinador = criarAsh();

  assert.strictEqual(treinador.pokemons.length, 1);
  assert.deepStrictEqual(treinador.pokemons[0], criarPokemon(1));
});

test("Treinador terá seus pokemons atualizados após nova captura", () => {
  const treinador = criarAsh();

  const treinadorAposCaptura = capturarPokemon(treinador, criarPokemon(4));

  assert.strictEqual(treinadorAposCaptura.pokemons.length, 2);
  // o pokemon que já estava na equipe subiu 1 level
  assert.strictEqual(treinadorAposCaptura.pokemons[0].nome, "Squirtle");
  assert.strictEqual(treinadorAposCaptura.pokemons[0].level, 2);
  // o capturado entra no level inicial dele
  assert.strictEqual(treinadorAposCaptura.pokemons[1].nome, "Cyndaquil");
  assert.strictEqual(treinadorAposCaptura.pokemons[1].level, 1);
});

test("Captura deve gerar um novo treinador sem alterar o anterior", () => {
  const treinador = criarAsh();

  const treinadorAposCaptura = capturarPokemon(treinador, criarPokemon(7));

  assert.notStrictEqual(treinador, treinadorAposCaptura);
  assert.strictEqual(treinador.pokemons.length, 1);
  assert.strictEqual(treinador.pokemons[0].level, 1);
});

test("Pokemon do treinador deve evoluir ao longo das capturas", () => {
  // Squirtle começa no level 1 e evolui no level 5:
  // 4 capturas => 4 levels => Wartortle
  const capturas = [criarPokemon(4), criarPokemon(7), criarPokemon(4), criarPokemon(7)];

  const treinadorFinal = capturas.reduce(
    (treinador, capturado) => capturarPokemon(treinador, capturado),
    criarAsh(),
  );

  assert.strictEqual(treinadorFinal.pokemons.length, 5);
  assert.strictEqual(treinadorFinal.pokemons[0].nome, "Wartortle");
  assert.strictEqual(treinadorFinal.pokemons[0].level, 5);
});
