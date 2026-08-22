import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { cresims } from '../../src/stores/cresims.js';
import { listarCresims } from '../../src/menu/listarCresims.js';

function capturarSaida(){

    const LINHAS = [];
    const ORIGINAL = console.log;

    console.log = (...partes) => {
        LINHAS.push(partes.join(' '));
    };

    return {
        texto: () => LINHAS.join('\n'),
        parar: () => { console.log = ORIGINAL; }
    };
}



beforeEach(() => {
    cresims.length = 0;
});


test('deve avisar quando não existe nenhum Cresim', () => {
    const saida = capturarSaida();
    listarCresims();
    saida.parar();

    assert.match(saida.texto(), /Nenhum Cresim criado ainda/);
});


test('deve listar os Cresims numerados com a aspiração', () => {
    cresims.push(criarCresim('Elvis Presley', 'MUSICA'));
    cresims.push(criarCresim('Van Gogh', 'PINTURA'));

    const saida = capturarSaida();
    listarCresims();
    saida.parar();

    assert.match(saida.texto(), /1 - Elvis Presley \(MUSICA\)/);
    assert.match(saida.texto(), /2 - Van Gogh \(PINTURA\)/);
});


test('deve mostrar quem está vivo e quem está morto', () => {
    const vivo = criarCresim('Elvis Presley', 'MUSICA');
    const morto = criarCresim('Van Gogh', 'PINTURA');
    morto.vida = 0;

    cresims.push(vivo, morto);

    const saida = capturarSaida();
    listarCresims();
    saida.parar();

    assert.match(saida.texto(), /Elvis Presley \(MUSICA\) - vivo/);
    assert.match(saida.texto(), /Van Gogh \(PINTURA\) - morto/);
});
