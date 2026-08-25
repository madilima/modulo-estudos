import { test } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { mostrarInformacoes } from '../../src/menu/mostrarInformacoes.js';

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



// Imprime a ficha do Cresim e devolve o texto para as verificações.
function informacoesDe(cresim){

    const saida = capturarSaida();
    mostrarInformacoes(cresim);
    saida.parar();

    return saida.texto();
}


test('deve mostrar os dados iniciais do Cresim', () => {
    const texto = informacoesDe(criarCresim('Elvis Presley', 'MUSICA'));

    assert.match(texto, /MUSICA/);
    assert.match(texto, /Vida[^\r\n]*3600000ms/);;
    assert.match(texto, /1500/);
    assert.match(texto, /Energia .* 32\/32/);
    assert.match(texto, /Higiene .* 28\/28/);
});


// A ficha mostra as 5 aspirações fixas, mesmo as que ainda não têm pontuação salva.
test('deve listar as 5 habilidades em JUNIOR mesmo sem treinar', () => {
    const texto = informacoesDe(criarCresim('Elvis Presley', 'MUSICA'));

    assert.match(texto, /GASTRONOMIA: 0 pontos \(JUNIOR\)/);
    assert.match(texto, /PINTURA: 0 pontos \(JUNIOR\)/);
    assert.match(texto, /JOGOS: 0 pontos \(JUNIOR\)/);
    assert.match(texto, /JARDINAGEM: 0 pontos \(JUNIOR\)/);
    assert.match(texto, /MUSICA: 0 pontos \(JUNIOR\)/);
});


test('deve marcar qual habilidade é a aspiração do Cresim', () => {
    const texto = informacoesDe(criarCresim('Elvis Presley', 'MUSICA'));

    assert.match(texto, /MUSICA: 0 pontos \(JUNIOR\) <- aspiração/);
});


test('deve mostrar os pontos e o nível de quem já treinou', () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');
    cresim.pontuacoesAspiracoes = { MUSICA: 20 };
    cresim.senioridadeAspiracoes = { MUSICA: 'PLENO' };

    assert.match(informacoesDe(cresim), /MUSICA: 20 pontos \(PLENO\)/);
});


test('deve mostrar o inventário vazio e depois os itens comprados', () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');

    assert.match(informacoesDe(cresim), /Inventário: vazio/);

    cresim.inventario.push({ nome: 'Lápis mordido', pontos: 3, preco: 1200 });

    assert.match(informacoesDe(cresim), /Lápis mordido \(3 pontos\)/);
});


test('deve mostrar os relacionamentos com o nível', () => {
    const cresim = criarCresim('Elvis Presley', 'MUSICA');

    assert.match(informacoesDe(cresim), /Relacionamentos:[^\r\n]*nenhum ainda/);

    cresim.relacionamentos['Freddie Mercury'] = 12;

    assert.match(informacoesDe(cresim), /Freddie Mercury: 12 pontos \(AMIZADE\)/);
});
