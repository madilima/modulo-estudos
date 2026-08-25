import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';

// Define os itens disponíveis para cada habilidade, para o teste não depender de uma API externa.
const ITENS = {
    GASTRONOMIA: [
        { id: 1, nome: 'Makita cortadora de cebola', pontos: 3, preco: 1800 },
        { id: 2, nome: 'Frigideira da Polishop', pontos: 5, preco: 3200 }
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

//roda a ação, mas sem esperar o tempo dela.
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

mock.module('../../src/services/request/request-method.js', {
    defaultExport: async () => ITENS
});

const { menuComprarItem } = await import('../../src/menu/menuComprarItem.js');


let cresim;

beforeEach(() => {
    RESPOSTAS.length = 0;
    cresim = criarCresim('Elvis Presley', 'GASTRONOMIA');
});


// As respostas são, na ordem: habilidade escolhida e depois item escolhido.
async function comprarComSaida(...respostas){

    RESPOSTAS.push(...respostas);

    const saida = capturarSaida();
    await menuComprarItem(cresim);
    saida.parar();

    return saida.texto();
}


// O '99' no item serve só para sair do menu depois que a lista já foi impressa.
test('deve listar as habilidades e os itens com preço e pontos', async () => {
    const texto = await comprarComSaida('1', '99');

    assert.match(texto, /\[1\] GASTRONOMIA/);
    assert.match(texto, /\[1\] Makita cortadora de cebola \(3 pontos, 1800 Cresceleons\)/);
});


test('deve comprar o item e descontar os Cresceleons', async () => {
    cresim.cresceleons = 2000;

    await comprarComSaida('1', '1');

    assert.equal(cresim.inventario.length, 1);
    assert.equal(cresim.inventario[0].nome, 'Makita cortadora de cebola');
    assert.equal(cresim.cresceleons, 200);
});


test('não deve comprar sem Cresceleons suficientes', async () => {
    cresim.cresceleons = 100;

    const texto = await comprarComSaida('1', '1');

    assert.equal(cresim.inventario.length, 0);
    assert.equal(cresim.cresceleons, 100);
    assert.match(texto, /Cresceleons insuficientes para comprar o item/);
});


test('deve voltar sem comprar na opção 0', async () => {
    await comprarComSaida('0');

    assert.equal(cresim.inventario.length, 0);
});


test('deve avisar quando a habilidade escolhida não existe', async () => {
    const texto = await comprarComSaida('9');

    assert.match(texto, /Habilidade inválida/);
});


test('deve avisar quando o item escolhido não existe', async () => {
    const texto = await comprarComSaida('1', '9');

    assert.equal(cresim.inventario.length, 0);
    assert.match(texto, /Item inválido/);
});


// JOGOS foi deixado vazio de propósito na lista fixa lá em cima.
test('deve avisar quando a categoria não tem nenhum item', async () => {
    const texto = await comprarComSaida('3');

    assert.match(texto, /Não há itens de JOGOS para comprar/);
});
