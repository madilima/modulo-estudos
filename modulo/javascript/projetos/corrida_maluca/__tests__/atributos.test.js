import test from "node:test";
import assert from "node:assert/strict";

import {
  ATRIBUTO_ACELERACAO,
  ATRIBUTO_DRIFT,
  ATRIBUTO_VELOCIDADE,
  atributoDaRodada,
  calcularDebuff,
  calcularVantagem,
} from "../src/dominio/atributos.js";
import { calcularVelocidadeTotal } from "../src/dominio/movimento.js";
import {
  PETER,
  PISTA_F1,
  PISTA_HIMALAIA,
  PISTA_SUBMUNDO,
  PISTA_TESTE_DE_MESA,
} from "./fixtures.tests.js";

test("Deve conseguir calcular a vantagem de tipo pista corretamente", () => {
  assert.equal(calcularVantagem(PETER, PISTA_F1), 2);

  assert.equal(calcularVantagem(PETER, PISTA_HIMALAIA), 0);

  assert.equal(
    calcularVelocidadeTotal({ corredor: PETER, pista: PISTA_F1, rodada: 5 }),
    8,
  );
});

test("Deve conseguir calcular o debuff de pista corretamente", () => {
  assert.equal(calcularDebuff(PISTA_HIMALAIA), -2);
  assert.equal(calcularDebuff(PISTA_TESTE_DE_MESA), -1);
  assert.equal(calcularDebuff(PISTA_SUBMUNDO), -3);

  assert.equal(calcularDebuff({ debuff: 2 }), -2);
  assert.equal(calcularDebuff({}), 0);

  assert.equal(
    calcularVelocidadeTotal({ corredor: PETER, pista: PISTA_HIMALAIA, rodada: 5 }),
    5,
  );
});

test("Deve usar aceleração nas 3 primeiras rodadas, drift nas curvas e velocidade no resto", () => {
  assert.equal(atributoDaRodada(1), ATRIBUTO_ACELERACAO);
  assert.equal(atributoDaRodada(2), ATRIBUTO_ACELERACAO);
  assert.equal(atributoDaRodada(3), ATRIBUTO_ACELERACAO);
  assert.equal(atributoDaRodada(4), ATRIBUTO_DRIFT);
  assert.equal(atributoDaRodada(5), ATRIBUTO_VELOCIDADE);
  assert.equal(atributoDaRodada(6), ATRIBUTO_VELOCIDADE);
  assert.equal(atributoDaRodada(7), ATRIBUTO_VELOCIDADE);
  assert.equal(atributoDaRodada(8), ATRIBUTO_DRIFT);
  assert.equal(atributoDaRodada(12), ATRIBUTO_DRIFT);
});
