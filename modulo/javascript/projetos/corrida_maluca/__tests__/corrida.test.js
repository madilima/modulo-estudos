import test from "node:test";
import assert from "node:assert/strict";

import { criarCorredor } from "../src/dominio/corredor.js";
import {
  criarEstadoInicial,
  executarRodada,
  realizarCorrida,
} from "../src/dominio/corrida.js";
import { DICK, PENELOPE, PETER, PISTA_TESTE_DE_MESA } from "./fixtures.tests.js";

function corredoresDoTesteDeMesa() {
  return [
    criarCorredor(DICK, {
      aliado: PENELOPE.nome,
      inimigo: PETER.nome,
    }),
    criarCorredor(PENELOPE, {
      aliado: "Irmãos Rocha",
      inimigo: "Professor Aéreo",
    }),
    criarCorredor(PETER, {
      aliado: "Barão Vermelho",
      inimigo: "Sargento Bombarda",
    }),
  ];
}

function posicoesEsperadas(dick, penelope, peter) {
  return {
    [DICK.nome]: dick,
    [PENELOPE.nome]: penelope,
    [PETER.nome]: peter,
  };
}

test("Deve conseguir calcular as novas posições corretamente de uma rodada para a próxima", () => {
  const corredores = corredoresDoTesteDeMesa();
  const estadoInicial = criarEstadoInicial(corredores);

  assert.deepEqual(estadoInicial.posicoes, posicoesEsperadas(0, 0, 0));

  const primeiraRodada = executarRodada({
    pista: PISTA_TESTE_DE_MESA,
    corredores,
    estado: estadoInicial,
  });

  assert.equal(primeiraRodada.rodada, 1);
  assert.deepEqual(primeiraRodada.posicoes, posicoesEsperadas(3, 4, 1));

  const segundaRodada = executarRodada({
    pista: PISTA_TESTE_DE_MESA,
    corredores,
    estado: primeiraRodada,
  });

  assert.equal(segundaRodada.rodada, 2);
  assert.deepEqual(segundaRodada.posicoes, posicoesEsperadas(6, 8, 2));

  assert.deepEqual(primeiraRodada.posicoes, posicoesEsperadas(3, 4, 1));
});

test("Deve conseguir completar uma corrida com um vencedor", () => {
  const { vencedor, rodadas, posicoes, classificacao } = realizarCorrida({
    pista: PISTA_TESTE_DE_MESA,
    corredores: corredoresDoTesteDeMesa(),
  });

  assert.equal(vencedor, PETER.nome);
  assert.ok(posicoes[vencedor] >= PISTA_TESTE_DE_MESA.tamanho);
  assert.equal(rodadas.length, 9);
  assert.equal(classificacao[0].corredor, PETER.nome);
  assert.deepEqual(posicoes, posicoesEsperadas(29, 29, 31));
});

test("Deve reproduzir o teste de mesa da pista Himalaia rodada a rodada", () => {
  const { rodadas } = realizarCorrida({
    pista: PISTA_TESTE_DE_MESA,
    corredores: corredoresDoTesteDeMesa(),
  });

  const posicoesPorRodada = rodadas
    .slice(0, 6)
    .map(({ posicoes }) => [
      posicoes[DICK.nome],
      posicoes[PENELOPE.nome],
      posicoes[PETER.nome],
    ]);

  assert.deepEqual(posicoesPorRodada, [
    [3, 4, 1],
    [6, 8, 2],
    [11, 12, 3],
    [13, 14, 3],
    [18, 17, 11],
    [23, 21, 17],
  ]);
});

test("Deve terminar a corrida sem o Dick Vigarista vencer, mesmo liderando", () => {
  const { vencedor, posicoes } = realizarCorrida({
    pista: PISTA_TESTE_DE_MESA,
    corredores: corredoresDoTesteDeMesa(),
  });

  assert.notEqual(vencedor, DICK.nome);
  assert.ok(posicoes[DICK.nome] < PISTA_TESTE_DE_MESA.tamanho);
});

test("Deve encerrar a corrida sem vencedor quando o limite de rodadas estourar", () => {
  const { vencedor, rodadas } = realizarCorrida({
    pista: PISTA_TESTE_DE_MESA,
    corredores: [criarCorredor(DICK)],
    limiteDeRodadas: 20,
  });

  assert.equal(vencedor, null);
  assert.equal(rodadas.length, 20);
});

test("Deve recusar corridas sem pista ou sem corredores", () => {
  assert.throws(
    () => realizarCorrida({ corredores: corredoresDoTesteDeMesa() }),
    /pista com tamanho/,
  );

  assert.throws(
    () => realizarCorrida({ pista: PISTA_TESTE_DE_MESA, corredores: [] }),
    /ao menos um corredor/,
  );
});
