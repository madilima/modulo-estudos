/**
 * REQUISITO 05 - MENU INTERAGIR (opção 3 do menu do Cresim)
 *
 * Três perguntas em sequência:
 *   1. com quem interagir -> só outros Cresims vivos
 *   2. qual categoria     -> apenas as liberadas pelo nível do relacionamento
 *   3. qual interação     -> escolhida pelo id vindo da API
 *
 * A regra de negócio (custos, pontos, bidirecionalidade) está toda em
 * cresim/relacionamentos.js. Aqui só montamos as listas e exibimos.
 */
import { perguntar } from './perguntar.js';
import { cresims } from '../stores/cresims.js';
import { estaVivo } from '../cresim/estado.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { interagir, INTERACOES, calcularNivelRelacionamento, obterCategoriasDisponiveis, pontosParaProximoNivel } from '../cresim/relacionamentos.js';

async function menuInteragir(cresim){

    // Tira da lista ele mesmo (ninguém interage consigo) e os mortos.
    const OUTROS = cresims.filter((outro) => outro !== cresim && estaVivo(outro));

    if (OUTROS.length === 0){
        console.log('\nNão existe outro Cresim vivo para interagir.');
        return;
    }

    console.log('\nCom quem deseja interagir?');

    for (let i = 0; i < OUTROS.length; i++){
        console.log(`${i + 1} - ${OUTROS[i].nome}`);
    }

    const ESCOLHA = await perguntar('Escolha um Cresim:', cresim);
    const OUTRO = OUTROS[Number(ESCOLHA) - 1];

    if (!OUTRO){
        console.log('\nCresim inválido.');
        return;
    }

    // --- Situação atual do relacionamento ---
    const PONTOS = cresim.relacionamentos[OUTRO.nome] || 0;
    const CATEGORIAS = obterCategoriasDisponiveis(PONTOS);

    console.log(`\nRelacionamento com ${OUTRO.nome}: ${PONTOS} pontos (${calcularNivelRelacionamento(PONTOS)})`);

    const PROXIMO = pontosParaProximoNivel(PONTOS);

    // null = já está em AMOR, o nível máximo.
    if (PROXIMO === null){
        console.log('Esse já é o nível máximo de relacionamento.');
    } else {
        console.log(`Faltam ${PROXIMO.faltam} ponto(s) para ${PROXIMO.proximo}.`);
    }

    // Só aparecem as categorias que o nível atual desbloqueou.
    console.log('\nCategorias liberadas:');

    for (let i = 0; i < CATEGORIAS.length; i++){
        console.log(`${i + 1} - ${CATEGORIAS[i]}`);
    }

    const ESCOLHA_CATEGORIA = await perguntar('Escolha uma categoria:', cresim);
    const CATEGORIA = CATEGORIAS[Number(ESCOLHA_CATEGORIA) - 1];

    if (!CATEGORIA){
        console.log('\nCategoria inválida.');
        return;
    }

    console.log(`\n--- ${CATEGORIA} ---`);

    // Aqui usamos o `id` da própria API (e não a posição na lista), porque é
    // por id que `interagir` busca a interação escolhida.
    for (const interacao of INTERACOES[CATEGORIA]){
        console.log(`${interacao.id} - ${interacao.interacao} (${interacao.pontos} pontos, ${interacao.energia} de energia)`);
    }

    const ID = await perguntar('Escolha uma interação:', cresim);

    await executarAcao(cresim, () => {
        const RESULTADO = interagir(cresim, OUTRO, CATEGORIA, Number(ID));
        console.log(`\n${cresim.nome} usou "${RESULTADO.interacao}" com ${OUTRO.nome}.`);
        console.log(`Relacionamento: ${RESULTADO.pontos} pontos (${RESULTADO.nivel})`);
    });
}

export {menuInteragir};
