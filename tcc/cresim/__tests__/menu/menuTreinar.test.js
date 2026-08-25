import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';

// devolve uma da API para o teste não depender da internet.
const ITENS = {
    GASTRONOMIA: [
        { id: 1, nome: 'Makita cortadora de cebola', pontos: 3, preco: 1800 }
    ],
    PINTURA: [
        { id: 1, nome: 'Lápis mordido', pontos: 3, preco: 1200 }
    ],
    JOGOS: [],
    JARDINAGEM: [
        { id: 1, nome: 'Pá quebrada', pontos: 3, preco: 1000 }
    ],
    MUSICA: [
        { id: 1, nome: 'Flauta doce', pontos: 3, preco: 1100 }
    ]
};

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
// Sem isso o teste ficaria parado esperando os 8000ms do treino.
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
    defaultExport: async () => ITENS
});

const { menuTreinar } = await import('../../src/menu/menuTreinar.js');


let cresim;

beforeEach(() => {
    RESPOSTAS.length = 0;
    cresim = criarCresim('Elvis Presley', 'GASTRONOMIA');
});


async function treinarComSaida(...respostas){

    RESPOSTAS.push(...respostas);

    const saida = capturarSaida();
    await menuTreinar(cresim);
    saida.parar();

    return saida.texto();
}


test('deve avisar quando o Cresim não tem itens', async () => {
    const texto = await treinarComSaida();

    assert.match(texto, /não tem nenhum item para treinar/);
});


test('deve listar os itens do inventário', async () => {
    cresim.inventario.push(ITENS.PINTURA[0]);

    const texto = await treinarComSaida('0');

    assert.match(texto, /\[1\] Lápis mordido \(3 pontos\)/);
});


// Item de PINTURA num Cresim de GASTRONOMIA: sem bônus, pontua só os 3 do item.
// Confere também os custos fixos do treino: -4 energia, -2 higiene, -8000ms.
test('deve treinar e somar os pontos da habilidade do item', async () => {
    cresim.inventario.push(ITENS.PINTURA[0]);
    const vidaInicial = cresim.vida;

    await treinarComSaida('1');

    assert.equal(cresim.pontuacoesAspiracoes['PINTURA'], 3);
    assert.equal(cresim.senioridadeAspiracoes['PINTURA'], 'JUNIOR');
    assert.equal(cresim.energia, 28);
    assert.equal(cresim.pontosDeHigiene, 26);
    assert.equal(cresim.vida, vidaInicial - 8000);
});


test('deve somar +1 ponto quando o item é da aspiração do Cresim', async () => {
    cresim.inventario.push(ITENS.GASTRONOMIA[0]);

    await treinarComSaida('1');

    // O item vale 3 pontos + 1 por ser a aspiração
    assert.equal(cresim.pontuacoesAspiracoes['GASTRONOMIA'], 4);
});


test('não deve treinar sem energia suficiente', async () => {
    cresim.inventario.push(ITENS.PINTURA[0]);
    cresim.energia = 4;

    const texto = await treinarComSaida('1');

    assert.equal(cresim.pontuacoesAspiracoes['PINTURA'], undefined);
    assert.match(texto, /Energia insuficiente para treinar/);
});


test('não deve treinar sem higiene suficiente', async () => {
    cresim.inventario.push(ITENS.PINTURA[0]);
    cresim.pontosDeHigiene = 1;

    const texto = await treinarComSaida('1');

    assert.equal(cresim.pontuacoesAspiracoes['PINTURA'], undefined);
    assert.match(texto, /Higiene insuficiente para treinar/);
});


test('deve voltar sem treinar na opção 0', async () => {
    cresim.inventario.push(ITENS.PINTURA[0]);

    await treinarComSaida('0');

    assert.equal(cresim.energia, 32);
});


test('deve avisar quando o item escolhido não existe', async () => {
    cresim.inventario.push(ITENS.PINTURA[0]);

    const texto = await treinarComSaida('7');

    assert.match(texto, /Item inválido/);
    assert.equal(cresim.energia, 32);
});
