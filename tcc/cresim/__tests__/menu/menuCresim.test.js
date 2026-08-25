import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';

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


const RESPOSTAS = [];

// Cada submenu vira uma anotação, para o teste saber qual foi aberto.
const ABERTOS = [];

function anotar(nome){
    return async () => { ABERTOS.push(nome); };
}

mock.module('../../src/menu/perguntar.js', {
    namedExports: {
        perguntar: async () => RESPOSTAS.shift()
    }
});

mock.module('../../src/menu/mostrarInformacoes.js', { namedExports: { mostrarInformacoes: anotar('informacoes') } });
mock.module('../../src/menu/menuDormir.js', { namedExports: { menuDormir: anotar('dormir') } });
mock.module('../../src/menu/menuInteragir.js', { namedExports: { menuInteragir: anotar('interagir') } });
mock.module('../../src/menu/menuTrabalhar.js', { namedExports: { menuTrabalhar: anotar('trabalhar') } });
mock.module('../../src/menu/menuComprarItem.js', { namedExports: { menuComprarItem: anotar('comprar') } });
mock.module('../../src/menu/menuTreinar.js', { namedExports: { menuTreinar: anotar('treinar') } });
mock.module('../../src/menu/menuBanho.js', { namedExports: { menuBanho: anotar('banho') } });

const { menuCresim } = await import('../../src/menu/menuCresim.js');


let cresim;

beforeEach(() => {
    RESPOSTAS.length = 0;
    ABERTOS.length = 0;
    cresim = criarCresim('Elvis Presley', 'MUSICA');
});


async function escolher(...respostas){

    // O '0' no final faz o menu sair do laço.
    RESPOSTAS.push(...respostas, '0');

    const saida = capturarSaida();
    await menuCresim(cresim);
    saida.parar();

    return saida.texto();
}


test('deve mostrar todas as opções do Cresim', async () => {
    const texto = await escolher();

    assert.match(texto, /\[1\] .*Ver informações/);
    assert.match(texto, /\[2\] .*Dormir/);
    assert.match(texto, /\[3\] .*Interagir com outro Cresim/);
    assert.match(texto, /\[4\] .*Trabalhar/);
    assert.match(texto, /\[5\] .*Comprar item de habilidade/);
    assert.match(texto, /\[6\] .*Treinar habilidade/);
    assert.match(texto, /\[7\] .*Tomar banho/);
});


test('deve abrir o submenu de cada opção', async () => {
    await escolher('1', '2', '3', '4', '5', '6', '7');

    assert.deepEqual(ABERTOS, ['informacoes', 'dormir', 'interagir', 'trabalhar', 'comprar', 'treinar', 'banho']);
});


test('deve avisar quando a opção não existe', async () => {
    const texto = await escolher('99');

    assert.match(texto, /Opção inválida/);
    assert.deepEqual(ABERTOS, []);
});


// Sem passar pelo escolher(): o menu sai sozinho, antes de perguntar qualquer coisa.
test('não deve deixar jogar com um Cresim sem tempo de vida', async () => {
    cresim.vida = 0;

    const saida = capturarSaida();
    await menuCresim(cresim);
    saida.parar();

    assert.match(saida.texto(), /não tem mais tempo de vida/);
    assert.deepEqual(ABERTOS, []);
});


// Tenta trabalhar e treinar (bloqueados) e só depois dormir, que é o permitido.
test('sem energia o Cresim só deve conseguir dormir', async () => {
    cresim.energia = 0;

    const texto = await escolher('4', '6', '2');

    assert.deepEqual(ABERTOS, ['dormir']);
    assert.match(texto, /está sem energia e só pode dormir/);
});


test('sem energia ainda deve dar para ver as informações', async () => {
    cresim.energia = 0;

    await escolher('1');

    assert.deepEqual(ABERTOS, ['informacoes']);
});


test('não deve abrir ação nenhuma com o Cresim ocupado', async () => {
    cresim.ocupado = true;

    const texto = await escolher('4');

    assert.deepEqual(ABERTOS, []);
    assert.match(texto, /não pode realizar ações agora/);
});
