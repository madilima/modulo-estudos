import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { cresims } from '../../src/stores/cresims.js';

// Troca o console.log por um que guarda as linhas
function capturarSaida(){

    const LINHAS = [];
    const ORIGINAL = console.log;

    console.log = (...partes) => {
        LINHAS.push(partes.join(' '));
    };
    console.error = (...partes) => {
        LINHAS.push(partes.join(' '));
    }

    return {
        texto: () => LINHAS.join('\n'),
        parar: () => { console.log = ORIGINAL; }
    };
}

// Fila de respostas do jogador; o perguntar() falso devolve uma por chamada.
const RESPOSTAS = [];

mock.module('../../src/menu/perguntar.js', {
    namedExports: {
        perguntar: async () => RESPOSTAS.shift()
    }
});

// Apaga só a lista da memória, sem mexer no jogo salvo de verdade.
mock.module('../../src/stores/cresims.js', {
    namedExports: {
        cresims,
        salvarCresims: () => {},
        apagarCresims: () => { cresims.length = 0; }
    }
});

const { menuApagarJogoSalvo } = await import('../../src/menu/menuApagarJogoSalvo.js');


// Abre o menu já com a resposta na fila (sem resposta = nem chega a perguntar).
async function responderComSaida(resposta){

    if (resposta !== undefined){
        RESPOSTAS.push(resposta);
    }

    const saida = capturarSaida();
    await menuApagarJogoSalvo();
    saida.parar();

    return saida.texto();
}


beforeEach(() => {
    RESPOSTAS.length = 0;
    cresims.length = 0;
});


test('deve avisar quando não existe jogo salvo', async () => {
    const texto = await responderComSaida();

    assert.match(texto, /Não existe jogo salvo para apagar/);
});


test('deve apagar quando o jogador confirmar com s', async () => {
    cresims.push(criarCresim('Elvis Presley', 'MUSICA'));

    const texto = await responderComSaida('s');

    assert.equal(cresims.length, 0);
    assert.match(texto, /Jogo salvo apagado/);
});


test('deve aceitar o S maiúsculo e com espaços', async () => {
    cresims.push(criarCresim('Elvis Presley', 'MUSICA'));

    await responderComSaida('  S  ');

    assert.equal(cresims.length, 0);
});


test('não deve apagar quando o jogador responder n', async () => {
    cresims.push(criarCresim('Elvis Presley', 'MUSICA'));

    const texto = await responderComSaida('n');

    assert.equal(cresims.length, 1);
    assert.match(texto, /Nada foi apagado/);
});


test('deve avisar quantos Cresims serão apagados', async () => {
    cresims.push(
        criarCresim('Elvis Presley', 'MUSICA'),
        criarCresim('Van Gogh', 'PINTURA'));

    const texto = await responderComSaida('n');

    assert.match(texto, /apagar 2 Cresim/);
});
