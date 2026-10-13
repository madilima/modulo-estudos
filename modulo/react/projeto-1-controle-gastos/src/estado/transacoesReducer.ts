// Todas as mudanças na lista de transações passam por aqui.
// O reducer é PURO: recebe o estado e uma ação e devolve um estado NOVO.
import type { NovaTransacao, Transacao } from '../tipos'

export type AcaoTransacao =
  | { tipo: 'adicionar'; transacao: Transacao }
  | { tipo: 'editar'; id: string; dados: NovaTransacao }
  | { tipo: 'remover'; id: string }
  | { tipo: 'restaurar'; transacao: Transacao } // usado pelo "desfazer"
  | { tipo: 'substituirTudo'; transacoes: Transacao[] }

export function transacoesReducer(
  estado: Transacao[],
  acao: AcaoTransacao,
): Transacao[] {
  switch (acao.tipo) {
    case 'adicionar':
    case 'restaurar':
      return [...estado, acao.transacao]
    case 'editar':
      return estado.map((t) => (t.id === acao.id ? { ...acao.dados, id: t.id } : t))
    case 'remover':
      return estado.filter((t) => t.id !== acao.id)
    case 'substituirTudo':
      return acao.transacoes
  }
}
