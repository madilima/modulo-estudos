// O contexto e o hook de leitura ficam separados do Provider:
// arquivos de componente devem exportar só componentes (Fast Refresh).
import { createContext, use } from 'react'
import type { NovaTransacao, Transacao } from '../tipos'

export type ValorContexto = {
  transacoes: Transacao[]
  adicionar: (dados: NovaTransacao) => void
  editar: (id: string, dados: NovaTransacao) => void
  remover: (id: string) => Transacao | undefined
  restaurar: (transacao: Transacao) => void
  limparTudo: () => void
}

export const TransacoesContext = createContext<ValorContexto | null>(null)

export function useTransacoes() {
  const contexto = use(TransacoesContext)
  if (!contexto) throw new Error('useTransacoes precisa estar dentro de <TransacoesProvider>')
  return contexto
}
