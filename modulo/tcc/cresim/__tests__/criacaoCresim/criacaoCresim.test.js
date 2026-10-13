import { test } from 'node:test'; 
import assert from 'node:assert/strict';

import criarCresim, { ASPIRACOES_VALIDAS } from '../../src/cresim/criacao.js';

// Testes da criação de Cresim: atributos iniciais e validação de nome/aspiração.

// Função criarCresim:

test('Deve conseguir atribuir uma aspiração ao Cresim', () => {
    const cresim = criarCresim('Balthazar Bratt', 'MUSICA'); 

    assert.equal(cresim.nome, 'Balthazar Bratt'); 
    assert.equal(cresim.aspiracao, 'MUSICA'); 
});

test ('Deve conseguir criar um novo Cresim com nome, pontos de higiene e energia carregados e 1500 Cresceleons', () => {
    const cresim = criarCresim('Balthazar Bratt', 'MUSICA'); 

    assert.equal(cresim.dia, 0);
    assert.equal(cresim.tempoDecorridoNoDia, 0);
    assert.equal(cresim.vida, 3600000);
    assert.equal(cresim.cresceleons, 1500);
    assert.equal(cresim.energia, 32);
    assert.equal(cresim.pontosDeHigiene, 28);
    assert.equal(cresim.ocupado, false);
})

// Função validaAtributos:

test('deve aceitar aspiração escrita em letras minúsculas', () => {
    const cresim = criarCresim('Balthazar Bratt', 'musica');

    assert.equal(cresim.aspiracao, 'MUSICA');
});


test('deve aceitar todas as aspirações válidas', () => {

    for (const aspiracao of ASPIRACOES_VALIDAS){
        const cresim = criarCresim('Balthazar Bratt', aspiracao); 

        assert.equal(cresim.aspiracao, aspiracao); 
    }
});

test('deve rejeitar aspiração que não seja uma string', () => {

    assert.throws(() => { criarCresim('Balthazar Bratt', 123) }, { message: 'Aspiração deve ser uma string'}); 
});


test('deve rejeitar aspiração inválida', () => {

    assert.throws(() => { criarCresim('Balthazar Bratt', 'VILAO')}, { message: 'Aspiração passada é inválida, verifique se não existe inconsistências'})
})

// Nome

test('deve rejeitar nome que não seja uma string', () => {

    assert.throws(() => { criarCresim(123, 'MUSICA')}, { message: 'Nome passado é inválido, verifique se não existe inconsistências'}); 
});


test('deve rejeitar nome vazio', () => {

    assert.throws(() => { criarCresim('', 'MUSICA')}, { message: 'Nome passado é inválido, verifique se não existe inconsistências'}); 
});


test('deve rejeitar nome contendo apenas espaços', () => {

    assert.throws(() => { criarCresim('    ', 'MUSICA')}, { message: 'Nome passado é inválido, verifique se não existe inconsistências'}); 
});


