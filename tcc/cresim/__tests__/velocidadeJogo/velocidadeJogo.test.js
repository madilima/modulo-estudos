import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { executarAcao } from '../../src/gameplay/executarAcao.js';
import { obterVelocidade, definirVelocidade, VELOCIDADES } from '../../src/gameplay/velocidade.js';

// Última da lista (4x), para o teste não quebrar se novas velocidades forem adicionadas.
const MAIS_RAPIDA = VELOCIDADES.at(-1);

// A velocidade é global: volta para 1x antes de cada teste.
beforeEach(() => {
    definirVelocidade(1);
});


test('deve começar em 1x', () => {
    assert.equal(obterVelocidade(), 1);
});


test('deve trocar a velocidade', () => {
    definirVelocidade(MAIS_RAPIDA);

    assert.equal(obterVelocidade(), MAIS_RAPIDA);
});


test('não deve aceitar uma velocidade fora da lista', () => {
    assert.throws(() => definirVelocidade(7), { message: /Velocidade inválida/ });
    assert.equal(obterVelocidade(), 1);
});


// A velocidade encurta só a espera na tela; o custo em vida continua o mesmo.
test('deve descontar o tempo cheio da vida do Cresim mesmo acelerado', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    const vidaInicial = cresim.vida;

    definirVelocidade(MAIS_RAPIDA);

    await executarAcao(cresim, () => {
        cresim.vida -= 4000;
    });

    assert.equal(cresim.vida, vidaInicial - 4000);
});


test('deve fazer o jogador esperar menos quando acelerado', async () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');

    definirVelocidade(MAIS_RAPIDA);

    const inicio = Date.now();

    await executarAcao(cresim, () => {
        cresim.vida -= 4000;
    });

    // Mede o tempo de relógio: em 4x, 4000ms de ação devem esperar perto de 1000ms.
    const esperaReal = Date.now() - inicio;
    const esperaPrevista = 4000 / MAIS_RAPIDA;

    assert.ok(esperaReal < 4000, `esperou ${esperaReal}ms, deveria ser perto de ${esperaPrevista}ms`);
});
