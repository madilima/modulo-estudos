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

// Testes da jogada individual: bônus das casas especiais, efeito de aliado e
// inimigo, avanço mínimo zero e a trapaça do Dick Vigarista.

// O bônus da casa cresce conforme ela é usada: o 1º a passar ganha 0,
// o 2º ganha 1 e o 3º ganha 2 — daí o contador `passagens` ser encadeado.
test("Deve conseguir calcular o buff de posição de pista para 3 corredores", () => {
  // Pista com uma única casa de bônus (a 6), para isolar o efeito.
  const pista = { ...PISTA_TESTE_DE_MESA, posicoesBuffs: [6] };

  const primeiro = calcularBuffDePosicao({
    posicaoAtual: 4,
    avanco: 4,
    pista,
    passagens: {},
  });

  assert.equal(primeiro.bonus, 0); // ninguém tinha passado antes
  assert.deepEqual(primeiro.passagens, { 6: 1 }); // agora a casa 6 tem 1 uso

  const segundo = calcularBuffDePosicao({
    posicaoAtual: 6,
    avanco: 4,
    pista,
    passagens: primeiro.passagens,
  });

  assert.equal(segundo.bonus, 1); // aproveita a passagem do primeiro

  const terceiro = calcularBuffDePosicao({
    posicaoAtual: 3,
    avanco: 6,
    pista,
    passagens: segundo.passagens,
  });

  assert.equal(terceiro.bonus, 2); // aproveita as duas passagens anteriores
  assert.deepEqual(terceiro.passagens, { 6: 3 });
});

// Detalhe da regra: o bônus exige ATRAVESSAR a casa. Saindo da 3 e andando 3,
// o corredor para na 6 sem passar por ela — nada de bônus, nada de contador.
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

// Compara o mesmo corredor com e sem aliado por perto: a diferença de 1 no
// resultado é exatamente o BONUS_ALIADO.
test("Deve conseguir calcular a próxima posição corretamente se estiver sob o buff de um aliado", () => {
  const dick = criarCorredor(DICK, { aliado: PENELOPE.nome });
  // Dick na 13 e Penélope na 14: 1 casa de distância, dentro da influência.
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

// Mesma comparação, agora no sentido contrário: o inimigo próximo tira 1.
test("Deve conseguir calcular a próxima posição corretamente se estiver sob o debuff de um inimigo", () => {
  const dick = criarCorredor(DICK, { inimigo: PETER.nome });
  // Dick na 3 e Peter na 1: 2 casas, o limite da influência.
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

// Os dois casos em que a relação não gera efeito: a aliada está a 10 casas
// (longe demais) e o inimigo nem está na corrida.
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

// No Submundo (debuff -3), o drift 1 do Peter na rodada 4 resulta em -2.
// O Math.max do movimento.js transforma isso em avanço 0: ninguém anda de ré.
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

// A regra da trapaça isolada: nas mesmas condições (casa 29 de uma pista de
// 30), o Dick trava e o Peter passa direto pela linha de chegada.
test("Deve impedir que o Dick Vigarista vença a corrida se estiver a uma rodada de ganhar", () => {
  const posicoes = { [DICK.nome]: 29, [PETER.nome]: 29 };

  const dick = calcularProximaPosicao({
    corredor: criarCorredor(DICK),
    pista: PISTA_TESTE_DE_MESA,
    rodada: 5,
    posicoes,
  });

  // Ele tinha velocidade para andar, mas o avanço foi anulado pela trapaça.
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

  // O Peter, na mesma situação, ultrapassa o tamanho da pista normalmente.
  assert.equal(peter.posicao, 35);
  assert.equal(peter.trapaceou, false);
});
