import { useCallback, useEffect, useState } from 'react'
import { api } from '../services/api.js'

/**
 * Busca várias coleções da API ao mesmo tempo.
 *
 *   const { turmas, disciplinas, carregando, erro, recarregar } = useColecoes(['turmas', 'disciplinas'])
 *
 * - Enquanto a primeira busca não termina, "carregando" é true.
 * - "recarregar()" busca tudo de novo (ex.: depois de salvar ou excluir) sem piscar a tela.
 */
export function useColecoes(nomes) {
  const chave = nomes.join(',')
  const [dados, setDados] = useState({})
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState(null)
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    // Evita atualizar o estado se o componente sair da tela antes da resposta chegar
    let ativo = true
    const colecoes = chave.split(',')

    Promise.all(colecoes.map((nome) => api.listar(nome)))
      .then((listas) => {
        if (!ativo) return
        setDados(Object.fromEntries(colecoes.map((nome, i) => [nome, listas[i]])))
        setErro(null)
      })
      .catch((e) => ativo && setErro(e.message))
      .finally(() => ativo && setCarregando(false))

    return () => {
      ativo = false
    }
    // "versao" não é lida aqui dentro: mudar o valor dela é o que dispara uma nova busca
  }, [chave, versao])

  const recarregar = useCallback(() => setVersao((v) => v + 1), [])

  const listas = Object.fromEntries(nomes.map((nome) => [nome, dados[nome] ?? []]))
  return { ...listas, carregando, erro, recarregar }
}
