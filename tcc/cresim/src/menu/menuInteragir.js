import { perguntar } from './perguntar.js';
import { cresims } from '../stores/cresims.js';
import { estaVivo } from '../cresim/estado.js';
import { executarAcao } from '../gameplay/executarAcao.js';
import { interagir, INTERACOES, calcularNivelRelacionamento, obterCategoriasDisponiveis, pontosParaProximoNivel } from '../cresim/relacionamentos.js';

// Interação: escolhe o outro Cresim, a categoria liberada e a interação.
async function menuInteragir(cresim){

    // Só dá para interagir com outros Cresims que ainda estão vivos.
    const OUTROS = cresims.filter((outro) => outro !== cresim && estaVivo(outro));

    if (OUTROS.length === 0){
        console.log('\n🚫 Não existe outro Cresim vivo para interagir.');
        return;
    }

    console.log('\n🗣️  Com quem deseja interagir?');

    for (let i = 0; i < OUTROS.length; i++){
        console.log(`┠ [${i + 1}] 👤 ${OUTROS[i].nome}`);
    }

    const ESCOLHA = await perguntar('➢  Escolha um Cresim:', cresim);
    const OUTRO = OUTROS[Number(ESCOLHA) - 1];

    if (!OUTRO){
        console.log('\n🚫 Cresim inválido.');
        return;
    }

    // O nível do relacionamento define quais categorias aparecem.
    const PONTOS = cresim.relacionamentos[OUTRO.nome] || 0;
    const CATEGORIAS = obterCategoriasDisponiveis(PONTOS);

    console.log(`\n🫂  Relacionamento com ${OUTRO.nome}: ${PONTOS} pontos (${calcularNivelRelacionamento(PONTOS)})`);

    // Mostra quanto falta para subir de nível (null = já está no máximo).
    const PROXIMO = pontosParaProximoNivel(PONTOS);

    if (PROXIMO === null){
        console.log('🔒  Esse já é o nível máximo de relacionamento.');
    } else {
        console.log(`⚠️  Faltam ${PROXIMO.faltam} ponto(s) para ${PROXIMO.proximo}.`);
    }

    console.log('\n🔓 Categorias liberadas:');

    for (let i = 0; i < CATEGORIAS.length; i++){
        console.log(`[${i + 1}] ${CATEGORIAS[i]}`);
    }

    const ESCOLHA_CATEGORIA = await perguntar('➢ Escolha uma categoria:', cresim);
    const CATEGORIA = CATEGORIAS[Number(ESCOLHA_CATEGORIA) - 1];

    if (!CATEGORIA){
        console.log('\n🚫 Categoria inválida.');
        return;
    }

    console.log(`
╔═══════════════════╗
     ${CATEGORIA} 
╚═══════════════════╝
`);

    // Aqui a escolha é pelo id da interação, não pela posição na lista.
    for (const interacao of INTERACOES[CATEGORIA]){
        console.log(`[${interacao.id}] ${interacao.interacao} (${interacao.pontos} pontos, ${interacao.energia} de energia)`);
    }

    const ID = await perguntar('➢  Escolha uma interação:', cresim);

    // A interação gasta energia e tempo dos dois Cresims.
    await executarAcao(cresim, () => {
        const RESULTADO = interagir(cresim, OUTRO, CATEGORIA, Number(ID));
        console.log(`\n🫂  ${cresim.nome} usou "${RESULTADO.interacao}" com ${OUTRO.nome}.`);
        console.log(`Relacionamento: ${RESULTADO.pontos} pontos (${RESULTADO.nivel})`);
    });
}

export {menuInteragir};