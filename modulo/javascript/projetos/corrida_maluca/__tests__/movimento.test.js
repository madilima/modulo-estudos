import test from "node:test";
import assert from "node:assert/strict";

import { criarCorredor } from "../src/dominio/corredor.js";
import {
  calcularBuffDePosicao,
  calcularProximaPosicao,
} from "../src/dominio/movimento.js";
import {
  DICK,
  PENELOPE,
  PETER,
  PISTA_SUBMUNDO,
  PISTA_TESTE_DE_MESA,
} from "./fixtures.tests.js";

test("Deve conseguir calcular o buff de posição de pista para 3 corredores", () => {
  const pista = { ...PISTA_TESTE_DE_MESA, posicoesBuffs: [6] };

  const primeiro = calcularBuffDePosicao({
    posicaoAtual: 4,
    avanco: 4,
    pista,
    passagens: {},
  });

  assert.equal(primeiro.bonus, 0);
  assert.deepEqual(primeiro.passagens, { 6: 1 });

  const segundo = calcularBuffDePosicao({
    posicaoAtual: 6,
    avanco: 4,
    pista,
    passagens: primeiro.passagens,
  });

  assert.equal(segundo.bonus, 1);

  const terceiro = calcularBuffDePosicao({
    posicaoAtual: 3,
    avanco: 6,
    pista,
    passagens: segundo.passagens,
  });

  assert.equal(terceiro.bonus, 2);
  assert.deepEqual(terceiro.passagens, { 6: 3 });
});

test("Deve ignorar o buff de posição quando o corredor para exatamente em cima dela", () => {
  const pista = { ...PISTA_TESTE_DE_MESA, posicoesBuffs: [6] };

  const parouEmCima = calcularBuffDePosicao({
    posicaoAtual: 3,
    avanco: 3,
    pista,
    passagens: { 6: 5 },
  });

  assert.equal(parouEmCima.bonus, 0);
  assert.deepEqual(parouEmCima.passagens, { 6: 5 });
});

test("Deve conseguir calcular a próxima posição corretamente se estiver sob o buff de um aliado", () => {
  const dick = criarCorredor(DICK, { aliado: PENELOPE.nome });
  const posicoes = { [DICK.nome]: 13, [PENELOPE.nome]: 14, [PETER.nome]: 3 };

  const comAliado = calcularProximaPosicao({
    corredor: dick,
    pista: PISTA_TESTE_DE_MESA,
    rodada: 5,
    posicoes,
  });

  assert.equal(comAliado.velocidadeTotal, 5);
  assert.equal(comAliado.posicao, 18);

  const semAliado = calcularProximaPosicao({
    corredor: criarCorredor(DICK),
    pista: PISTA_TESTE_DE_MESA,
    rodada: 5,
    posicoes,
  });

  assert.equal(semAliado.velocidadeTotal, 4);
  assert.equal(semAliado.posicao, 17);
});

test("Deve conseguir calcular a próxima posição corretamente se estiver sob o debuff de um inimigo", () => {
  const dick = criarCorredor(DICK, { inimigo: PETER.nome });
  const posicoes = { [DICK.nome]: 3, [PENELOPE.nome]: 4, [PETER.nome]: 1 };

  const comInimigo = calcularProximaPosicao({
    corredor: dick,
    pista: PISTA_TESTE_DE_MESA,
    rodada: 2,
    posicoes,
  });

  assert.equal(comInimigo.velocidadeTotal, 2);
  assert.equal(comInimigo.posicao, 5);

  const semInimigo = calcularProximaPosicao({
    corredor: criarCorredor(DICK),
    pista: PISTA_TESTE_DE_MESA,
    rodada: 2,
    posicoes,
  });

  assert.equal(semInimigo.velocidadeTotal, 3);
  assert.equal(semInimigo.posicao, 6);
});

test("Deve ignorar aliado e inimigo que estejam longe ou fora da corrida", () => {
  const dick = criarCorredor(DICK, {
    aliado: PENELOPE.nome,
    inimigo: "Sargento Bombarda",
  });

  const movimento = calcularProximaPosicao({
    corredor: dick,
    pista: PISTA_TESTE_DE_MESA,
    rodada: 5,
    posicoes: { [DICK.nome]: 10, [PENELOPE.nome]: 20 },
  });

  assert.equal(movimento.velocidadeTotal, 4);
});

test("Deve impedir que corredor se mova negativamente mesmo se o calculo de velocidade seja negativo", () => {
  const peter = criarCorredor(PETER);

  const movimento = calcularProximaPosicao({
    corredor: peter,
    pista: PISTA_SUBMUNDO,
    rodada: 4,
    posicoes: { [PETER.nome]: 7 },
  });

  assert.equal(movimento.velocidadeTotal, -2);
  assert.equal(movimento.avanco, 0);
  assert.equal(movimento.posicao, 7);
  assert.ok(movimento.posicao >= movimento.posicaoAnterior);
});

test("Deve impedir que o Dick Vigarista vença a corrida se estiver a uma rodada de ganhar", () => {
  const posicoes = { [DICK.nome]: 29, [PETER.nome]: 29 };

  const dick = calcularProximaPosicao({
    corredor: criarCorredor(DICK),
    pista: PISTA_TESTE_DE_MESA,
    rodada: 5,
    posicoes,
  });

  assert.equal(dick.velocidadeTotal, 4);
  assert.equal(dick.avanco, 0);
  assert.equal(dick.posicao, 29);
  assert.equal(dick.trapaceou, true);

  const peter = calcularProximaPosicao({
    corredor: criarCorredor(PETER),
    pista: PISTA_TESTE_DE_MESA,
    rodada: 5,
    posicoes,
  });

  assert.equal(peter.posicao, 35);
  assert.equal(peter.trapaceou, false);
});
