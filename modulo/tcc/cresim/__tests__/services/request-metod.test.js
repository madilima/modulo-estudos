import {test} from "node:test";
import assert from "node:assert/strict";
import requestAPIData from "../../src/services/request/request-method.js";

// Endpoint que não existe: o axios falha e o erro é reembrulhado numa mensagem única.
test('deve retornar erro caso não consiga buscar dados na api',async ()=>{
    await assert.rejects(async ()=>{
        await requestAPIData('endpointInvalido.json')
    },{
        message:/Erro ao buscar dados na API/
    })
})