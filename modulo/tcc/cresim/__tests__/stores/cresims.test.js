import {test} from "node:test";
import {carregarCresims} from "../../src/stores/cresims.js";
import assert from "node:assert/strict";

// Pasta sem save: o carregarCresims sai cedo, sem erro e sem retorno.
test('Deve retornar undefined caso ao carregar uma pasta de cresims e o valor encontrado seja null',()=>{
    const resultado = carregarCresims('/pasta/inexistente')
    assert.strictEqual(resultado, undefined)
})