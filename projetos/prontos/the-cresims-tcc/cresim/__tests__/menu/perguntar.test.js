import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { cresims } from '../../src/stores/cresims.js';

// Troca o console.log por um que guarda as linhas, para conferir as mensagens.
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


// O perguntar lê o teclado pelo useQuestion, então trocamos ele
// por uma lista de respostas prontas.
const RESPOSTAS = [];

mock.module('../../src/menu/use-question.js', {
    namedExports: {
        useQuestion: async () => RESPOSTAS.shift()
    }
});

// Sem isso o teste gravaria por cima do jogo salvo de verdade.
mock.module('../../src/stores/cresims.js', {
    namedExports: {
        cresims,
        salvarCresims: () => {}
    }
});

const { perguntar } = await import('../../src/menu/perguntar.js');


beforeEach(() => {
    RESPOSTAS.length = 0;
    cresims.length = 0;
});


test('deve devolver a resposta digitada', async () => {
    RESPOSTAS.push('Elvis Presley');

    const resposta = await perguntar('Qual o nome?');

    assert.equal(resposta, 'Elvis Presley');
});


// Duas respostas na fila: o cheat é consumido e a pergunta se repete até vir o '1'.
test('deve aplicar o cheat e perguntar de novo', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresims.push(cresim);

    RESPOSTAS.push('SORTENAVIDA', '1');

    const saida = capturarSaida();
    const resposta = await perguntar('Escolha uma opção:', cresim);
    saida.parar();

    assert.equal(cresim.cresceleons, 2500);
    assert.equal(resposta, '1');
    assert.match(saida.texto(), /Cheat SORTENAVIDA ativado/);
});


test('deve aceitar o cheat em minúsculo e com espaços', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.pontosDeHigiene = 10;
    cresims.push(cresim);

    RESPOSTAS.push('  desodorante  ', '0');

    const saida = capturarSaida();
    await perguntar('Escolha uma opção:', cresim);
    saida.parar();

    assert.equal(cresim.pontosDeHigiene, 25);
});


test('deve aplicar vários cheats seguidos', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresims.push(cresim);

    RESPOSTAS.push('SORTENAVIDA', 'SORTENAVIDA', '2');

    const saida = capturarSaida();
    const resposta = await perguntar('Escolha uma opção:', cresim);
    saida.parar();

    assert.equal(cresim.cresceleons, 3500);
    assert.equal(resposta, '2');
});


test('não deve fazer nada quando não há Cresim selecionado', async () => {
    RESPOSTAS.push('SORTENAVIDA', '3');

    const saida = capturarSaida();
    const resposta = await perguntar('Escolha uma opção:');
    saida.parar();

    assert.match(saida.texto(), /Não foi encontrado nenhum Cresim selecionado, o cheat não fez nada\./);
    assert.equal(resposta, '3');
});


// 'SORTE' não está na lista de cheats, então é devolvido como resposta comum.
test('não deve tratar um texto qualquer como cheat', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresims.push(cresim);

    RESPOSTAS.push('SORTE');

    const resposta = await perguntar('Escolha uma opção:', cresim);

    assert.equal(resposta, 'SORTE');
    assert.equal(cresim.cresceleons, 1500);
});
