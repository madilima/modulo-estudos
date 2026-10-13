import { test } from 'node:test'; 
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js'; 
import { podeRealizarAcao, definirCresimComoOcupado, liberarCresim, precisaDormir } from '../../src/cresim/estado.js';

// Testes do estado do Cresim: trava/libera ações e sinaliza necessidade de dormir.

// Função podeRealizarAcao:

test('deve permitir ação quando o Cresim não está ocupado', () => {
    const cresim = criarCresim('Ron Weasley', 'JOGOS');

    assert.equal(podeRealizarAcao(cresim), true); 
}); 

test ('não deve permitir ação quando o Cresim está ocupado', () => {
    const cresim = criarCresim('Ron Weasley', 'JOGOS');

    cresim.ocupado = true // (aprendendo feitiços)

    assert.equal(podeRealizarAcao(cresim), false); 
}); 


test('deve definir o Cresim como ocupado', () => {
    const cresim = criarCresim('Ron Weasley', 'JOGOS');

    definirCresimComoOcupado(cresim);

    assert.equal(cresim.ocupado, true); 
});

test('deve definir o Cresim após ação terminar', () => {
    const cresim = criarCresim('Ron Weasley', 'JOGOS');

    definirCresimComoOcupado(cresim);
    liberarCresim(cresim);

    assert.equal(cresim.ocupado, false); 
});

test('Cresim liberado deve conseguir realizar uma nova ação', () => {
    const cresim = criarCresim('Ron Weasley', 'JOGOS');

    definirCresimComoOcupado(cresim);
    liberarCresim(cresim);

    assert.equal(podeRealizarAcao(cresim), true); 
}); 


test('deve indicar que o Cresim precisa dormir quando estiver sem energia', () => {
    const cresim = criarCresim('Ron Weasley', 'JOGOS');

    cresim.energia = 0;

    assert.equal(precisaDormir(cresim), true);
});