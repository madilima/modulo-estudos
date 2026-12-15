// Teste de sanidade: só confirma que o ambiente de testes está funcionando.
// Se este passar, `node --test` está encontrando e rodando os arquivos direito.
import { test } from "node:test";
import assert from "node:assert/strict";

test("true deve ser true", () => {
  assert.strictEqual(true, true);
});
