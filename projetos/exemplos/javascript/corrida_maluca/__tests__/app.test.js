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

// Testes da camada que junta tudo: inscrição dos corredores e narração.

// montarCorredores precisa casar a ficha de inscrição com os dados da API,
// mantendo a ordem e preenchendo aliado e inimigo de cada um.
test("Deve montar os corredores inscritos a partir dos personagens da API", () => {
  const corredores = montarCorredores(PERSONAGENS);

  assert.deepEqual(
    corredores.map(({ nome }) => nome),
    [DICK.nome, PENELOPE.nome, PETER.nome],
  );
  assert.equal(corredores[0].aliado, PENELOPE.nome);
  assert.equal(corredores[0].inimigo, PETER.nome);
});

// Inscrever alguém que não está na API deve falhar com um erro claro.
test("Deve avisar quando um personagem inscrito não existir", () => {
  assert.throws(
    () => montarCorredores(PERSONAGENS, [{ nome: "Mario" }]),
    /Personagem não encontrado/,
  );
});

// Teste da aplicação inteira, de ponta a ponta, sem tocar na internet nem
// no console: as buscas viram funções falsas e o `imprimir` guarda as linhas
// em um array, que depois é inspecionado.
test("Deve narrar a corrida da largada até o vencedor", async () => {
  const linhas = [];

  const resultado = await executarAplicacao({
    buscarPista: async (id) => {
      // De quebra, confirma que a aplicação pede a pista padrão.
      assert.equal(id, ID_DA_PISTA_PADRAO);
      return PISTA_TESTE_DE_MESA;
    },
    buscarCorredores: async () => PERSONAGENS,
    imprimir: (linha) => linhas.push(linha), // em vez de console.log
  });

  // Confere o resultado e os pontos-chave da narração: abertura com o nome
  // da pista, rodadas, a trapaça do Dick e o vencedor na última linha.
  assert.equal(resultado.vencedor, PETER.nome);
  assert.ok(linhas[0].includes(PISTA_TESTE_DE_MESA.nome));
  assert.ok(linhas.some((linha) => linha.includes("Rodada 1")));
  assert.ok(linhas.some((linha) => linha.includes("trapacear")));
  assert.ok(linhas.at(-1).includes(PETER.nome)); // at(-1) = última linha
});

// Quando a corrida acaba pelo limite de rodadas, a narração precisa dizer
// isso em vez de imprimir "Vencedor: null".
test("Deve avisar quando ninguém completar a corrida", () => {
  const linhas = descreverCorrida({
    pista: PISTA_TESTE_DE_MESA,
    vencedor: null,
    rodadas: [],
    classificacao: [],
  });

  assert.ok(linhas.at(-1).includes("ninguém completou a corrida"));
});
