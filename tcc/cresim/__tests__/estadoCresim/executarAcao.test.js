import test from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { executarAcao } from '../../src/gameplay/executarAcao.js';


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


test('deve liberar o Cresim quando a ação gerar erro', async () => {
    const cresim = criarCresim('Vincent van Gogh', 'PINTURA');

    await executarAcao(cresim, () => {
        throw new Error('Erro proposital');
    });

    assert.equal(cresim.ocupado, false);
});