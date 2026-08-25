import { test, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';

// Verifica se os menus que dependem da API avisam o jogador em vez de quebrar.

function capturarSaida(){

    const LINHAS = [];
    const ORIGINAL = console.log;

    console.log = (...partes) => {
        LINHAS.push(partes.join(' '));
    };
    console.error = (...partes) => {
        LINHAS.push(partes.join(' ')); }

    return {
        texto: () => LINHAS.join('\n'),
        parar: () => { console.log = ORIGINAL; }
    };
}


mock.module('../../src/menu/perguntar.js', {
    namedExports: {
        perguntar: async () => '0'
    }
});

// Simula a API fora do ar.
mock.module('../../src/services/request/request-method.js', {
    defaultExport: async () => { throw new Error('sem internet'); }
});

const { menuTrabalhar } = await import('../../src/menu/menuTrabalhar.js');
const { menuComprarItem } = await import('../../src/menu/menuComprarItem.js');


test('o menu de trabalho deve avisar quando não consegue carregar os empregos', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');

    const saida = capturarSaida();
    await menuTrabalhar(cresim);
    saida.parar();

    assert.match(saida.texto(), /Não foi possível carregar os empregos/);
    // O saldo intacto prova que o menu saiu antes de qualquer ação.
    assert.equal(cresim.cresceleons, 1500);
});


test('a loja deve avisar quando não consegue carregar os itens', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');

    const saida = capturarSaida();
    await menuComprarItem(cresim);
    saida.parar();

    assert.match(saida.texto(), /Não foi possível carregar os itens/);
    assert.equal(cresim.inventario.length, 0);
});
