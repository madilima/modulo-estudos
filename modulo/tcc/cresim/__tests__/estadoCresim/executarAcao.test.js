import test from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { executarAcao } from '../../src/gameplay/executarAcao.js';


// Testes do executarAcao: trava o Cresim, roda a ação, espera o tempo gasto e libera.
// As ações são funções simples aqui — o que importa é o ciclo em volta delas.

test('deve executar a ação quando o Cresim estiver disponível', async () => {
    const cresim = criarCresim('Vincent van Gogh', 'PINTURA');

    let executou = false;

    await executarAcao(cresim, () => {
        executou = true;
    });

    assert.equal(executou, true);
});


test('deve deixar o Cresim ocupado durante a ação', async () => {
    const cresim = criarCresim('Vincent van Gogh', 'PINTURA');

    // Captura o valor de dentro da ação, já que depois o Cresim é liberado.
    let estavaOcupado = false;

    await executarAcao(cresim, () => {
        estavaOcupado = cresim.ocupado;
    });

    assert.equal(estavaOcupado, true);
});


test('deve liberar o Cresim depois da ação', async () => {
    const cresim = criarCresim('Vincent van Gogh', 'PINTURA');

    await executarAcao(cresim, () => {
        cresim.vida -= 1;
    });

    assert.equal(cresim.ocupado, false);
});


test('não deve executar ação de Cresim ocupado', async () => {
    const cresim = criarCresim('Vincent van Gogh', 'PINTURA');

    cresim.ocupado = true;

    let executou = false;

    await executarAcao(cresim, () => {
        executou = true;
    });

    assert.equal(executou, false);
    assert.equal(cresim.ocupado, true);
});


test('deve consumir a vida durante a ação', async () => {
    const cresim = criarCresim('Vincent van Gogh', 'PINTURA');

    const vidaInicial = cresim.vida;

    await executarAcao(cresim, () => {
        cresim.vida -= 100;
    });

    assert.equal(cresim.vida, vidaInicial - 100);
});


test('não deve esperar quando a ação não consumir vida', async () => {
    const cresim = criarCresim('Vincent van Gogh', 'PINTURA');

    const vidaInicial = cresim.vida;

    await executarAcao(cresim, () => {});

    assert.equal(cresim.vida, vidaInicial);
    assert.equal(cresim.ocupado, false);
});


// O erro é capturado dentro do executarAcao, então o teste não usa assert.throws.
test('deve liberar o Cresim quando a ação gerar erro', async () => {
    const cresim = criarCresim('Vincent van Gogh', 'PINTURA');

    await executarAcao(cresim, () => {
        throw new Error('Erro proposital');
    });

    assert.equal(cresim.ocupado, false);
});