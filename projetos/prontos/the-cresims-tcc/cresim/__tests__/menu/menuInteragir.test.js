import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { cresims } from '../../src/stores/cresims.js';
import { carregarInteracoes } from '../../src/cresim/relacionamentos.js';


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

// Um executarAcao de mentira: roda a ação, mas sem esperar o tempo dela
function executarAcaoSemEsperar(cresim, acao){

    return Promise.resolve()
        .then(() => acao())
        .catch((error_) => { console.log(`\n${error_.message}`); });
}


// As interações vêm da API.
await carregarInteracoes();

//uma lista de respostas prontas.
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

const { menuInteragir } = await import('../../src/menu/menuInteragir.js');


let ana;
let bia;

// Dois Cresims novos e sem relacionamento a cada teste; a Ana é sempre quem inicia.
beforeEach(() => {
    RESPOSTAS.length = 0;
    cresims.length = 0;

    ana = criarCresim('Ana', 'MUSICA');
    bia = criarCresim('Bia', 'PINTURA');

    cresims.push(ana, bia);
});


// Respostas na ordem: com quem interagir, categoria e id da interação.
// Um '9' na categoria encerra o menu logo depois das listas serem impressas.
async function interagirComSaida(...respostas){

    RESPOSTAS.push(...respostas);

    const saida = capturarSaida();
    await menuInteragir(ana);
    saida.parar();

    return saida.texto();
}


test('deve avisar quando não existe outro Cresim vivo', async () => {
    bia.vida = 0;

    const texto = await interagirComSaida();

    assert.match(texto, /Não existe outro Cresim vivo para interagir/);
});


test('deve mostrar os pontos, o nível e quanto falta para o próximo', async () => {
    const texto = await interagirComSaida('1', '9');

    assert.match(texto, /Relacionamento com Bia: 0 pontos \(NEUTRO\)/);
    assert.match(texto, /Faltam 11 ponto\(s\) para AMIZADE/);
});


test('deve liberar só a categoria NEUTRO no começo', async () => {
    const texto = await interagirComSaida('1', '9');

    assert.match(texto, /\[1\] NEUTRO/);
    assert.doesNotMatch(texto, / - AMIZADE/);
    assert.doesNotMatch(texto, / - AMOR/);
});


test('deve liberar AMIZADE depois de 11 pontos', async () => {
    ana.relacionamentos['Bia'] = 12;
    bia.relacionamentos['Ana'] = 12;

    const texto = await interagirComSaida('1', '9');

    assert.match(texto, /\[1\] NEUTRO/);
    assert.match(texto, /\[2\] AMIZADE/);
    assert.match(texto, /Faltam 14 ponto\(s\) para AMOR/);;
});


test('deve avisar quando o relacionamento já está no nível máximo', async () => {
    ana.relacionamentos['Bia'] = 30;
    bia.relacionamentos['Ana'] = 30;

    const texto = await interagirComSaida('1', '9');

    assert.match(texto, /Esse já é o nível máximo de relacionamento/);
    assert.match(texto, /\[3\] AMOR/);
});


test('deve liberar INIMIZADE quando o relacionamento fica negativo', async () => {
    ana.relacionamentos['Bia'] = -3;
    bia.relacionamentos['Ana'] = -3;

    const texto = await interagirComSaida('1', '9');

    assert.match(texto, /\[2\] INIMIZADE/);
});


// Elogiar (id 3): quem inicia gasta 1 de energia e o outro metade, arredondada para cima.
test('deve aplicar a interação nos dois Cresims', async () => {
    const texto = await interagirComSaida('1', '1', '3');

    assert.equal(ana.relacionamentos['Bia'], 4);
    assert.equal(bia.relacionamentos['Ana'], 4);
    assert.equal(ana.energia, 31);
    assert.equal(bia.energia, 31);
    assert.match(texto, /Ana usou "Elogiar" com Bia/);
});


test('deve descontar o tempo dos dois Cresims', async () => {
    // Conversar (id 4): 2 de energia -> 4000ms
    const vidaAna = ana.vida;
    const vidaBia = bia.vida;

    await interagirComSaida('1', '1', '4');

    assert.equal(ana.vida, vidaAna - 4000);
    assert.equal(bia.vida, vidaBia - 4000);
});


test('deve avisar quando o Cresim escolhido não existe', async () => {
    const texto = await interagirComSaida('8');

    assert.match(texto, /Cresim inválido/);
});


test('deve avisar quando a categoria escolhida não existe', async () => {
    const texto = await interagirComSaida('1', '9');

    assert.match(texto, /Categoria inválida/);
});


test('não deve interagir sem energia suficiente', async () => {
    ana.energia = 0;

    const texto = await interagirComSaida('1', '1', '4');

    // Relacionamento continua sem existir: a interação foi barrada antes de pontuar.
    assert.equal(ana.relacionamentos['Bia'], undefined);
    assert.match(texto, /não tem energia suficiente/);
});
