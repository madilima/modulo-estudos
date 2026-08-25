import { test, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

// Coleta o que o menu imprime (log e error) para poder afirmar o texto na tela.
function capturarSaida(){

    const LINHAS = [];
    const ORIGINAL = console.log;

    console.log = (...partes) => {
        LINHAS.push(partes.join(' '));
    };
    console.error = (...partes) => {
        LINHAS.push(partes.join(' ')); }

    return {
        texto: () => LINHAS.join('\n'),
        parar: () => { console.log = ORIGINAL; }
    };
}

// Fila de respostas que o perguntar() falso vai devolver, uma por vez.
const RESPOSTAS = [];

// Cada submenu vira uma anotação, para o teste saber qual foi aberto.
const ABERTOS = [];

function anotar(nome){
    return async () => { ABERTOS.push(nome); };
}

// Guarda se a busca das interações deu erro, para testar as duas situações.
let interacoesComErro = false;

mock.module('../../src/menu/perguntar.js', {
    namedExports: {
        perguntar: async () => RESPOSTAS.shift()
    }
});

mock.module('../../src/stores/cresims.js', {
    namedExports: {
        cresims: [],
        carregarCresims: anotar('carregou os Cresims')
    }
});

mock.module('../../src/cresim/relacionamentos.js', {
    namedExports: {
        carregarInteracoes: async () => {
            if (interacoesComErro){
                throw new Error('sem internet');
            }
            ABERTOS.push('carregou as interações');
        }
    }
});

// Cada submenu é substituído por uma anotação: o teste só verifica qual foi chamado.
mock.module('../../src/menu/menuCriarCresim.js', { namedExports: { menuCriarCresim: anotar('criar') } });
mock.module('../../src/menu/menuSelecionarCresim.js', { namedExports: { menuSelecionarCresim: anotar('selecionar') } });
mock.module('../../src/menu/listarCresims.js', { namedExports: { listarCresims: anotar('listar') } });
mock.module('../../src/menu/menuApagarJogoSalvo.js', { namedExports: { menuApagarJogoSalvo: anotar('apagar') } });
mock.module('../../src/menu/menuVelocidade.js', { namedExports: { menuVelocidade: anotar('velocidade') } });

// Import dinâmico: o main só é carregado depois de todos os mocks estarem no lugar.
const { main } = await import('../../src/menu/main.js');


// Roda o main com as respostas informadas e sempre um '0' no fim, para o loop terminar.
async function escolher(...respostas){

    RESPOSTAS.push(...respostas, '0');

    const saida = capturarSaida();
    await main();
    saida.parar();

    return saida.texto();
}


// Zera fila de respostas, anotações e o cenário de erro entre um teste e outro.
beforeEach(() => {
    RESPOSTAS.length = 0;
    ABERTOS.length = 0;
    interacoesComErro = false;
});


test('deve mostrar as opções do menu principal', async () => {
    const texto = await escolher();

    // /\[1\]/ = [1] - Regex
    // .* = permite existir qualquer coisa ali 
    assert.match(texto, /THE CRESIMS/);
    assert.match(texto, /\[1\].*Criar Cresim/);
    assert.match(texto, /\[2\].*Selecionar Cresim/);
    assert.match(texto, /\[3\].*Listar Cresims/);
    assert.match(texto, /\[4\].*Apagar jogo salvo/);
    assert.match(texto, /\[5\].*Velocidade jogo \(1x\)/);
    assert.match(texto, /\[0\].*Sair/);
});


test('deve carregar o jogo salvo e as interações ao abrir', async () => {
    await escolher();

    assert.deepEqual(ABERTOS, ['carregou os Cresims', 'carregou as interações']);
});


test('deve avisar quando não consegue carregar as interações', async () => {
    interacoesComErro = true;

    const texto = await escolher();

    assert.match(texto, /Não foi possível carregar as interações da API/);
});


test('deve abrir o submenu de cada opção', async () => {
    await escolher('1', '2', '3', '4', '5');

    assert.deepEqual(ABERTOS, [
        'carregou os Cresims',
        'carregou as interações',
        'criar',
        'selecionar',
        'listar',
        'apagar',
        'velocidade'
    ]);
});


test('deve avisar quando a opção não existe', async () => {
    const texto = await escolher('99');

    assert.match(texto, /Opção inválida/);
});


test('deve se despedir ao sair', async () => {
    const texto = await escolher();

    assert.match(texto, /Até a próxima!/);
});
