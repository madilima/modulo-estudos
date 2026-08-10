import test from "node:test";
import assert from "node:assert/strict";

import {
  URL_CORREDORES,
  URL_PISTAS,
  obterCorredor,
  obterCorredorPorNome,
  obterCorredores,
  obterPista,
  obterPistaPorNome,
  obterPistas,
} from "../src/api/corridaMalucaApi.js";
import { criarFetchFalso, DICK, PERSONAGENS, PISTAS, PISTA_HIMALAIA } from "./fixtures.tests.js";

test("Deve conseguir obter a pista corretamente", async () => {
  const fetchImpl = criarFetchFalso(PISTAS);

  const pista = await obterPista(1, { fetchImpl });

  assert.deepEqual(pista, PISTA_HIMALAIA);
  assert.equal(pista.tipo, "MONTANHA");
  assert.equal(pista.tamanho, 30);
  assert.deepEqual(pista.posicoesBuffs, [6, 17]);
});

test("Deve conseguir obter o corredor corretamente", async () => {
  const fetchImpl = criarFetchFalso(PERSONAGENS);

  const corredor = await obterCorredor(1, { fetchImpl });

  assert.deepEqual(corredor, DICK);
  assert.equal(corredor.nome, "Dick Vigarista");
  assert.equal(corredor.velocidade, 5);
  assert.equal(corredor.vantagem, "CIRCUITO");
});

test("Deve buscar pistas e corredores nas urls da corrida maluca", async (t) => {
  const fetchImpl = t.mock.fn(criarFetchFalso(PISTAS));

  await obterPistas({ fetchImpl });
  await obterCorredores({ fetchImpl });

  assert.equal(fetchImpl.mock.calls[0].arguments[0], URL_PISTAS);
  assert.equal(fetchImpl.mock.calls[1].arguments[0], URL_CORREDORES);
});

test("Deve conseguir buscar pista e corredor pelo nome", async () => {
  const pista = await obterPistaPorNome("Himalaia", {
    fetchImpl: criarFetchFalso(PISTAS),
  });
  const corredor = await obterCorredorPorNome("Dick Vigarista", {
    fetchImpl: criarFetchFalso(PERSONAGENS),
  });

  assert.equal(pista.id, 1);
  assert.equal(corredor.id, 1);

  await assert.rejects(
    () => obterPistaPorNome("Interlagos", { fetchImpl: criarFetchFalso(PISTAS) }),
    /Pista não encontrada/,
  );

  await assert.rejects(
    () =>
      obterCorredorPorNome("Mario", { fetchImpl: criarFetchFalso(PERSONAGENS) }),
    /Corredor não encontrada/,
  );
});

test("Deve avisar quando a pista ou o corredor não existirem", async () => {
  await assert.rejects(
    () => obterPista(999, { fetchImpl: criarFetchFalso(PISTAS) }),
    /Pista não encontrada/,
  );

  await assert.rejects(
    () => obterCorredor(999, { fetchImpl: criarFetchFalso(PERSONAGENS) }),
    /Corredor não encontrada/,
  );
});

test("Deve avisar quando a chamada http falhar", async () => {
  const fetchImpl = criarFetchFalso(null, { ok: false, status: 404 });

  await assert.rejects(() => obterPistas({ fetchImpl }), /HTTP 404/);
});
