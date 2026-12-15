import test from "node:test";
import assert from "node:assert/strict";

import { criarCorredor } from "../src/dominio/corredor.js";
import { DICK, PENELOPE, PETER } from "./fixtures.tests.js";

// Testes da criação de corredores: as combinações válidas de aliado/inimigo,
// a imutabilidade do personagem original e as entradas que devem ser recusadas.

// Só aliado informado: o inimigo assume null.
test("Deve conseguir criar corredor corretamente somente com aliado", () => {
  const corredor = criarCorredor(DICK, { aliado: PENELOPE.nome });

  assert.deepEqual(corredor, {
    ...DICK,
    aliado: PENELOPE.nome,
    inimigo: null,
  });
});

// O espelho do teste anterior: só inimigo, aliado vira null.
test("Deve conseguir criar corredor corretamente somente com inimigo", () => {
  const corredor = criarCorredor(DICK, { inimigo: PETER.nome });

  assert.deepEqual(corredor, {
    ...DICK,
    aliado: null,
    inimigo: PETER.nome,
  });
});

// O caso completo, que é como os corredores são inscritos na aplicação real.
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

// Chamando sem o segundo argumento, os valores padrão (null) entram em ação.
test("Deve criar corredor sem aliado e sem inimigo quando nada for informado", () => {
  const corredor = criarCorredor(DICK);

  assert.equal(corredor.aliado, null);
  assert.equal(corredor.inimigo, null);
});

// Imutabilidade: criarCorredor devolve um objeto novo em vez de acrescentar
// aliado/inimigo ao personagem que veio da API.
test("Deve manter o personagem original intacto ao criar o corredor", () => {
  const original = { ...DICK }; // cópia para comparar depois

  criarCorredor(DICK, { aliado: PETER.nome });

  assert.deepEqual(DICK, original);
  assert.equal(DICK.aliado, undefined); // o campo nem chegou a existir no DICK
});

// Reúne todas as combinações que devem ser recusadas. A expressão entre
// barras é uma regex: basta que a mensagem do erro contenha aquele trecho.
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

  // String só com espaços não é um nome válido.
  assert.throws(
    () => criarCorredor(DICK, { aliado: "   " }),
    /o nome de outro corredor/,
  );

  // Espera-se o NOME do corredor, não o id.
  assert.throws(
    () => criarCorredor(DICK, { inimigo: 10 }),
    /o nome de outro corredor/,
  );
});

// Sem argumento nenhum ou com um objeto sem nome: os dois devem falhar.
test("Deve recusar personagem sem nome", () => {
  assert.throws(() => criarCorredor(), /personagem com nome/);
  assert.throws(() => criarCorredor({ velocidade: 5 }), /personagem com nome/);
});
