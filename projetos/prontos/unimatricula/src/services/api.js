// Comunicação com a API (back-end). Todas as telas usam estas funções em vez de chamar fetch direto.
const URL_BASE = '/api'

async function requisicao(caminho, opcoes = {}) {
  let resposta
  try {
    resposta = await fetch(URL_BASE + caminho, {
      ...opcoes,
      headers: { 'Content-Type': 'application/json' },
      body: opcoes.body ? JSON.stringify(opcoes.body) : undefined,
    })
  } catch {
    throw new Error('Não foi possível conectar à API. Verifique se ela está rodando (npm run dev).')
  }

  // 204 = sucesso sem conteúdo (ex.: exclusão)
  if (resposta.status === 204) return null
  const corpo = await resposta.json().catch(() => null)

  if (!resposta.ok) {
    const detalhes = corpo?.detalhes ?? []
    const erro = new Error(detalhes.join(' ') || corpo?.erro || `Erro ${resposta.status} ao comunicar com a API.`)
    erro.detalhes = detalhes
    throw erro
  }
  return corpo
}

export const api = {
  listar: (colecao, filtros = {}) => {
    const busca = new URLSearchParams(filtros).toString()
    return requisicao(`/${colecao}${busca ? `?${busca}` : ''}`)
  },
  buscar: (colecao, id) => requisicao(`/${colecao}/${id}`),
  criar: (colecao, dados) => requisicao(`/${colecao}`, { method: 'POST', body: dados }),
  atualizar: (colecao, id, dados) => requisicao(`/${colecao}/${id}`, { method: 'PUT', body: dados }),
  remover: (colecao, id) => requisicao(`/${colecao}/${id}`, { method: 'DELETE' }),
  restaurarExemplo: () => requisicao('/restaurar', { method: 'POST' }),
}
