import {test} from "node:test";
import assert from "node:assert/strict";
import {validaCresim} from "../../src/services/validation/validaCresim.js";

// A validação só aceita objeto com pontosDeHigiene numérico; tudo mais é recusado.
test('Deve retornar erro ao passar uma string vazia para a função validaCresim',()=>{
    assert.throws(()=>{
        validaCresim('')
    },{
        message: /Cresim invalido/
    })
})
test('Deve retornar erro ao passar um valor nulo para a função validaCresim',()=>{
    assert.throws(()=>{
        validaCresim(null)
    },{
        message: /Cresim invalido/
    })
})