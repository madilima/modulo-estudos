import { describe, test, beforeEach } from "node:test";
import assert from "node:assert/strict";

import SuperArray from "../src/super-array.js";
import arrayDeInstrutores from "./instrutores.json" with { type: "json" };

/**
 * Copia o JSON de instrutores a cada teste para que um push (ou pop) não
 * vaze para os testes seguintes. Feito com laço, sem métodos nativos.
 */
function copiarInstrutores() {
  const copia = [];

  for (let i = 0; i < arrayDeInstrutores.length; i++) {
    copia[i] = arrayDeInstrutores[i];
  }

  return copia;
}

/** Conta quantos nomes (palavras) existem em um texto. */
function contarNomes(texto) {
  let nomes = 1;

  for (let i = 0; i < texto.length; i++) {
    if (texto[i] === " ") {
      nomes++;
    }
  }

  return nomes;
}

/** Conta as letras de um texto, ignorando os espaços. */
function contarLetras(texto) {
  let letras = 0;

  for (let i = 0; i < texto.length; i++) {
    if (texto[i] !== " ") {
      letras++;
    }
  }

  return letras;
}

describe("SuperArray", () => {
  let instrutores;

  beforeEach(() => {
    instrutores = new SuperArray(copiarInstrutores());
  });

  test("push deve adicionar um novo instrutor ao meu super array", () => {
    const novoInstrutor = { nome: "Maria Pereira", dandoAula: true };

    instrutores.push(novoInstrutor);

    assert.strictEqual(instrutores.itens.length, 9);
    assert.deepStrictEqual(instrutores.itens[8], novoInstrutor);
  });

  test("push deve adicionar um item em um super array vazio", () => {
    const meuArray = new SuperArray();

    meuArray.push("He Man");

    assert.deepStrictEqual(meuArray.itens, ["He Man"]);
  });

  test("pop deve remover e retornar o último instrutor", () => {
    const removido = instrutores.pop();

    assert.deepStrictEqual(removido, {
      nome: "Victor Herzog Damke",
      dandoAula: false,
    });
    assert.strictEqual(instrutores.itens.length, 7);
  });

  test("pop deve retornar undefined quando o super array está vazio", () => {
    const meuArray = new SuperArray();

    assert.strictEqual(meuArray.pop(), undefined);
    assert.deepStrictEqual(meuArray.itens, []);
  });

  test("forEach deve passar por todos os instrutores e chamando o callback esperado", () => {
    const visitados = [];
    let chamadas = 0;

    instrutores.forEach((instrutor) => {
      visitados[chamadas] = instrutor.nome;
      chamadas++;
    });

    assert.strictEqual(chamadas, 8);
    assert.deepStrictEqual(visitados, [
      "Fabio Junqueira",
      "Pablo Oliveira",
      "Sergio Andrade",
      "Gustavo Büttenbender Rodrigues",
      "William Cardozo",
      "Diandra Rocha",
      "Rafael Zorzanelo",
      "Victor Herzog Damke",
    ]);
  });

  test("forEach não deve chamar o callback quando o super array está vazio", () => {
    const meuArray = new SuperArray();
    let chamadas = 0;

    meuArray.forEach(() => {
      chamadas++;
    });

    assert.strictEqual(chamadas, 0);
  });

  test("filter deve retornar um novo array apenas com os instrutores que estão dando aula", () => {
    const dandoAula = instrutores.filter((instrutor) => instrutor.dandoAula);

    assert.ok(dandoAula instanceof SuperArray);
    assert.notStrictEqual(dandoAula, instrutores);
    assert.deepStrictEqual(dandoAula.itens, [
      { nome: "Gustavo Büttenbender Rodrigues", dandoAula: true },
      { nome: "William Cardozo", dandoAula: true },
    ]);
    assert.strictEqual(instrutores.itens.length, 8);
  });

  test("filter deve retornar um super array vazio quando nenhum item passa no teste", () => {
    const semNinguem = instrutores.filter(
      (instrutor) => instrutor.nome === "He Man",
    );

    assert.deepStrictEqual(semNinguem.itens, []);
  });

  test("map deve retornar um novo array com o numero de nomes que o instrutor tem", () => {
    const quantidadeDeNomes = instrutores.map((instrutor) =>
      contarNomes(instrutor.nome),
    );

    assert.ok(quantidadeDeNomes instanceof SuperArray);
    assert.deepStrictEqual(quantidadeDeNomes.itens, [2, 2, 2, 3, 2, 2, 2, 3]);
    assert.strictEqual(instrutores.itens.length, 8);
  });

  test("map não deve alterar os itens originais do super array", () => {
    const meuArray = new SuperArray([1, 2, 3]);

    const dobrados = meuArray.map((item) => item * 2);

    assert.deepStrictEqual(dobrados.itens, [2, 4, 6]);
    assert.deepStrictEqual(meuArray.itens, [1, 2, 3]);
  });

  test("find deve retornar o primeiro instrutor que está dando aula", () => {
    const primeiro = instrutores.find((instrutor) => instrutor.dandoAula);

    assert.deepStrictEqual(primeiro, {
      nome: "Gustavo Büttenbender Rodrigues",
      dandoAula: true,
    });
  });

  test("find deve retornar undefined quando nenhum instrutor satisfaz o callback", () => {
    const naoEncontrado = instrutores.find(
      (instrutor) => instrutor.nome === "He Man",
    );

    assert.strictEqual(naoEncontrado, undefined);
  });

  test("reduce deve retornar o total de letras no nome dos instrutores", () => {
    const totalDeLetras = instrutores.reduce(
      (acumulador, instrutor) => acumulador + contarLetras(instrutor.nome),
      0,
    );

    assert.strictEqual(totalDeLetras, 126);
  });

  test("reduce deve retornar um boolean se todos os instrutores estão dando aula", () => {
    const todosDandoAula = instrutores.reduce(
      (acumulador, instrutor) => acumulador && instrutor.dandoAula,
      true,
    );

    const soDandoAula = instrutores.filter((instrutor) => instrutor.dandoAula);
    const todosDoFiltroDandoAula = soDandoAula.reduce(
      (acumulador, instrutor) => acumulador && instrutor.dandoAula,
      true,
    );

    assert.strictEqual(todosDandoAula, false);
    assert.strictEqual(todosDoFiltroDandoAula, true);
  });

  test("reduce deve usar o primeiro item como acumulador quando não recebe valor inicial", () => {
    const meuArray = new SuperArray([1, 2, 3]);

    const soma = meuArray.reduce((acumulador, item) => acumulador + item);

    assert.strictEqual(soma, 6);
  });

  test("reduce deve aceitar undefined como valor inicial explícito", () => {
    const meuArray = new SuperArray([1, 2, 3]);

    const itens = meuArray.reduce(
      (acumulador, item) => `${acumulador}-${item}`,
      undefined,
    );

    assert.strictEqual(itens, "undefined-1-2-3");
  });
});
