import { test } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import {
    interagir, calcularNivelRelacionamento, carregarInteracoes, pontosParaProximoNivel, obterCategoriasDisponiveis,
    buscarInteracao, INTERACOES
} from '../../src/cresim/relacionamentos.js';

// As interações usadas aqui (ids 3, 4, 6) vêm da API, então precisam ser carregadas antes.
await carregarInteracoes();

// Função calcularNivelRelacionamento:

test('calcularNivelRelacionamento deve retornar NEUTRO entre 0 e 10 pontos', () => {
  assert.equal(calcularNivelRelacionamento(0), 'NEUTRO');
  assert.equal(calcularNivelRelacionamento(10), 'NEUTRO');
});

// Função obterCategoriasDisponiveis:

test('obterCategoriasDisponiveis deve permitir NEUTRO e INIMIZADE quando estiver em INIMIZADE', () => {

    assert.deepEqual( obterCategoriasDisponiveis(-1), ['NEUTRO', 'INIMIZADE']);
});

test('obterCategoriasDisponiveis deve permitir NEUTRO e AMIZADE quando estiver em AMIZADE', () => {

    assert.deepEqual( obterCategoriasDisponiveis(15), ['NEUTRO', 'AMIZADE']);
});

test('obterCategoriasDisponiveis deve permitir NEUTRO, AMIZADE e AMOR quando estiver em AMOR', () => {

    assert.deepEqual( obterCategoriasDisponiveis(30), ['NEUTRO', 'AMIZADE', 'AMOR']);
});

// Função interagir:

test('Deve evoluir o relacionamento de dois Cresims para AMIZADE', () => {
  const ron = criarCresim('Ron Weasley', 'JOGOS');
  const hermione = criarCresim('Hermione Granger', 'PINTURA');

  interagir(ron, hermione, 'NEUTRO', 3); // Elogiar: +4 
  interagir(ron, hermione, 'NEUTRO', 3); 
  const resultado = interagir(ron, hermione, 'NEUTRO', 3); // +4 -> 12

  assert.equal(resultado.nivel, 'AMIZADE');
  assert.equal(ron.relacionamentos['Hermione Granger'], 12);
  assert.equal(hermione.relacionamentos['Ron Weasley'], 12);
});

test('Deve recuar o relacionamento de dois Cresims para INIMIZADE', () => {
  const ron = criarCresim('Ron Weasley', 'JOGOS');
  const hermione = criarCresim('Hermione Granger', 'PINTURA');

  const resultado = interagir(ron, hermione, 'NEUTRO', 6); // Criticar: -3 -> -3

  assert.equal(resultado.nivel, 'INIMIZADE');
  assert.equal(ron.relacionamentos['Hermione Granger'], -3);
  assert.equal(hermione.relacionamentos['Ron Weasley'], -3);
});

test('Deve descontar os pontos de energia em uma interação entre dois Cresims', () => {
  const ron = criarCresim('Ron Weasley', 'JOGOS');
  const hermione = criarCresim('Hermione Granger', 'PINTURA');

  interagir(ron, hermione, 'NEUTRO', 4); // Conversar: energia 2

  assert.equal(ron.energia, 30); 
  assert.equal(hermione.energia, 31); 
});

test('Deve validar os pontos de energia do personagem para que não fiquem negativados', () => {
  const ron = criarCresim('Ron Weasley', 'JOGOS');
  const hermione = criarCresim('Hermione Granger', 'PINTURA');
  ron.energia = 1; // teria só 1, mas a interação custa 2

  assert.throws(() => interagir(ron, hermione, 'NEUTRO', 4));

  assert.equal(ron.energia >= 0, true);
});

test('deve somar os pontos da interação e atualizar os dois lados igualmente (bidirecional)', () => {
  const ron = criarCresim('Ron Weasley', 'JOGOS');
  const hermione = criarCresim('Hermione Granger', 'PINTURA');

  interagir(ron, hermione, 'NEUTRO', 3); // Elogiar: +4 pontos

  assert.equal(ron.relacionamentos['Hermione Granger'], 4);
  assert.equal(hermione.relacionamentos['Ron Weasley'], 4);
});

test('deve descontar da vida dos dois o tempo equivalente à energia da interação x 2000ms', () => {
  const ron = criarCresim('Ron Weasley', 'JOGOS');
  const hermione = criarCresim('Hermione Granger', 'PINTURA');

  interagir(ron, hermione, 'NEUTRO', 4); // energia 2 -> 4000ms

  assert.equal(ron.vida, 3596000);
  assert.equal(hermione.vida, 3596000);
});

test('deve lançar erro ao tentar usar uma categoria ainda não desbloqueada', () => {
  const ron = criarCresim('Ron Weasley', 'JOGOS');
  const hermione = criarCresim('Hermione Granger', 'PINTURA');

  assert.throws(() => interagir(ron, hermione, 'AMOR', 1));
});

test('deve lançar erro se um cresim tentar interagir consigo mesmo', () => {
  const ron = criarCresim('Ron Weasley', 'JOGOS');

  assert.throws(() => interagir(ron, ron, 'NEUTRO', 1));
});

test('deve lançar erro quando a categoria de interação não existir', () => {
    const ron = criarCresim('Ron Weasley', 'JOGOS');
    const hermione = criarCresim('Hermione Granger', 'PINTURA');

    assert.throws(() => interagir(ron, hermione, 'categoriaInexistente', 1), { message: 'A interação de categoria "categoriaInexistente" ainda não está disponível para esse relacionamento' });
});

test('deve lançar erro quando a interação não existir na categoria', () => {
    const ron = criarCresim('Ron Weasley', 'JOGOS');
    const hermione = criarCresim('Hermione Granger', 'PINTURA');

    assert.throws(() => interagir(ron, hermione, 'NEUTRO', 999999), { message: 'Interação não encontrada nessa categoria' });
});

test('deve rejeitar Cresim A inválido', () => {
    const hermione = criarCresim('Hermione Granger', 'PINTURA');

    assert.throws(() => interagir(null, hermione, 'NEUTRO', 1), { message: 'Cresim inválido, adicione um Cresim válido' });
});

test('deve rejeitar Cresim B inválido', () => {
    const ron = criarCresim('Ron Weasley', 'JOGOS');

    assert.throws(() => interagir(ron, null, 'NEUTRO', 1), { message: 'Cresim inválido, adicione um Cresim válido' });
});

test('deve rejeitar categoria de interação que não seja uma string', () => {
    const ron = criarCresim('Ron Weasley', 'JOGOS');
    const hermione = criarCresim('Hermione Granger', 'PINTURA');

    assert.throws(() => interagir(ron, hermione, 123, 1), { message: 'Categoria de interação inválida' });
});

test('deve rejeitar id de interação que não seja um número', () => {
    const ron = criarCresim('Ron Weasley', 'JOGOS');
    const hermione = criarCresim('Hermione Granger', 'PINTURA');

    assert.throws(() => interagir(ron, hermione, 'NEUTRO', '1'), { message: 'Id da interação inválido' });
});

test('deve impedir a interação quando o Cresim A não possui vida suficiente', () => {
    const ron = criarCresim('Ron Weasley', 'JOGOS');
    const hermione = criarCresim('Hermione Granger', 'PINTURA');

    ron.vida = 100;

    assert.throws(() => interagir(ron, hermione, 'NEUTRO', 4), { message: 'Ron Weasley não tem tempo de vida suficiente para essa interação' });
});

test('deve impedir a interação quando o Cresim B não possui vida suficiente', () => {
    const ron = criarCresim('Ron Weasley', 'JOGOS');
    const hermione = criarCresim('Hermione Granger', 'PINTURA');

    hermione.vida = 100;

    assert.throws(() => interagir(ron, hermione, 'NEUTRO', 4), { message: 'Hermione Granger não tem tempo de vida suficiente para essa interação' });
});

// Função buscarInteracao:

test('buscarInteracao deve lançar erro para categoria inexistente', () => {
    assert.throws(() => buscarInteracao('categoriaInexistente', 1), { message: 'Categoria de interação inválida' });
});

// Função pontosParaProximoNivel:

test('pontosParaProximoNivel deve dizer quanto falta para AMIZADE', () => {
  assert.deepEqual(pontosParaProximoNivel(0), { proximo: 'AMIZADE', faltam: 11 });
  assert.deepEqual(pontosParaProximoNivel(4), { proximo: 'AMIZADE', faltam: 7 });
  assert.deepEqual(pontosParaProximoNivel(10), { proximo: 'AMIZADE', faltam: 1 });
});


test('pontosParaProximoNivel deve dizer quanto falta para AMOR', () => {
  assert.deepEqual(pontosParaProximoNivel(11), { proximo: 'AMOR', faltam: 15 });
  assert.deepEqual(pontosParaProximoNivel(25), { proximo: 'AMOR', faltam: 1 });
});


test('pontosParaProximoNivel deve dizer quanto falta para sair da INIMIZADE', () => {
  assert.deepEqual(pontosParaProximoNivel(-3), { proximo: 'NEUTRO', faltam: 3 });
});


test('pontosParaProximoNivel deve devolver null quando o Cresim já está em AMOR', () => {
  assert.equal(pontosParaProximoNivel(26), null);
  assert.equal(pontosParaProximoNivel(40), null);
});


// Simula um Cresim vindo de um save antigo, sem o campo relacionamentos.
test('deve inicializar os relacionamentos quando eles não existirem', () => {
    const ron = criarCresim('Ron Weasley', 'JOGOS');
    const hermione = criarCresim('Hermione Granger', 'PINTURA');

    ron.relacionamentos = undefined;
    hermione.relacionamentos = undefined;

    interagir(ron, hermione, 'NEUTRO', 3);

    assert.equal(ron.relacionamentos['Hermione Granger'], 4);
    assert.equal(hermione.relacionamentos['Ron Weasley'], 4);
});
test('deve retornar erro caso o segundo cresim como parametro na função interagir não tenha energia suficiente',async ()=>{
    // Substitui a categoria NEUTRO por uma interação controlada.
    // Este teste roda por último de propósito, já que altera o INTERACOES global.
    INTERACOES['NEUTRO'] = [
        { id: 1, energia: 2, pontos: 1, interacao: 'Conversar' }
    ]

    const leon = criarCresim('Leon Kennedy','JOGOS')
    const claire = criarCresim('Claire Redfield','JOGOS')
    claire.energia = 100
    leon.energia = 0;

    assert.throws(()=>{
        interagir(claire, leon, 'NEUTRO',1);
    },{
        message:/Leon Kennedy não tem energia suficiente para essa interação/
    })
})