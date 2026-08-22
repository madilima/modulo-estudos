/**
 * REQUISITO 03 - EVOLUÇÃO DE HABILIDADES (loja + treino)
 *
 * O ciclo de progressão do Cresim tem duas etapas:
 *
 *   1. COMPRAR um item na loja (ex.: um violão na categoria MUSICA).
 *      O item vai para o inventário e custa Cresceleons.
 *
 *   2. TREINAR com esse item. O treino gasta tempo, energia e higiene, e
 *      converte o item em pontos na habilidade correspondente.
 *
 * Os pontos acumulados definem a SENIORIDADE (JUNIOR / PLENO / SENIOR), que é
 * o que determina o salário lá em `gameplay/trabalho.js`.
 *
 * Detalhe da regra: se a habilidade treinada for a ASPIRAÇÃO do Cresim, ele
 * ganha +1 ponto de bônus — treinar o que se ama rende mais.
 */
import requestAPIData from "../services/request/request-method.js";
import {validaCresim} from "../services/validation/validaCresim.js";
import { consumirTempo } from "./tempo.js";
import { descontarPontosDeHigiene } from "./higiene.js";

// Custo fixo de um ciclo de treino.
const TEMPO_TREINO = 8000
const ENERGIA_TREINO = 4
const HIGIENE_TREINO = 2

/**
 * ETAPA 1 - Compra um item da loja e coloca no inventário.
 *
 * @param {object} cresim
 * @param {string} tipoDeItem - a categoria/habilidade, ex.: 'MUSICA'.
 * @param {number} indiceDoItem - posição do item dentro da categoria.
 */
export async function comprarItemDeHabilidade(cresim, tipoDeItem, indiceDoItem) {
    validaCresim(cresim)

    // O catálogo vem da API, não está escrito no código.
    const itemData = await requestAPIData('/itens-habilidades.json')
    const categoriaItem = itemData?.[tipoDeItem]

    if (!categoriaItem) {
        throw new Error('Categoria de item inválida')
    }

    const itemBuscado = categoriaItem[indiceDoItem]

    if (!itemBuscado) {
        throw new Error('item não encontrado no indice informado')
    }
    if (cresim.cresceleons < itemBuscado.preco) {
        throw new Error(`Cresceleons insuficientes para comprar o item(Cresceleons personagem = ${cresim.cresceleons} Cresceleons necessarios = ${itemBuscado.preco})`)

    }
    // Cria um array novo em vez de dar push (mantém o estilo imutável aqui).
    cresim.inventario = [...cresim.inventario, itemBuscado]
    cresim.cresceleons -= itemBuscado.preco
    console.log(`O item ${itemBuscado.nome} foi comprado e adicionado ao inventário do cresim ${cresim.nome}`)

}

/**
 * ETAPA 2 - Treina com um item do inventário e ganha pontos de habilidade.
 *
 * @param {object} cresim
 * @param {number} indiceItem - posição do item no inventário do Cresim.
 */
export async function treinarHabilidade(cresim, indiceItem) {
    validaCresim(cresim)

    // --- Validações: sem item, sem energia, sem higiene ou sem vida, não treina ---
    if (!cresim.inventario || cresim.inventario.length <= 0) {
        throw new Error('O personagem não possui itens no inventário, sendo assim não consegue treinar nenhuma habilidade')
    }
    if (indiceItem >= cresim.inventario.length || indiceItem < 0) {
        throw new Error('O indice selecionado não corresponde a um item válido no inventário')
    }
    if (cresim.energia <= ENERGIA_TREINO) {
        throw new Error('Energia insuficiente para treinar a tarefa')
    }
    if (cresim.pontosDeHigiene < HIGIENE_TREINO) {
        throw new Error('Higiene insuficiente para treinar, tome um banho antes')
    }
    if (cresim.vida < TEMPO_TREINO) {
        throw new Error('Tempo de vida insuficiente para um treino')
    }

    // --- Cobra o custo do treino ---
    cresim.energia -= ENERGIA_TREINO
    descontarPontosDeHigiene(cresim, HIGIENE_TREINO)
    consumirTempo(cresim, TEMPO_TREINO)

    const itemSelecionado = cresim.inventario[indiceItem]
    const catalogoCategorias = await requestAPIData('/itens-habilidades.json')

    // --- Descobre a qual habilidade o item pertence ---
    // O item guardado no inventário não carrega a categoria, então procuramos
    // o nome dele dentro de cada categoria do catálogo da API.
    let chaveEncontrada = null

    for (const [nomeCategoria, listaItens] of Object.entries(catalogoCategorias)) {
        const pertenceACategoria = listaItens.find(item => item.nome === itemSelecionado.nome)
        if (pertenceACategoria) {
            chaveEncontrada = nomeCategoria;
            break
        }
    }
    if (!chaveEncontrada) {
        throw new Error('Categoria do item não encontrada')
    }
    const chave = chaveEncontrada
    let valor = itemSelecionado.pontos

    // BÔNUS DE ASPIRAÇÃO: +1 ponto quando treina a habilidade que ele escolheu na criação.
    if (cresim.aspiracao === chave) {
        valor += 1
    }

    // Acumula os pontos na habilidade (ou cria a entrada, se for o 1º treino).
    if (chave in cresim.pontuacoesAspiracoes) {
        cresim.pontuacoesAspiracoes[chave] += valor
    } else {
        cresim.pontuacoesAspiracoes[chave] = valor
    }
    // Recalcula os níveis depois de mexer nos pontos.
    cresim.senioridadeAspiracoes = definirSenioridadeHabilidade(cresim)
}

/**
 * Converte os pontos de cada habilidade em nível de senioridade.
 *
 * Faixas:  0–16 = JUNIOR | 17–26 = PLENO | 27+ = SENIOR
 *
 * @returns {object} novo objeto no formato { GASTRONOMIA: 'PLENO', ... }
 */
export function definirSenioridadeHabilidade(cresim){

    validaCresim(cresim)

    const senioridade = (pontos)=>{
        if(pontos <= 0){
            return 'Senioridade inválida'
        }
        // O Cresim começa em JUNIOR com 0 pontos, então a faixa JUNIOR tem que ser de 0 a 16.
        return pontos <= 16 ? 'JUNIOR':
               pontos <= 26 ? 'PLENO':
               'SENIOR';
        }
        // Percorre { habilidade: pontos } e devolve { habilidade: nível }.
        return Object.fromEntries(
            Object.entries(cresim.pontuacoesAspiracoes).map(([aspiracao, pontos]) =>[
                aspiracao,
                senioridade(pontos)
            ])
        )
}

// Função antiga, mantida como referência: hoje quem valida é o `validaCresim`
// importado de services/validation. Nada neste arquivo a utiliza.
function validarCresim(cresim){
    if (!cresim|| typeof cresim !== 'object'){
        throw new Error("Cresim invalido")
    }
}
