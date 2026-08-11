import test from "node:test";
import assert from "node:assert/strict";

import { criarCorredor } from "../src/dominio/corredor.js";
import {
  criarEstadoInicial,
  executarRodada,
  realizarCorrida,
} from "../src/dominio/corrida.js";
import { DICK, PENELOPE, PETER, PISTA_TESTE_DE_MESA } from "./fixtures.tests.js";

// Testes da corrida completa. Todos usam a mesma pista e os mesmos corredores,
// então os números conferidos aqui vêm do teste de mesa feito no papel.

/**
 * Monta o trio de corredores do teste de mesa, com as alianças e rivalidades.
 * Irmãos Rocha, Professor Aéreo e companhia não estão na corrida, então essas
 * relações não geram efeito — servem só para deixar a inscrição realista.
 */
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

/**
 * Atalho para escrever o objeto de posições esperado sem repetir os nomes.
 * posicoesEsperadas(3, 4, 1) => { "Dick Vigarista": 3, "Penélope...": 4, ... }
 */
function posicoesEsperadas(dick, penelope, peter) {
  return {
    [DICK.nome]: dick,
    [PENELOPE.nome]: penelope,
    [PETER.nome]: peter,
  };
}

// Acompanha as duas primeiras rodadas passo a passo, encadeando o estado:
// a saída de uma rodada é a entrada da seguinte.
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

  // Confere de novo a primeira rodada: executar a segunda não pode ter
  // alterado o estado anterior.
  assert.deepEqual(primeiraRodada.posicoes, posicoesEsperadas(3, 4, 1));
});

// Corrida do início ao fim: quem vence, em quantas rodadas e como termina.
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

// Compara as 6 primeiras rodadas com a tabela calculada à mão no papel.
// É o teste que garante que nenhuma regra do jogo mudou sem querer.
test("Deve reproduzir o teste de mesa da pista Himalaia rodada a rodada", () => {
  const { rodadas } = realizarCorrida({
    pista: PISTA_TESTE_DE_MESA,
    corredores: corredoresDoTesteDeMesa(),
  });

  // Reduz o histórico a uma tabela simples: uma linha por rodada,
  // com as posições de Dick, Penélope e Peter nessa ordem.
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

// A regra da trapaça vista de fora: por mais que lidere, o Dick trava a uma
// casa da chegada e termina a corrida sem cruzar a linha.
test("Deve terminar a corrida sem o Dick Vigarista vencer, mesmo liderando", () => {
  const { vencedor, posicoes } = realizarCorrida({
    pista: PISTA_TESTE_DE_MESA,
    corredores: corredoresDoTesteDeMesa(),
  });

  assert.notEqual(vencedor, DICK.nome);
  assert.ok(posicoes[DICK.nome] < PISTA_TESTE_DE_MESA.tamanho);
});

// Corrida só com o Dick: ele nunca termina, então o limite de rodadas precisa
// interromper o laço. Sem essa trava, o teste rodaria para sempre.
test("Deve encerrar a corrida sem vencedor quando o limite de rodadas estourar", () => {
  const { vencedor, rodadas } = realizarCorrida({
    pista: PISTA_TESTE_DE_MESA,
    corredores: [criarCorredor(DICK)],
    limiteDeRodadas: 20,
  });

  assert.equal(vencedor, null);
  assert.equal(rodadas.length, 20);
});

// Validações de entrada: sem pista ou sem corredores não existe corrida.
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
