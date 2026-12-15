// Estado global das transações: useReducer + Context + localStorage
import { useEffect, useReducer, type ReactNode } from 'react'
import { criarDadosDeExemplo } from '../dados/exemplo'
import type { Transacao } from '../tipos'
import { TransacoesContext, type ValorContexto } from './contexto'
import { transacoesReducer } from './transacoesReducer'

const CHAVE = 'controle-gastos:transacoes'

function carregarDoNavegador(): Transacao[] {
  try {
    const salvo = localStorage.getItem(CHAVE)
    return salvo ? (JSON.parse(salvo) as Transacao[]) : criarDadosDeExemplo()
  } catch {
    return criarDadosDeExemplo()
  }
}

export function TransacoesProvider({ children }: { children: ReactNode }) {
  // 3º argumento = função de inicialização: roda só uma vez
  const [transacoes, despachar] = useReducer(transacoesReducer, undefined, carregarDoNavegador)

  // Toda vez que a lista mudar, salva no navegador
  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(transacoes))
  }, [transacoes])

  // As funções "escondem" o despachar: os componentes não precisam
  // conhecer o formato das ações
  const valor: ValorContexto = {
    transacoes,
    adicionar: (dados) =>
      despachar({ tipo: 'adicionar', transacao: { ...dados, id: crypto.randomUUID() } }),
    editar: (id, dados) => despachar({ tipo: 'editar', id, dados }),
    remover: (id) => {
      const removida = transacoes.find((t) => t.id === id)
      despachar({ tipo: 'remover', id })
      return removida
    },
    restaurar: (transacao) => despachar({ tipo: 'restaurar', transacao }),
    limparTudo: () => despachar({ tipo: 'substituirTudo', transacoes: [] }),
  }

  return <TransacoesContext value={valor}>{children}</TransacoesContext>
}
