// Testes da calculadora usando o test runner nativo do Node (node --test).
// `test` registra um caso e `assert` verifica se o resultado é o esperado.
import { test } from "node:test";
import assert from "node:assert/strict";
import { calcular } from "../index.js";

// Um teste por operação: garante que cada caso do switch faz a conta certa.
test("Ao somar 5 e 2 deve retornar 7", () => {
  assert.strictEqual(calcular("soma", [5, 2]), 7);
});

test("Ao subtrair 2 de 100 deve retornar 98", () => {
  assert.strictEqual(calcular("subtracao", [100, 2]), 98);
});

test("Ao multiplicar 100 por 10 deve retornar 1000", () => {
  assert.strictEqual(calcular("multiplicacao", [100, 10]), 1000);
});

test("Ao dividir 45 por 9 deve retornar 5", () => {
  assert.strictEqual(calcular("divisao", [45, 9]), 5);
});

// Nome de operação que não existe deve cair no `default` do switch.
test("Ao passar uma operacao inválida deve retornar operaçao inválida", () => {
  assert.strictEqual(calcular("ma oe", [1, 2, 3]), "OPERACAO_INVALIDA");
});

// Prova que o laço acumula da esquerda para a direita: (5-2)-1 e 1+2+3+4.
test("Deve calcular com mais de dois valores", () => {
  assert.strictEqual(calcular("subtracao", [5, 2, 1]), 2);
  assert.strictEqual(calcular("soma", [1, 2, 3, 4]), 10);
});
