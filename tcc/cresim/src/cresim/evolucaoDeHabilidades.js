import requestAPIData from "../services/request/request-method.js";
import {validaCresim} from "../services/validation/validaCresim.js";
import { consumirTempo } from "./tempo.js";
import { descontarPontosDeHigiene } from "./higiene.js";

// Custos fixos de um treino.
const TEMPO_TREINO = 8000
const ENERGIA_TREINO = 4
const HIGIENE_TREINO = 2

// Compra um item de habilidade da API e coloca no inventário do Cresim.
export async function comprarItemDeHabilidade(cresim, tipoDeItem, indiceDoItem) {
    validaCresim(cresim)

    // Busca o catálogo de itens e seleciona a categoria pedida.
    const itemData = await requestAPIData('/itens-habilidades.json')
    const categoriaItem = itemData?.[tipoDeItem]

    if (!categoriaItem) {
        throw new Error('Categoria de item inválida')
    }

    // Item escolhido pela posição na lista da categoria.
    const itemBuscado = categoriaItem[indiceDoItem]

    if (!itemBuscado) {
        throw new Error('item não encontrado no indice informado')
    }
    // Sem dinheiro suficiente, a compra é bloqueada.
    if (cresim.cresceleons < itemBuscado.preco) {
        throw new Error(`Cresceleons insuficientes para comprar o item(Cresceleons personagem = ${cresim.cresceleons} Cresceleons necessarios = ${itemBuscado.preco})`)

    }
    // Efetiva a compra: item entra no inventário e o preço sai do saldo.
    cresim.inventario = [...cresim.inventario, itemBuscado]
    cresim.cresceleons -= itemBuscado.preco
    console.log(`O item ${itemBuscado.nome} foi comprado e adicionado ao inventário do cresim ${cresim.nome}`)

}

// Treina usando um item do inventário: gasta recursos e soma pontos na aspiração do item.
export async function treinarHabilidade(cresim, indiceItem) {
    validaCresim(cresim)

    // Sem item no inventário não há o que treinar.
    if (!cresim.inventario || cresim.inventario.length <= 0) {
        throw new Error('O personagem não possui itens no inventário, sendo assim não consegue treinar nenhuma habilidade')
    }
    if (indiceItem >= cresim.inventario.length || indiceItem < 0) {
        throw new Error('O indice selecionado não corresponde a um item válido no inventário')
    }
    // Checa se o Cresim tem energia, higiene e tempo de vida para o treino.
    if (cresim.energia <= ENERGIA_TREINO) {
        throw new Error('Energia insuficiente para treinar a tarefa')
    }
    if (cresim.pontosDeHigiene < HIGIENE_TREINO) {
        throw new Error('Higiene insuficiente para treinar, tome um banho antes')
    }
    if (cresim.vida < TEMPO_TREINO) {
        throw new Error('Tempo de vida insuficiente para um treino')
    }

    // Cobra os custos do treino.
    cresim.energia -= ENERGIA_TREINO
    descontarPontosDeHigiene(cresim, HIGIENE_TREINO)
    consumirTempo(cresim, TEMPO_TREINO)

    const itemSelecionado = cresim.inventario[indiceItem]
    const catalogoCategorias = await requestAPIData('/itens-habilidades.json')

    // Descobre a qual categoria (aspiração) o item pertence.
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

    // Treinar na própria aspiração rende 1 ponto extra.
    if (cresim.aspiracao === chave) {
        valor += 1
    }

    // Acumula os pontos na aspiração correspondente.
    if (chave in cresim.pontuacoesAspiracoes) {
        cresim.pontuacoesAspiracoes[chave] += valor
    } else {
        cresim.pontuacoesAspiracoes[chave] = valor
    }
    // Recalcula a senioridade depois de pontuar.
    cresim.senioridadeAspiracoes = definirSenioridadeHabilidade(cresim)
}
// Converte os pontos de cada aspiração em nível de senioridade.
export function definirSenioridadeHabilidade(cresim){

    validaCresim(cresim)

    // Faixas de pontos -> nível.
    const senioridade = (pontos)=>{
        if(pontos <= 0){
            return 'Senioridade inválida'
        }
        if(pontos <= 16){
            return 'JUNIOR'
        }
        if(pontos <= 26){
            return 'PLENO'
        }
        return 'SENIOR';
        }
        // Aplica a faixa em todas as aspiração pontuadas e devolve um novo objeto.
        return Object.fromEntries(
            Object.entries(cresim.pontuacoesAspiracoes).map(([aspiracao, pontos]) =>[
                aspiracao,
                senioridade(pontos)
            ])
        )
}

