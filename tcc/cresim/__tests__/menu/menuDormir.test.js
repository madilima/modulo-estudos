import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';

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

// Um executarAcao de mentira
// Sem isso o teste ficaria parado esperando o Cresim dormir.
function executarAcaoSemEsperar(cresim, acao){

    return Promise.resolve()
        .then(() => acao())
        .catch((error_) => { console.log(`\n${error_.message}`); });
}


const RESPOSTAS = [];

mock.module('../../src/menu/perguntar.js', {
    namedExports: {
        perguntar: async () => RESPOSTAS.shift()
    }
});

mock.module('../../src/gameplay/executarAcao.js', {
    namedExports: {
        executarAcao: executarAcaoSemEsperar
    }
});

const { menuDormir } = await import('../../src/menu/menuDormir.js');


// As respostas são a opção do menu e, na opção 3, o tempo em ms.
async function dormirComSaida(cresim, ...respostas){

    RESPOSTAS.push(...respostas);

    const saida = capturarSaida();
    await menuDormir(cresim);
    saida.parar();

    return saida.texto();
}


beforeEach(() => {
    RESPOSTAS.length = 0;
});


// Com 22 de energia faltam 10 pontos, que dois blocos (10.000ms) já cobrem.
test('deve mostrar a energia atual e quanto tempo falta para encher', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.energia = 22;

    const texto = await dormirComSaida(cresim, '0');

    assert.match(texto, /EnergiaAtual.*22\/32/);
    assert.match(texto, /\[2\].*Dormir até recuperar toda a energia \(10000ms\)/);
});


test('a soneca deve dormir 5000ms e dar 4 pontos de energia', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.energia = 20;
    const vidaInicial = cresim.vida;

    await dormirComSaida(cresim, '1');

    assert.equal(cresim.energia, 24);
    assert.equal(cresim.vida, vidaInicial - 5000);
});


test('dormir completo deve encher a energia', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.energia = 10;

    await dormirComSaida(cresim, '2');

    assert.equal(cresim.energia, 32);
});


test('deve dormir o tempo escolhido pelo jogador', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.energia = 10;
    const vidaInicial = cresim.vida;

    const texto = await dormirComSaida(cresim, '3', '10000');

    assert.equal(cresim.energia, 20);
    assert.equal(cresim.vida, vidaInicial - 10000);
    assert.match(texto, /Dormiu 10000ms e ganhou 10 pontos de energia/);
});


test('não deve dormir um tempo que não é múltiplo de 5000ms', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.energia = 10;
    const vidaInicial = cresim.vida;

    const texto = await dormirComSaida(cresim, '3', '7000');

    assert.equal(cresim.energia, 10);
    assert.equal(cresim.vida, vidaInicial);
    assert.match(texto, /deve ser múltiplo de 5000ms/);
});


// Cresim recém-criado já vem com energia cheia, então a soneca é recusada.
test('não deve dormir quando a energia já está cheia', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    const vidaInicial = cresim.vida;

    const texto = await dormirComSaida(cresim, '1');

    assert.equal(cresim.vida, vidaInicial);
    assert.match(texto, /já está com a energia no máximo/);
});


test('deve voltar sem dormir na opção 0', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.energia = 10;

    await dormirComSaida(cresim, '0');

    assert.equal(cresim.energia, 10);
});


test('deve avisar quando a opção não existe', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.energia = 10;

    const texto = await dormirComSaida(cresim, '9');

    assert.match(texto, /Opção inválida/);
    assert.equal(cresim.energia, 10);
});
