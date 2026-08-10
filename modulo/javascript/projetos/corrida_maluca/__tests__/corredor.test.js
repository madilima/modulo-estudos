import test from "node:test";
import assert from "node:assert/strict";

import { criarCorredor } from "../src/dominio/corredor.js";
import { DICK, PENELOPE, PETER } from "./fixtures.tests.js";

test("Deve conseguir criar corredor corretamente somente com aliado", () => {
  const corredor = criarCorredor(DICK, { aliado: PENELOPE.nome });

  assert.deepEqual(corredor, {
    ...DICK,
    aliado: PENELOPE.nome,
    inimigo: null,
  });
});

test("Deve conseguir criar corredor corretamente somente com inimigo", () => {
  const corredor = criarCorredor(DICK, { inimigo: PETER.nome });

  assert.deepEqual(corredor, {
    ...DICK,
    aliado: null,
    inimigo: PETER.nome,
  });
});

test("Deve conseguir criar corredor corretamente com aliado e inimigo", () => {
  const corredor = criarCorredor(DICK, {
    aliado: PENELOPE.nome,
    inimigo: PETER.nome,
  });

  assert.deepEqual(corredor, {
    ...DICK,
    aliado: PENELOPE.nome,
    inimigo: PETER.nome,
  });
});

test("Deve criar corredor sem aliado e sem inimigo quando nada for informado", () => {
  const corredor = criarCorredor(DICK);

  assert.equal(corredor.aliado, null);
  assert.equal(corredor.inimigo, null);
});

test("Deve manter o personagem original intacto ao criar o corredor", () => {
  const original = { ...DICK };

  criarCorredor(DICK, { aliado: PETER.nome });

  assert.deepEqual(DICK, original);
  assert.equal(DICK.aliado, undefined);
});

test("Deve recusar aliado e inimigo inválidos", () => {
  assert.throws(
    () => criarCorredor(DICK, { aliado: DICK.nome }),
    /não pode ser aliado de si mesmo/,
  );

  assert.throws(
    () => criarCorredor(DICK, { inimigo: DICK.nome }),
    /não pode ser inimigo de si mesmo/,
  );

  assert.throws(
    () => criarCorredor(DICK, { aliado: PETER.nome, inimigo: PETER.nome }),
    /aliado e inimigo ao mesmo tempo/,
  );

  assert.throws(
    () => criarCorredor(DICK, { aliado: "   " }),
    /o nome de outro corredor/,
  );

  assert.throws(
    () => criarCorredor(DICK, { inimigo: 10 }),
    /o nome de outro corredor/,
  );
});

test("Deve recusar personagem sem nome", () => {
  assert.throws(() => criarCorredor(), /personagem com nome/);
  assert.throws(() => criarCorredor({ velocidade: 5 }), /personagem com nome/);
});
