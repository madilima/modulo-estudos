import test from "node:test";
import assert from "node:assert/strict";

import {
  ID_DA_PISTA_PADRAO,
  descreverCorrida,
  executarAplicacao,
  montarCorredores,
} from "../src/app.js";
import {
  DICK,
  PENELOPE,
  PERSONAGENS,
  PETER,
  PISTA_TESTE_DE_MESA,
} from "./fixtures.tests.js";

test("Deve montar os corredores inscritos a partir dos personagens da API", () => {
  const corredores = montarCorredores(PERSONAGENS);

  assert.deepEqual(
    corredores.map(({ nome }) => nome),
    [DICK.nome, PENELOPE.nome, PETER.nome],
  );
  assert.equal(corredores[0].aliado, PENELOPE.nome);
  assert.equal(corredores[0].inimigo, PETER.nome);
});

test("Deve avisar quando um personagem inscrito não existir", () => {
  assert.throws(
    () => montarCorredores(PERSONAGENS, [{ nome: "Mario" }]),
    /Personagem não encontrado/,
  );
});

test("Deve narrar a corrida da largada até o vencedor", async () => {
  const linhas = [];

  const resultado = await executarAplicacao({
    buscarPista: async (id) => {
      assert.equal(id, ID_DA_PISTA_PADRAO);
      return PISTA_TESTE_DE_MESA;
    },
    buscarCorredores: async () => PERSONAGENS,
    imprimir: (linha) => linhas.push(linha),
  });

  assert.equal(resultado.vencedor, PETER.nome);
  assert.ok(linhas[0].includes(PISTA_TESTE_DE_MESA.nome));
  assert.ok(linhas.some((linha) => linha.includes("Rodada 1")));
  assert.ok(linhas.some((linha) => linha.includes("trapacear")));
  assert.ok(linhas.at(-1).includes(PETER.nome));
});

test("Deve avisar quando ninguém completar a corrida", () => {
  const linhas = descreverCorrida({
    pista: PISTA_TESTE_DE_MESA,
    vencedor: null,
    rodadas: [],
    classificacao: [],
  });

  assert.ok(linhas.at(-1).includes("ninguém completou a corrida"));
});
