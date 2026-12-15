import { test } from 'node:test'; 
import assert from 'node:assert/strict';

import criarCresim from '../../src/cresim/criacao.js';
import { executarCheat, interpretarComando } from '../../src/gameplay/cheats.js';
import { interagir, carregarInteracoes } from '../../src/cresim/relacionamentos.js';

// Testes dos cheats: cada um confere o efeito aplicado e o teto do atributo.

// TERAPIA depende de relacionamentos, então as interações precisam vir da API antes.
await carregarInteracoes();

test('CHEAT não deve fazer nada quando não houver Cresim selecionado', () => {
    const JB = criarCresim('JB', 'MUSICA');

    executarCheat(null, 'SORTENAVIDA');

    assert.equal(JB.cresceleons, 1500);
});

test('Deve conseguir aplicar o cheat SORTENAVIDA e receber as recompensas', () => {
    const JB = criarCresim('JB', 'MUSICA'); 

    executarCheat(JB, 'SORTENAVIDA');

    assert.equal(JB.cresceleons, 2500); 
});


test('Deve conseguir aplicar o cheat DEITADONAREDE e receber as recompensas', () => {
    const JB = criarCresim('JB', 'MUSICA'); 

    JB.energia = 20;
    executarCheat(JB, 'DEITADONAREDE');

    assert.equal(JB.energia, 30); 
}); 


test('DEITADONAREDE não deve ultrapassar 32 ponto de energia', () => {
    const JB = criarCresim('JB', 'MUSICA'); 

    JB.energia = 28;
    executarCheat(JB, 'DEITADONAREDE');

    assert.equal(JB.energia, 32); 
}); 

test('Deve conseguir aplicar o cheat DESODORANTE e receber as recompensas', () => {
    const JB = criarCresim('JB', 'MUSICA'); 

    JB.pontosDeHigiene = 10;
    executarCheat(JB, 'DESODORANTE');

    assert.equal(JB.pontosDeHigiene, 25); 
}); 


test('DESODORANTE não deve ultrapassar 28 pontos de higiene', () => {
    const JB = criarCresim('JB', 'MUSICA'); 

    JB.pontosDeHigiene = 20;
    executarCheat(JB, 'DESODORANTE');

    assert.equal(JB.pontosDeHigiene, 28); 
}); 


test('Deve conseguir aplicar o cheat WHEYPROTEIN e receber as recompensas', () => {
    const JB = criarCresim('JB', 'MUSICA'); 

    JB.vida = 3000000;
    executarCheat(JB, 'WHEYPROTEIN');

    assert.equal(JB.vida, 3100000); 
}); 


test('WHEYPROTEIN não deve ultrapassar 3600000ms de vida', () => {
    const JB = criarCresim('JB', 'MUSICA'); 

    JB.vida = 3550000;
    executarCheat(JB, 'WHEYPROTEIN');

    assert.equal(JB.vida, 3600000); 
}); 


test('Deve conseguir aplicar o cheat SINUSITE e ter a vida zerada', () => {
    const JB = criarCresim('JB', 'MUSICA'); 

    executarCheat(JB, 'SINUSITE');

    assert.equal(JB.vida, 0);
});


// Interage antes para ter uma pontuação inicial (4) e provar que o cheat soma +5 em cima dela.
test('Deve conseguir aplicar o cheat TERAPIA e receber as recompensas', () => {
    const JB = criarCresim('JB', 'MUSICA');
    const KG = criarCresim('KG', 'MUSICA');

    const cresims = [JB, KG];

    interagir(JB, KG, 'NEUTRO', 3);

    assert.equal(JB.relacionamentos['KG'], 4);
    assert.equal(KG.relacionamentos['JB'], 4);

    executarCheat(JB, 'TERAPIA', cresims);

    assert.equal(JB.relacionamentos['KG'], 9);
    assert.equal(KG.relacionamentos['JB'], 9);
});


test('TERAPIA deve adicionar 5 pontos de relacionamento com todos os outros Cresims', () => {
    const JB = criarCresim('JB', 'MUSICA');
    const KG = criarCresim('KG', 'MUSICA'); 
    const Dave = criarCresim('Dave Grohl', 'MUSICA'); 

    const cresims = [JB, KG, Dave];

    interagir(JB, KG, 'NEUTRO', 3);

    assert.equal(JB.relacionamentos['KG'], 4);
    assert.equal(KG.relacionamentos['JB'], 4);

    executarCheat(JB, 'TERAPIA', cresims);

    assert.equal(JB.relacionamentos['KG'], 9);
    assert.equal(KG.relacionamentos['JB'], 9);

    // criou o relacionamento com Dave, mesmo que ele não exista, por conta do cheat (pois foi passado no cresims = [ Dave, ...])
    assert.equal(JB.relacionamentos['Dave Grohl'], 5);
    assert.equal(Dave.relacionamentos['JB'], 5);
});


// A partir daqui os testes são do interpretarComando (normaliza o texto e chama o cheat).
test('PARSER deve identificar e executar um cheat válido', () => {
    const JB = criarCresim('JB', 'MUSICA');

    interpretarComando('SORTENAVIDA', JB, [JB]);

    assert.equal(JB.cresceleons, 2500);
});


test('deve ignorar um comando de cheat inválido', () => {
    const JB = criarCresim('JB', 'MUSICA');

    interpretarComando('PALHETADODESTINO', JB, [JB]);

    assert.equal(JB.cresceleons, 1500);
    assert.equal(JB.energia, 32);
    assert.equal(JB.pontosDeHigiene, 28);
    assert.equal(JB.vida, 3600000);
});
test('metodo interpretarComando deve retornar undefined caso receba um valor inválido no parametro comando',()=>{

    const MJ = criarCresim('MJ', 'MUSICA')

    assert.equal(interpretarComando(null ,MJ,[MJ]), undefined)
    assert.equal(interpretarComando(undefined,MJ,[MJ]), undefined)
    assert.equal(interpretarComando('',MJ,[MJ]), undefined)
    assert.equal(interpretarComando(123,MJ,[MJ]), undefined)

})