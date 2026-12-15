import { beforeEach, test } from 'node:test'; 
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { adicionarCresim, listarCresims, selecionarCresim, quantidadeDeCresims } from '../../src/gerenciadores/gerenciadorCresims.js';

// A lista de Cresims é global, então cada teste começa com ela vazia.
beforeEach(() => {
    listarCresims().length = 0;
});

// Função adicionarCresim:


test('deve adicionar um Cresim à lista', () => {
    const cresim = criarCresim('Gnomeu', 'JARDINAGEM');

    adicionarCresim(cresim);

    assert.equal(quantidadeDeCresims(), 1);
});


test('deve permitir adicionar múltiplos Cresims', () => {
    const primeiroCresim = criarCresim('Gnomeu', 'JARDINAGEM');
    const segundoCresim = criarCresim('Julieta', 'JARDINAGEM');

    adicionarCresim(primeiroCresim);
    adicionarCresim(segundoCresim);

    assert.equal(quantidadeDeCresims(), 2);
});

test('deve retornar a quantidade correta de Cresims', () => {
    assert.equal(quantidadeDeCresims(), 0);

    adicionarCresim(criarCresim('Gnomeu', 'JARDINAGEM'));

    assert.equal(quantidadeDeCresims(), 1);

    adicionarCresim(criarCresim('Julieta', 'JARDINAGEM'));

    assert.equal(quantidadeDeCresims(), 2);
});

// Função listarCresims:


test('deve listar todos os Cresims cadastrados', () => {
    const primeiroCresim = criarCresim('Gnomeu', 'JARDINAGEM');
    const segundoCresim = criarCresim('Julieta', 'JARDINAGEM');

    adicionarCresim(primeiroCresim);
    adicionarCresim(segundoCresim);

    const cresims = listarCresims();

    assert.deepEqual(cresims, [primeiroCresim, segundoCresim]);
});


// Função selecionarCresims:

test('deve selecionar um Cresim pelo índice', () => {
    const primeiroCresim = criarCresim('Gnomeu', 'JARDINAGEM');
    const segundoCresim = criarCresim('Julieta', 'JARDINAGEM');

    adicionarCresim(primeiroCresim);
    adicionarCresim(segundoCresim);

    const cresimSelecionado = selecionarCresim(1);

    assert.equal(cresimSelecionado, segundoCresim);
});


// Índice null força a busca a cair no caminho por nome.
test('deve selecionar um Cresim pelo nome', () => {
    const primeiroCresim = criarCresim('Gnomeu', 'JARDINAGEM');
    const segundoCresim = criarCresim('Julieta', 'JARDINAGEM');

    adicionarCresim(primeiroCresim);
    adicionarCresim(segundoCresim);

    const cresimSelecionado = selecionarCresim(null, 'Gnomeu');

    assert.equal(cresimSelecionado, primeiroCresim);
});

test('deve informar quando o Cresim pelo nome não existe', () => {
    adicionarCresim(criarCresim('Gnomeu', 'JARDINAGEM'));

    assert.throws(() => selecionarCresim(null, 'Julieta'), { message: 'O Cresim passado não existe' });
});

// Função validaCresim:

test('deve rejeitar Cresim inválido ao adicionar', () => {
    
    assert.throws(() => adicionarCresim(null), { message: 'Cresim inválido, verifique se este Cresim realmente existe'});
});

// Função validaIndice:

test('deve rejeitar índice negativo', () => {

    assert.throws(() => selecionarCresim(-1), { message: 'Indice inválido, verifique se este índice realmente existe' });
});


test('deve rejeitar índice decimal', () => {

    assert.throws(() => selecionarCresim(1.5), { message: 'Indice inválido, verifique se este índice realmente existe' });
});


// Com 1 Cresim na lista, o índice 1 já está fora do intervalo válido.
test('deve rejeitar índice inexistente', () => {
    adicionarCresim(criarCresim('Gnomeu', 'JARDINAGEM'));

    assert.throws(() => selecionarCresim(1), { message: 'Indice inválido, verifique se este índice realmente existe' });
});

// Função validaNome:

test('deve rejeitar nome vazio', () => {

    assert.throws(() => selecionarCresim(null, ''), { message: 'Nome inválido, verifique se o nome foi passado corretamente' });
});


test('deve rejeitar nome contendo apenas espaços', () => {

    assert.throws(() => selecionarCresim(null, '   '), { message: 'Nome inválido, verifique se o nome foi passado corretamente' });
});


test('deve rejeitar nome que não seja uma string', () => {

    assert.throws(() => selecionarCresim(null, 123), { message: 'Nome inválido, verifique se o nome foi passado corretamente' });
});


