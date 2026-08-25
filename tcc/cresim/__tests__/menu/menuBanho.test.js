import { test, mock } from 'node:test';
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

// Sem isso o teste ficaria parado esperando os 3000ms do banho.
function executarAcaoSemEsperar(cresim, acao){

    return Promise.resolve()
        .then(() => acao())
        .catch((error_) => { console.log(`\n${error_.message}`); });
}


mock.module('../../src/gameplay/executarAcao.js', {
    namedExports: {
        executarAcao: executarAcaoSemEsperar
    }
});

const { menuBanho } = await import('../../src/menu/menuBanho.js');


// Abre o menu de banho e devolve o que foi impresso.
async function banharComSaida(cresim){

    const saida = capturarSaida();
    await menuBanho(cresim);
    saida.parar();

    return saida.texto();
}


test('deve recuperar toda a higiene, cobrar 10 Cresceleons e gastar 3000ms', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.pontosDeHigiene = 5;
    const vidaInicial = cresim.vida;

    const texto = await banharComSaida(cresim);

    assert.equal(cresim.pontosDeHigiene, 28);
    assert.equal(cresim.cresceleons, 1490);
    assert.equal(cresim.vida, vidaInicial - 3000);
    assert.match(texto, /tomou banho e ficou limpinho/);
});


test('deve mostrar o preço e o tempo do banho antes', async () => {
    const texto = await banharComSaida(criarCresim('Elvis Presley', 'MUSICA'));

    assert.match(texto, /custa 10 Cresceleons e leva 3000ms/);
});


test('não deve tomar banho sem Cresceleons suficientes', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.cresceleons = 5;
    cresim.pontosDeHigiene = 5;

    const texto = await banharComSaida(cresim);

    assert.equal(cresim.pontosDeHigiene, 5);
    assert.equal(cresim.cresceleons, 5);
    assert.match(texto, /Cresceleons insuficientes para o banho/);
});


test('não deve tomar banho sem tempo de vida suficiente', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.vida = 2000;
    cresim.pontosDeHigiene = 5;

    const texto = await banharComSaida(cresim);

    assert.equal(cresim.vida, 2000);
    assert.match(texto, /Tempo de vida insuficiente para um banho/);
});
