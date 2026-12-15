import axios from 'axios'

//Como a url é sempre a mesma, ela está hardcoded dentro do método, tendo como argumento apenas o endpoint(iniciado com '/')

// Faz um GET no endpoint informado e devolve só o corpo da resposta.
async function requestAPIData(endpoint) {
    const URL_BASE_PROJETO = 'https://emilyspecht.github.io/the-cresim'
    // Cliente com a URL base do projeto e timeout de 5s.
    const api = axios.create({
        baseURL: URL_BASE_PROJETO,
        timeout: 5000,
        headers: {
            'Content-Type': 'application/json',
        }
    })
    try{
        const response = await api.get(endpoint)
        return response.data
    }catch (error_){
        // Qualquer falha de rede vira um erro único e legível para o menu.
        throw new Error(`Erro ao buscar dados na API: ${error_.message}`)
    }
}
export default requestAPIData
