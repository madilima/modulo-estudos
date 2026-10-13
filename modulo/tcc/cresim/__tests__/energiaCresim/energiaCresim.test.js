import { test } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { dormir, tirarSoneca, dormirCompletamente, calcularGanhoDeEnergia, energiaMaxima,
  calcularTempoParaDormirCompleto } from '../../src/cresim/energia.js';

// Testes do sono: ganho por bloco de 5.000ms, teto de 32 e validações de tempo.

// Função calcularGanhoDeEnergia:

test('deve conceder 10 pontos de energia para 10.000ms dormidos (8 base + 2 bônus)', () => {
  assert.equal(calcularGanhoDeEnergia(10000), 10);
});


// Função dormir:

test('Deve validar os pontos de energia do personagem para que não passem de 32 pontos', () => {
  const cresim = criarCresim('Salvador Dalí', 'PINTURA');
  cresim.energia = 30;

  dormir(cresim, 15000); // ganho de energia bem maior do que o necessário

  assert.equal(cresim.energia, energiaMaxima);
});

test('Deve conseguir dormir e receber seus pontos de energia', () => {
  const cresim = criarCresim('Salvador Dalí', 'PINTURA');
  cresim.energia = 10;

  dormir(cresim, 5000);

  assert.equal(cresim.energia, 14);
});

test('deve lançar erro se o tempo de sono não for múltiplo de 5.000ms', () => {
  const cresim = criarCresim('Salvador Dalí', 'PINTURA');
  cresim.energia = 10;

  assert.throws(() => dormir(cresim, 3000));
});

test('deve lançar erro se o tempo de sono for maior que a vida restante', () => {
  const cresim = criarCresim('Salvador Dalí', 'PINTURA');
  cresim.energia = 10;
  cresim.vida = 2000;

  assert.throws(() => dormir(cresim, 5000));
});

test('deve rejeitar Cresim inválido ao dormir', () => {

    assert.throws(() => dormir(null, 5000), { message: 'Cresim inválido, adicione um Cresim válido' });
});

test('deve rejeitar tempo de sono que não seja número', () => {
    const cresim = criarCresim('Salvador Dalí', 'PINTURA');

    assert.throws(() => dormir(cresim, '5000'), { message: 'Tempo inválido, adicione um número maior que 0' });
});

test('deve rejeitar tempo de sono menor ou igual a zero', () => {
    const cresim = criarCresim('Salvador Dalí', 'PINTURA');

    assert.throws(() => dormir(cresim, 0), { message: 'Tempo inválido, adicione um número maior que 0' });
});


test('deve impedir o Cresim de dormir quando já estiver com energia máxima', () => {
    const cresim = criarCresim('Salvador Dalí', 'PINTURA');

    cresim.energia = energiaMaxima;

    assert.throws(() => dormir(cresim, 5000), { message: 'O Cresim já está com a energia no máximo' });
});


 // Função calcularTempoParaDormirCompleto:

  test('calcularTempoParaDormirCompleto deve retornar 0 quando a energia já estiver cheia', () => {
    const cresim = criarCresim('Salvador Dalí', 'PINTURA');

    cresim.energia = energiaMaxima;

    assert.equal(calcularTempoParaDormirCompleto(cresim), 0);
});


// Função tirarSoneca:

test('tirarSoneca deve dormir 5.000ms e conceder 4 pontos de energia', () => {
  const cresim = criarCresim('Salvador Dalí', 'PINTURA');
  cresim.energia = 10;

  tirarSoneca(cresim);

  assert.equal(cresim.energia, 14);
  // Confere também que a soneca descontou os 5.000ms da vida.
  assert.equal(cresim.vida, 3595000);
});


// Função dormirCompletamente:

test('dormirCompletamente deve encher a energia até o máximo', () => {
  const cresim = criarCresim('Salvador Dalí', 'PINTURA');
  cresim.energia = 20;

  dormirCompletamente(cresim);

  assert.equal(cresim.energia, energiaMaxima);
});

test('dormirCompletamente deve retornar o próprio Cresim quando a energia já estiver cheia', () => {
    const cresim = criarCresim('Salvador Dalí', 'PINTURA');

    cresim.energia = energiaMaxima;

    const resultado = dormirCompletamente(cresim);

    assert.equal(resultado, cresim);
});