import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import { obterVelocidade, definirVelocidade, VELOCIDADES } from '../../src/gameplay/velocidade.js';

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

const { menuVelocidade } = await import('../../src/menu/menuVelocidade.js');


async function escolher(resposta){

    RESPOSTAS.push(resposta);

    const saida = capturarSaida();
    await menuVelocidade();
    saida.parar();

    return saida.texto();
}


// A velocidade é um estado global do módulo: volta para 1x antes de cada teste.
beforeEach(() => {
    RESPOSTAS.length = 0;
    definirVelocidade(1);
});


test('deve listar as velocidades disponíveis e a atual', async () => {
    const texto = await escolher('0');

    assert.match(texto, /velocidade atual: 1x/);
    assert.match(texto, /\[1\] .*1x/);
    assert.match(texto, /\[2\] .*2x/);
    assert.match(texto, /\[3\] .*4x/);
    
});


test('deve trocar a velocidade pela opção escolhida', async () => {
    const texto = await escolher('2');

    assert.equal(obterVelocidade(), VELOCIDADES[1]);
    assert.match(texto, /Velocidade alterada para/);
});


test('deve voltar sem mudar nada na opção 0', async () => {
    await escolher('0');

    assert.equal(obterVelocidade(), 1);
});


test('deve avisar quando a opção não existe na lista', async () => {
    const texto = await escolher('99');

    assert.equal(obterVelocidade(), 1);
    assert.match(texto, /Velocidade inválida/);
});
