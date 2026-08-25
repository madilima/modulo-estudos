import { test } from 'node:test'; 
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js'; 
import { consumirTempo } from '../../src/cresim/tempo.js';

// Funções consumirTempo/calcularDia: 

test('deve consumir tempo da vida do Cresim', () => {
    const cresim = criarCresim('Alfredo Linguini', 'GASTRONOMIA')

    consumirTempo(cresim, 10000); 

    assert.equal(cresim.vida, 3590000); 
});

// A hora inteira de vida equivale a 60 dias de jogo (60.000ms cada).
test('deve permitir consumir exatamente toda a vida restante', () => {
    const cresim  = criarCresim('Alfredo Linguini', 'GASTRONOMIA'); 
    
    consumirTempo(cresim, 3600000); 

    assert.equal(cresim.vida, 0);
    assert.equal(cresim.dia, 60);
    assert.equal(cresim.tempoDecorridoNoDia, 0); 
});


test('deve armazenar tempo decorrido no dia', () => {
    const cresim = criarCresim('Alfredo Linguini', 'GASTRONOMIA')

    consumirTempo(cresim, 10000); 

    assert.equal(cresim.tempoDecorridoNoDia, 10000); 
});

test('deve avançar um dia quando completar 60000ms', () => {
    const cresim = criarCresim('Alfredo Linguini', 'GASTRONOMIA')

    consumirTempo(cresim, 60000); 

    assert.equal(cresim.dia, 1);
    assert.equal(cresim.tempoDecorridoNoDia, 0);  
});


test('deve manter tempo restante apos completar um dia', () => {
    const cresim = criarCresim('Alfredo Linguini', 'GASTRONOMIA')

    consumirTempo(cresim, 65000); 

    assert.equal(cresim.dia, 1);
    assert.equal(cresim.tempoDecorridoNoDia, 5000);  
});


// 125000ms = 2 dias completos + 5000ms de sobra no dia atual.
test('deve avançarmais de um dia quando o tempo armazenado ultrapassar múltiplos dias', () => {
    const cresim = criarCresim('Alfredo Linguini', 'GASTRONOMIA')

    consumirTempo(cresim, 125000); 

    assert.equal(cresim.dia, 2);
    assert.equal(cresim.tempoDecorridoNoDia, 5000);  
});


// Função validaAtributos: 

// Cresim --------------------------------------------------------------

test('deve rejeitar Cresim inválido', () => {
    
    assert.throws(() => {consumirTempo(null, 5000)}, { message: 'Crescim inválido, adicione um Crescim válido'});
    assert.throws(() => {consumirTempo('Cresim', 5000)}, { message: 'Crescim inválido, adicione um Crescim válido'});
})


// tempo ---------------------------------------------------------------

test('deve rejeitar tempo que não seja um numero', () => {
    const cresim  = criarCresim('Alfredo Linguini', 'GASTRONOMIA'); 
    
    assert.throws(() => {consumirTempo(cresim, '5000')}, { message: 'Formato inválido, digite um tempo com formato correto'});
});


test('deve rejeitar tempo igual a zero', () => {
    const cresim  = criarCresim('Alfredo Linguini', 'GASTRONOMIA'); 
    
    assert.throws(() => {consumirTempo(cresim, 0)}, { message: 'Tempo inválido, adicione um tempo válido'});
});


test('deve rejeitar tempo negativo', () => {
    const cresim  = criarCresim('Alfredo Linguini', 'GASTRONOMIA'); 
    
    assert.throws(() => {consumirTempo(cresim, -1)}, { message: 'Tempo inválido, adicione um tempo válido'});
});


test('deve rejeitar tempo maior que a vida restante do Cresim', () => {
    const cresim  = criarCresim('Alfredo Linguini', 'GASTRONOMIA'); 
    
    assert.throws(() => {consumirTempo(cresim, 3600001)}, { message: 'Tempo inválido, adicione um tempo válido'});
});