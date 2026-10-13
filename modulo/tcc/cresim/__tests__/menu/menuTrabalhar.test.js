import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';

// devolve uma da API para o teste não depender da internet.
const EMPREGOS = [
    {
        id: 1,
        cargo: 'Assistente do Jacquin',
        categoria: 'GASTRONOMIA',
        salario: [
            { nivel: 'JUNIOR', valor: 130 },
            { nivel: 'PLENO', valor: 220 },
            { nivel: 'SENIOR', valor: 280 }
        ]
    },
    {
        id: 2,
        cargo: 'Jogador de Dota',
        categoria: 'JOGOS',
        salario: [
            { nivel: 'JUNIOR', valor: 160 },
            { nivel: 'PLENO', valor: 250 },
            { nivel: 'SENIOR', valor: 340 }
        ]
    }
];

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

// Um executarAcao de mentira: roda a ação, mas sem esperar o tempo dela.
// Sem isso o teste ficaria parado 20 segundos numa jornada de trabalho.
function executarAcaoSemEsperar(cresim, acao){

    return Promise.resolve()
        .then(() => acao())
        .catch((error_) => { console.log(`\n${error_.message}`); });
}


// O menu lê o teclado pelo perguntar, então trocamos ele
// por uma lista de respostas prontas.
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

mock.module('../../src/services/request/request-method.js', {
    defaultExport: async () => EMPREGOS
});

const { menuTrabalhar } = await import('../../src/menu/menuTrabalhar.js');


let cresim;

beforeEach(() => {
    RESPOSTAS.length = 0;
    cresim = criarCresim('Elvis Presley', 'GASTRONOMIA');
});


async function trabalharComSaida(...respostas){

    RESPOSTAS.push(...respostas);

    const saida = capturarSaida();
    await menuTrabalhar(cresim);
    saida.parar();

    return saida.texto();
}


test('deve listar os empregos com cargo e categoria', async () => {
    const texto = await trabalharComSaida('0');

    assert.match(texto, /┠ \[1\] Assistente do Jacquin \(GASTRONOMIA\)/);
    assert.match(texto, /┠ \[2\] Jogador de Dota \(JOGOS\)/);
});


// Energia cheia (32) garante a jornada inteira: 20000ms, 10 de energia e o salário integral.
test('deve trabalhar a jornada completa e receber o salário', async () => {
    const vidaInicial = cresim.vida;

    const texto = await trabalharComSaida('1');

    // 1500 iniciais + 130 do salário JUNIOR.
    assert.equal(cresim.cresceleons, 1630);
    assert.equal(cresim.energia, 22);
    assert.equal(cresim.pontosDeHigiene, 24);
    assert.equal(cresim.vida, vidaInicial - 20000);
    assert.match(texto, /trabalhou como Assistente do Jacquin \(JUNIOR\) por 20000ms/);
});


test('deve pagar pelo nível do Cresim na categoria do emprego', async () => {
    // SENIOR em jogos, mas o emprego escolhido é de gastronomia
    cresim.pontuacoesAspiracoes = { JOGOS: 30 };

    await trabalharComSaida('1');

    assert.equal(cresim.cresceleons, 1630);
});


// Mesma pontuação do teste anterior, mas agora no emprego de JOGOS: 1500 + 340.
test('deve pagar salário de SENIOR no emprego da mesma categoria', async () => {
    cresim.pontuacoesAspiracoes = { JOGOS: 30 };

    const texto = await trabalharComSaida('2');

    assert.equal(cresim.cresceleons, 1840);
    assert.match(texto, /\(SENIOR\)/);
});


test('não deve trabalhar com 4 ou menos pontos de energia', async () => {
    cresim.energia = 4;

    const texto = await trabalharComSaida('1');

    assert.equal(cresim.cresceleons, 1500);
    assert.match(texto, /Energia insuficiente para trabalhar/);
});


test('deve encurtar a jornada quando falta energia', async () => {
    cresim.energia = 10;
    const vidaInicial = cresim.vida;

    const texto = await trabalharComSaida('1');

    // 10 - 2 = 8 pontos de energia x 2000ms = 16000ms
    assert.equal(cresim.vida, vidaInicial - 16000);
    assert.equal(cresim.energia, 2);
    assert.match(texto, /por 16000ms/);
});


test('deve voltar sem trabalhar na opção 0', async () => {
    await trabalharComSaida('0');

    assert.equal(cresim.energia, 32);
    assert.equal(cresim.cresceleons, 1500);
});


test('deve avisar quando o emprego escolhido não existe', async () => {
    const texto = await trabalharComSaida('9');

    assert.match(texto, /Emprego inválido/);
    assert.equal(cresim.cresceleons, 1500);
});
