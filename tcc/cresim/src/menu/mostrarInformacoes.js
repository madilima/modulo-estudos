/**
 * CAMADA: MENU - FICHA DO CRESIM (opção 1 do menu do Cresim)
 *
 * Tela puramente informativa: monta o "status" completo do personagem.
 * Não altera nada e não gasta tempo de vida — por isso não passa por
 * `executarAcao`. É a tela usada para mostrar, na apresentação, o efeito
 * de cada ação nos atributos.
 */
import { energiaMaxima } from '../cresim/energia.js';
import { MAXIMO_HIGIENE } from '../cresim/higiene.js';
import { calcularNivelRelacionamento } from '../cresim/relacionamentos.js';
import { ASPIRACOES_VALIDAS } from '../cresim/criacao.js';

function mostrarInformacoes(cresim){

    console.log(`\n--- ${cresim.nome} ---`);
    console.log(`Aspiração: ${cresim.aspiracao}`);
    console.log(`Dia: ${cresim.dia}`);
    console.log(`Vida restante: ${cresim.vida}ms`);
    console.log(`Cresceleons: ${cresim.cresceleons}`);
    // Mostramos "atual/máximo" para o jogador saber o quanto ainda dá para encher.
    console.log(`Energia: ${cresim.energia}/${energiaMaxima}`);
    console.log(`Higiene: ${cresim.pontosDeHigiene}/${MAXIMO_HIGIENE}`);

    mostrarHabilidades(cresim);
    mostrarInventario(cresim);
    mostrarRelacionamentos(cresim);
}

function mostrarHabilidades(cresim){

    // O Cresim começa JUNIOR com 0 pontos em todas, entao mostramos as 5 sempre.
    // Percorremos a lista fixa de aspirações (e não as chaves do objeto), porque
    // habilidades nunca treinadas nem existem dentro de `pontuacoesAspiracoes`.
    console.log('Habilidades:');

    for (const habilidade of ASPIRACOES_VALIDAS){
        const PONTOS = cresim.pontuacoesAspiracoes[habilidade] || 0;
        const NIVEL = cresim.senioridadeAspiracoes[habilidade] || 'JUNIOR';
        // Marca visual para lembrar qual habilidade rende +1 ponto no treino.
        const MARCA = habilidade === cresim.aspiracao ? ' <- aspiração' : '';
        console.log(`  ${habilidade}: ${PONTOS} pontos (${NIVEL})${MARCA}`);
    }
}

function mostrarInventario(cresim){

    if (cresim.inventario.length === 0){
        console.log('Inventário: vazio');
        return;
    }

    console.log('Inventário:');

    for (const item of cresim.inventario){
        console.log(`  ${item.nome} (${item.pontos} pontos)`);
    }
}

function mostrarRelacionamentos(cresim){

    // As chaves do objeto são os nomes dos outros Cresims já conhecidos.
    const NOMES = Object.keys(cresim.relacionamentos);

    if (NOMES.length === 0){
        console.log('Relacionamentos: nenhum ainda');
        return;
    }

    console.log('Relacionamentos:');

    for (const nome of NOMES){
        const PONTOS = cresim.relacionamentos[nome];
        // Guardamos só os pontos; o nível é sempre recalculado na hora de exibir.
        console.log(`  ${nome}: ${PONTOS} pontos (${calcularNivelRelacionamento(PONTOS)})`);
    }
}

export { mostrarInformacoes };
