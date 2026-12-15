import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import { cresims } from '../../src/stores/cresims.js';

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

const RESPOSTAS = [];

mock.module('../../src/menu/perguntar.js', {
    namedExports: {
        perguntar: async () => RESPOSTAS.shift()
    }
});

// Sem isso o teste gravaria por cima do jogo salvo de verdade.
mock.module('../../src/stores/cresims.js', {
    namedExports: {
        cresims,
        salvarCresims: () => {}
    }
});

const { menuCriarCresim } = await import('../../src/menu/menuCriarCresim.js');


// As respostas são, na ordem: nome digitado e depois a aspiração (número ou texto).
async function criarComSaida(...respostas){

    RESPOSTAS.push(...respostas);

    const saida = capturarSaida();
    await menuCriarCresim();
    saida.parar();

    return saida.texto();
}


beforeEach(() => {
    RESPOSTAS.length = 0;
    cresims.length = 0;
});


test('deve listar as aspirações disponíveis', async () => {
    const texto = await criarComSaida('Elvis Presley', '5');

    assert.match(texto, /Escolha uma das Aspirações disponíveis para o seu Cresim:/);
    assert.match(texto, /\[1\] GASTRONOMIA/);
    assert.match(texto, /\[2\] PINTURA/);
    assert.match(texto, /\[3\] JOGOS/);
    assert.match(texto, /\[4\] JARDINAGEM/);
    assert.match(texto, /\[5\] MUSICA/);
});


test('deve criar o Cresim escolhendo a aspiração pelo número', async () => {
    const texto = await criarComSaida('Elvis Presley', '3');

    assert.equal(cresims.length, 1);
    assert.equal(cresims[0].nome, 'Elvis Presley');
    assert.equal(cresims[0].aspiracao, 'JOGOS');
    assert.match(texto, /Elvis Presley foi criado com sucesso! Aspiração: JOGOS/);
});


test('deve criar o Cresim escolhendo a aspiração pelo nome', async () => {
    await criarComSaida('Elvis Presley', 'musica');

    assert.equal(cresims[0].aspiracao, 'MUSICA');
});


test('não deve criar o Cresim com aspiração inválida', async () => {
    const texto = await criarComSaida('Elvis Presley', 'banana');

    assert.equal(cresims.length, 0);
    assert.match(texto, /Aspiração passada é inválida/);
});


// Número fora da lista cai no fallback e é tratado como nome de aspiração inválido.
test('não deve criar o Cresim com número fora da lista', async () => {
    await criarComSaida('Elvis Presley', '9');

    assert.equal(cresims.length, 0);
});


test('não deve criar o Cresim sem nome', async () => {
    const texto = await criarComSaida('   ', 'MUSICA');

    assert.equal(cresims.length, 0);
    assert.match(texto, /Nome passado é inválido/);
});


test('deve permitir criar vários Cresims', async () => {
    await criarComSaida('Elvis Presley', 'MUSICA');
    await criarComSaida('Van Gogh', 'PINTURA');

    assert.deepEqual(cresims.map((cresim) => cresim.nome), ['Elvis Presley', 'Van Gogh']);
});
