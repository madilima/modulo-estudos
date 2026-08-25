import { test, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import criarCresim from '../../src/cresim/criacao.js';
import { cresims, carregarCresims, salvarCresims, apagarCresims } from '../../src/stores/cresims.js';
import { useLocalStorage } from '../../src/services/use-local-storage.js';

// Cada teste usa uma pasta temporária propria, assim nenhum teste grava,por cima do save do jogo nem do save de outro teste.
const PASTAS_CRIADAS = [];

function novaPasta(){
    const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'the-cresims-teste-'));
    PASTAS_CRIADAS.push(pasta);
    return pasta;
}

// A lista é global: começa vazia em todo teste.
beforeEach(() => {
    cresims.length = 0;
});

// Limpa as pastas temporárias no fim da suíte.
after(() => {
    for (const pasta of PASTAS_CRIADAS){
        fs.rmSync(pasta, { recursive: true, force: true });
    }
});


test('deve salvar e carregar os Cresims entre uma sessão e outra', () => {
    const PASTA = novaPasta();
    cresims.push(criarCresim('Elvis Presley', 'MUSICA'));
    salvarCresims(PASTA);

    // Simula o jogo sendo fechado e aberto de novo
    cresims.length = 0;
    carregarCresims(PASTA);

    assert.equal(cresims.length, 1);
    assert.equal(cresims[0].nome, 'Elvis Presley');
    assert.equal(cresims[0].aspiracao, 'MUSICA');
});


test('deve manter vários Cresims salvos ao mesmo tempo', () => {
    const PASTA = novaPasta();
    cresims.push(
        criarCresim('Elvis Presley', 'MUSICA'),
        criarCresim('Vincent van Gogh', 'PINTURA'),
        criarCresim('Genivaldo', 'GASTRONOMIA'));
    salvarCresims(PASTA);

    cresims.length = 0;
    carregarCresims(PASTA);

    assert.equal(cresims.length, 3);
    assert.deepEqual(cresims.map((cresim) => cresim.nome), ['Elvis Presley', 'Vincent van Gogh', 'Genivaldo']);
    assert.equal(cresims[1].aspiracao, 'PINTURA');
});


test('deve guardar o tempo de vida gasto mesmo com o jogo fechado', () => {
    const PASTA = novaPasta();
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.vida = 3600000 - 20000;
    cresim.dia = 1;
    cresim.energia = 22;
    cresim.pontosDeHigiene = 24;
    cresim.cresceleons = 1630;

    cresims.push(cresim);
    salvarCresims(PASTA);

    cresims.length = 0;
    carregarCresims(PASTA);

    assert.equal(cresims[0].vida, 3580000);
    assert.equal(cresims[0].dia, 1);
    assert.equal(cresims[0].energia, 22);
    assert.equal(cresims[0].pontosDeHigiene, 24);
    assert.equal(cresims[0].cresceleons, 1630);
});


test('deve guardar o relacionamento dos dois Cresims envolvidos', () => {
    const PASTA = novaPasta();
    const elvis = criarCresim('Elvis Presley', 'MUSICA');
    const freddie = criarCresim('Freddie Mercury', 'MUSICA');

    elvis.relacionamentos['Freddie Mercury'] = 12;
    freddie.relacionamentos['Elvis Presley'] = 12;

    cresims.push(elvis, freddie);
    salvarCresims(PASTA);

    cresims.length = 0;
    carregarCresims(PASTA);

    assert.equal(cresims[0].relacionamentos['Freddie Mercury'], 12);
    assert.equal(cresims[1].relacionamentos['Elvis Presley'], 12);
});


// Regra do completarCresim: ninguém continua ocupado depois de fechar o jogo.
test('deve carregar o Cresim livre mesmo se ele foi salvo ocupado', () => {
    const PASTA = novaPasta();
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.ocupado = true;

    cresims.push(cresim);
    salvarCresims(PASTA);

    cresims.length = 0;
    carregarCresims(PASTA);

    assert.equal(cresims[0].ocupado, false);
});


test('deve completar os campos que faltam em um save antigo', () => {
    const PASTA = novaPasta();
    // Save feito antes de existirem os campos de higiene, inventário e habilidades
    const LOCAL_STORAGE = useLocalStorage(PASTA);
    LOCAL_STORAGE.setObject('cresims', [{ nome: 'Antigo', aspiracao: 'JOGOS', vida: 100000, energia: 0 }]);

    carregarCresims(PASTA);

    // Energia 0 e vida 100000 vieram do save e são preservados;
    // o resto é preenchido com os valores padrão.
    assert.equal(cresims[0].energia, 0);
    assert.equal(cresims[0].vida, 100000);
    assert.equal(cresims[0].pontosDeHigiene, 28);
    assert.equal(cresims[0].cresceleons, 1500);
    assert.deepEqual(cresims[0].inventario, []);
    assert.deepEqual(cresims[0].relacionamentos, {});
});


test('deve apagar o jogo salvo', () => {
    const PASTA = novaPasta();
    cresims.push(criarCresim('Elvis Presley', 'MUSICA'));
    salvarCresims(PASTA);

    apagarCresims(PASTA);
    carregarCresims(PASTA);

    assert.equal(cresims.length, 0);
});
