/**
 * CAMADA: MENU - BANHO (opção 7 do menu do Cresim)
 *
 * O menu mais simples: não tem escolha nenhuma, só confirma o custo e executa.
 * O banho enche a higiene de uma vez, custando 10 Cresceleons e 3.000ms de vida.
 *
 * Se faltar dinheiro ou vida, `tomarBanho` lança o erro e o `executarAcao`
 * mostra a mensagem na tela — por isso não há validação aqui.
 */
import { executarAcao } from '../gameplay/executarAcao.js';
import { tomarBanho, MAXIMO_HIGIENE, PRECO_BANHO, TEMPO_BANHO } from '../cresim/higiene.js';

async function menuBanho(cresim){

    console.log('\n--- Banho ---');
    console.log(`Higiene atual: ${cresim.pontosDeHigiene}/${MAXIMO_HIGIENE}`);
    // As constantes vêm do módulo de regra: se o preço mudar lá, a tela acompanha.
    console.log(`O banho custa ${PRECO_BANHO} Cresceleons e leva ${TEMPO_BANHO}ms.`);

    await executarAcao(cresim, async () => {
        await tomarBanho(cresim);
        console.log(`\n${cresim.nome} tomou banho e ficou limpinho!`);
    });

    console.log(`\nHigiene: ${cresim.pontosDeHigiene}/${MAXIMO_HIGIENE} | Cresceleons: ${cresim.cresceleons}`);
}

export { menuBanho };
