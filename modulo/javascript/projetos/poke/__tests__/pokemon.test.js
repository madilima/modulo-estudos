import { test } from "node:test";
import assert from "node:assert/strict";

import {
  buscarPokemonPorId,
  criarPokemon,
  evoluir,
  podeEvoluir,
  subirLevel,
} from "../src/pokemon.js";

test("Deve subir o nível do pokemon corretamente", () => {
  const squirtle = criarPokemon(1);

  const squirtleComLevelMaior = subirLevel(squirtle);

  assert.strictEqual(squirtle.level, 1);
  assert.strictEqual(squirtleComLevelMaior.level, 2);
});

test("Deve evoluir pokemon ao atingir o nível necessário", () => {
  const squirtleNoLevel5 = { ...criarPokemon(1), level: 5 };

  const evoluido = evoluir(squirtleNoLevel5);

  assert.strictEqual(evoluido.id, 2);
  assert.strictEqual(evoluido.nome, "Wartortle");
  assert.strictEqual(evoluido.level, 5);
  assert.strictEqual(evoluido.poderAtaque, 10);
});

test("Não deve evoluir pokemon caso não possua o level necessário", () => {
  const squirtleNoLevel4 = { ...criarPokemon(1), level: 4 };

  const resultado = evoluir(squirtleNoLevel4);

  assert.strictEqual(resultado.id, 1);
  assert.strictEqual(resultado.nome, "Squirtle");
  assert.strictEqual(resultado.level, 4);
});

test("Não deve evoluir pokemon que não possui evolução", () => {
  const blastoiseNoLevel50 = { ...criarPokemon(3), level: 50 };

  assert.strictEqual(podeEvoluir(blastoiseNoLevel50), false);
  assert.deepStrictEqual(evoluir(blastoiseNoLevel50), blastoiseNoLevel50);
});

test("Deve criar o pokemon no level inicial da lista", () => {
  assert.deepStrictEqual(criarPokemon(8), {
    id: 8,
    nome: "Ivysaur",
    poderAtaque: 10,
    level: 5,
    evolucao: { level: 10, id: 9 },
  });
});

test("Deve retornar null ao buscar um pokemon inexistente", () => {
  assert.strictEqual(buscarPokemonPorId(999), null);
  assert.strictEqual(criarPokemon(999), null);
});

test("Subir de level não deve alterar o pokemon original", () => {
  const cyndaquil = criarPokemon(4);

  subirLevel(cyndaquil);

  assert.strictEqual(cyndaquil.level, 1);
});
