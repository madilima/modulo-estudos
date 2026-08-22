/**
 * CAMADA: SERVIÇO DE API (dados externos)
 *
 * Empregos, itens de habilidade e interações NÃO ficam escritos no código:
 * eles são baixados de uma API pública do professor. Assim o jogo consome
 * dados reais e o conteúdo pode mudar sem alterar o projeto.
 *
 * Endpoints usados pelo jogo:
 *   /empregos.json           -> cargos, categorias e faixas salariais
 *   /itens-habilidades.json  -> itens da loja, por habilidade
 *   /interacoes.json         -> interações sociais por nível de relacionamento
 */
import axios from 'axios'

//Como a url é sempre a mesma, ela está hardcoded dentro do método, tendo como argumento apenas o endpoint(iniciado com '/')

/**
 * Faz um GET na API do jogo e devolve só o corpo da resposta (`data`).
 *
 * @param {string} endpoint - caminho iniciado com '/', ex.: '/empregos.json'.
 * @returns {Promise<any>} o JSON já convertido em objeto/array.
 * @throws repassa o erro para quem chamou (os menus tratam e avisam o jogador).
 */
async function requestAPIData(endpoint) {
    const URL_BASE_PROJETO = 'https://emilyspecht.github.io/the-cresim'
    const api = axios.create({
        baseURL: URL_BASE_PROJETO,
        timeout: 5000, // se a API demorar mais que 5s, desiste em vez de travar o jogo
        headers: {
            'Content-Type': 'application/json',
        }
    })
    try{
        const response = await api.get(endpoint)
        return response.data
    }catch (err){
        // Avisamos no terminal E relançamos: quem chamou decide o que fazer
        // (os menus mostram "não foi possível carregar..." e voltam).
        console.log('Erro ao buscar dados na API: ',err)
        throw err
    }
}
export default requestAPIData
