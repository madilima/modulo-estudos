import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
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

// Guarda quem foi aberto no menu do Cresim
const SELECIONADOS = [];

mock.module('../../src/menu/perguntar.js', {
    namedExports: {
        perguntar: async () => RESPOSTAS.shift()
    }
});

mock.module('../../src/menu/menuCresim.js', {
    namedExports: {
        menuCresim: async (cresim) => { SELECIONADOS.push(cresim.nome); }
    }
});

const { menuSelecionarCresim } = await import('../../src/menu/menuSelecionarCresim.js');


// A resposta é o número do Cresim na lista; sem resposta o menu sai antes de perguntar.
async function escolher(resposta){

    if (resposta !== undefined){
        RESPOSTAS.push(resposta);
    }

    const saida = capturarSaida();
    await menuSelecionarCresim();
    saida.parar();

    return saida.texto();
}


beforeEach(() => {
    RESPOSTAS.length = 0;
    SELECIONADOS.length = 0;
    cresims.length = 0;
});


test('deve avisar quando não existe nenhum Cresim', async () => {
    const texto = await escolher();

    assert.match(texto, /Nenhum Cresim criado ainda/);
    assert.deepEqual(SELECIONADOS, []);
});


test('deve abrir o menu do Cresim escolhido', async () => {
    cresims.push(
        criarCresim('Elvis Presley', 'MUSICA'),
        criarCresim('Van Gogh', 'PINTURA'));

    await escolher('2');

    assert.deepEqual(SELECIONADOS, ['Van Gogh']);
});


test('deve avisar quando o número não existe na lista', async () => {
    cresims.push(criarCresim('Elvis Presley', 'MUSICA'));

    const texto = await escolher('7');

    assert.match(texto, /Cresim inválido/);
    assert.deepEqual(SELECIONADOS, []);
});


test('não deve deixar jogar com um Cresim sem tempo de vida', async () => {
    const morto = criarCresim('Elvis Presley', 'MUSICA');
    morto.vida = 0;
    cresims.push(morto);

    const texto = await escolher('1');

    assert.match(texto, /não tem mais tempo de vida e não pode ser jogado/);
    assert.deepEqual(SELECIONADOS, []);
});


// A numeração segue a lista inteira: o morto continua ocupando a posição 1.
test('deve continuar deixando jogar com os outros Cresims vivos', async () => {
    const morto = criarCresim('Elvis Presley', 'MUSICA');
    morto.vida = 0;
    cresims.push(
        morto,
        criarCresim('Van Gogh', 'PINTURA'));


    await escolher('2');

    assert.deepEqual(SELECIONADOS, ['Van Gogh']);
});
