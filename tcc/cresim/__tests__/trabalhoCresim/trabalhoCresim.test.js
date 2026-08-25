import { test } from 'node:test'; 
import assert from 'node:assert/strict';

import {empregosTeste, empregoTeste } from './empregosParaTestes.js';
import criarCresim from '../../src/cresim/criacao.js'; 
import { trabalhar, encontrarEmpregoPorCategoria, descobrirSalarioPorHabilidade, calcularTempoDeTrabalho,
    calcularSalarioTrabalho } from '../../src/gameplay/trabalho.js';

// As funções de cálculo são testadas com os empregos fixos do arquivo ao lado.
// Já os testes de trabalhar() usam a lista de empregos que vem da API.

// Funcão encontrarEmpregoPorCategoria

test('encontrarEmpregoPorCategoria deve encontrar um emprego pela categoria', () => {
    const empregoEncontrado = encontrarEmpregoPorCategoria(empregosTeste, 'LIMPADOR DE CENAS DE SUPER-HEROIS');

    assert.equal(empregoEncontrado.cargo, 'Restaurador de Impacto Meta-Humano');
    assert.equal(empregoEncontrado.categoria, 'LIMPADOR DE CENAS DE SUPER-HEROIS');
});


test('encontrarEmpregoPorCategoria deve retornar undefined quando a categoria não existir', () => {
    const empregoEncontrado = encontrarEmpregoPorCategoria(empregosTeste, 'AGENTE DE REGENERACAO POS-CONFRONTO');

    assert.equal(empregoEncontrado, undefined);
});

// Funcão descobrirSalarioPorHabilidade

test('descobrirSalarioPorHabilidade deve encontrar o salário do nível informado', () => {
    const salario = descobrirSalarioPorHabilidade('PLENO', empregoTeste);

    assert.equal(salario.nivel, 'PLENO');
    assert.equal(salario.valor, 250);
});


test('descobrirSalarioPorHabilidade deve retornar undefined quando o nível não existir', () => {
    const salario = descobrirSalarioPorHabilidade('MESTRE', empregoTeste);

    assert.equal(salario, undefined);
});

// Funcão calcularTempoDeTrabalho

test('calcularTempoDeTrabalho deve retornar 20000ms para Cresim com energia suficiente', () => {
    const tempo = calcularTempoDeTrabalho(12);

    assert.equal(tempo, 20000);
});


// 10 de energia - 2 de reserva = 8 pontos x 2000ms cada.
test('calcularTempoDeTrabalho deve parar quando o Cresim chegar a 2 pontos de energia', () => {
    const tempo = calcularTempoDeTrabalho(10);

    assert.equal(tempo, 16000);
});

test('calcularTempoDeTrabalho deve impedir o trabalho com 4 ou menos de energia', () => {
    assert.throws(() => calcularTempoDeTrabalho(4), { message: 'Energia insuficiente para trabalhar' });
});


// Funcão calcularSalarioTrabalho:

// Cada ponto de energia vale 16 (160 / 10). De 10 até 5 são horas normais (5 x 16 = 80)
// e de 5 até 2 são horas cansadas, com 90% do valor (3 x 16 x 0,9 = 43,2).
test('calcularSalarioTrabalho deve aplicar desconto de 10% ao trabalhar com 10 de energia', () => {
    const salario = calcularSalarioTrabalho(10, 160);

    assert.equal(salario, 123.2);
});


test('calcularSalarioTrabalho deve calcular o salário proporcional para Cresim com 6 de energia', () => {
    const salario = calcularSalarioTrabalho(6, 160);

    assert.equal(salario, 59.2);
});


test('calcularSalarioTrabalho deve pagar o salário completo para jornada sem cansaço', () => {
    const salario = calcularSalarioTrabalho(12, 160);

    assert.equal(salario, 160);
});


// Começando já em 5 (o limite do cansaço), a jornada inteira sai com desconto.
test('calcularSalarioTrabalho deve aplicar desconto em toda a jornada quando começar com 5 de energia', () => {
    const salario = calcularSalarioTrabalho(5, 160);

    assert.equal(salario, 43.2);
});

// Funcão trabalhar

test('Deve perder os pontos de energia ao trabalhar uma jornada padrão', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');
    const cresceleonsInicial = cresim.cresceleons;

    cresim.pontuacoesAspiracoes = { GASTRONOMIA: 30 };
    cresim.pontosDeHigiene = 20;

    const resultado = await trabalhar(cresim, 'GASTRONOMIA');

    assert.equal(resultado.nivel, 'SENIOR');
    assert.equal(resultado.tempo, 20000);

    assert.equal(cresim.energia, 22);
    assert.equal(cresim.pontosDeHigiene, 16);
    assert.equal(cresim.cresceleons, cresceleonsInicial + resultado.salario);
});

// jornada escrito conforme expected_tests (jornda)
test('Deve receber o salario do dia ao trabalhar uma jornda padrão', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.pontuacoesAspiracoes = {
        GASTRONOMIA: 30
    };

    cresim.pontosDeHigiene = 20;

    const cresceleonsInicial = cresim.cresceleons;

    const resultado = await trabalhar(cresim, 'GASTRONOMIA');

    assert.equal(resultado.nivel, 'SENIOR');
    assert.equal(resultado.salario, 280);
    assert.equal(cresim.cresceleons, cresceleonsInicial + 280);
});


// Pontos em MUSICA não contam para um emprego de GASTRONOMIA: o nível fica JUNIOR.
test('trabalhar deve recalcular o tempo quando o Cresim não possui energia para uma jornada completa', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.energia = 6;
    cresim.pontuacoesAspiracoes = { MUSICA: 30 };
    cresim.pontosDeHigiene = 20;

    const resultado = await trabalhar(cresim, 'GASTRONOMIA');

    assert.equal(resultado.tempo, 8000);
    assert.equal(cresim.energia, 2);
});


test('Deve receber o salario equivalente quando começar a trabalhar com os pontos de energia menores que 10', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.energia = 10;
    cresim.pontuacoesAspiracoes = {
        MUSICA: 30
    };
    cresim.pontosDeHigiene = 20;

    const resultado = await trabalhar(cresim, 'GASTRONOMIA');

    assert.equal(resultado.salario, 100.1);
    assert.equal(cresim.energia, 2);
});


test('Deve receber o salario equivalente quando começar a trabalhar com os pontos de energia menores que 10 e pontos de higiene menores que 4', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.energia = 12;
    cresim.pontuacoesAspiracoes = {
        GASTRONOMIA: 30
    };
    cresim.pontosDeHigiene = 7;

    const resultado = await trabalhar(cresim, 'GASTRONOMIA');

    // Terminou com 3 de higiene (abaixo de 4), então o salário levou os 10% de desconto.
    assert.equal(cresim.pontosDeHigiene, 3);
    assert.equal(resultado.salario, 252);
});


test('Deve validar para que o Cresim não consiga começar a trabalhar com os pontos de energia menores que 4', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.energia = 4;

    let mensagemErro;

    try {
        await trabalhar(cresim, 'GASTRONOMIA');
    } catch (error_) {
         mensagemErro = error_.message;
    }

    assert.equal(mensagemErro, 'Energia insuficiente para trabalhar');
});


test('deve impedir o Cresim de trabalhar se não estiver vivo', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.vida = 0;

    let mensagemErro;

    try {
        await trabalhar(cresim, 'GASTRONOMIA');
    } catch (error_) {
         mensagemErro = error_.message;
    }

    assert.equal(mensagemErro, 'O Cresim não tem mais tempo de vida');
});


test('deve retornar erro se emprego não for encontrado', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    let mensagemErro;

    try {
        await trabalhar(cresim, 'inspetor gastronomico');
    } catch (error_) {
         mensagemErro = error_.message;
    }

    assert.equal(mensagemErro, 'Emprego não encontrado para essa categoria');
});


test('deve retornar erro se tempo de vida for menor que tempo de trabalho', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.vida = 10;

    let mensagemErro;

    try {
        await trabalhar(cresim, 'GASTRONOMIA');
    } catch (error_) {
         mensagemErro = error_.message;
    }

    assert.equal(mensagemErro, 'Tempo de vida insuficiente para uma jornada de trabalho');
});


test('deve identificar o nível PLENO ao trabalhar com 20 pontos na habilidade', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.pontuacoesAspiracoes = { GASTRONOMIA: 20 };

    const resultado = await trabalhar(cresim, 'GASTRONOMIA');

    assert.equal(resultado.nivel, 'PLENO');
});


test('deve zerar a higiene quando o Cresim começar a trabalhar com menos de 4 pontos de higiene', async () => {
    const cresim = criarCresim('Anton Ego', 'GASTRONOMIA');

    cresim.pontosDeHigiene = 3;
    cresim.pontuacoesAspiracoes = { GASTRONOMIA: 30 };

    await trabalhar(cresim, 'GASTRONOMIA');

    assert.equal(cresim.pontosDeHigiene, 0);
});