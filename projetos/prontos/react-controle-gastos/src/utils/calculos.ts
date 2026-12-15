// Funções PURAS com as regras de negócio. Não sabem nada de React,
// então são fáceis de testar e de reaproveitar.
import type { Categoria, Filtros, Transacao } from '../tipos'

export type Resumo = { entradas: number; saidas: number; saldo: number }

export function calcularResumo(transacoes: Transacao[]): Resumo {
  let entradas = 0
  let saidas = 0
  for (const t of transacoes) {
    if (t.tipo === 'entrada') entradas += t.valorCentavos
    else saidas += t.valorCentavos
  }
  return { entradas, saidas, saldo: entradas - saidas }
}

export type GastoCategoria = { categoria: Categoria; total: number; percentual: number }

/** Soma as SAÍDAS por categoria, da maior para a menor */
export function gastosPorCategoria(transacoes: Transacao[]): GastoCategoria[] {
  const totais = new Map<Categoria, number>()
  for (const t of transacoes) {
    if (t.tipo !== 'saida') continue
    totais.set(t.categoria, (totais.get(t.categoria) ?? 0) + t.valorCentavos)
  }

  const totalGeral = [...totais.values()].reduce((a, b) => a + b, 0)
  return [...totais.entries()]
    .map(([categoria, total]) => ({
      categoria,
      total,
      percentual: totalGeral === 0 ? 0 : Math.round((total / totalGeral) * 1000) / 10,
    }))
    .sort((a, b) => b.total - a.total)
}

export function filtrarTransacoes(transacoes: Transacao[], filtros: Filtros): Transacao[] {
  const busca = filtros.busca.trim().toLowerCase()
  return transacoes
    .filter((t) => !filtros.mes || t.data.startsWith(filtros.mes))
    .filter((t) => filtros.tipo === 'todos' || t.tipo === filtros.tipo)
    .filter((t) => filtros.categoria === 'todas' || t.categoria === filtros.categoria)
    .filter((t) => !busca || t.descricao.toLowerCase().includes(busca))
    .sort((a, b) => b.data.localeCompare(a.data)) // mais recentes primeiro
}

/** Meses (AAAA-MM) que têm transações, do mais recente para o mais antigo */
export function mesesDisponiveis(transacoes: Transacao[]): string[] {
  return [...new Set(transacoes.map((t) => t.data.slice(0, 7)))].sort().reverse()
}

/** "2026-10" → "outubro de 2026" */
export function nomeDoMes(mes: string): string {
  const [ano, numero] = mes.split('-').map(Number)
  return new Date(ano, numero - 1, 1).toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
}

/** "2026-10-05" → "05/10/2026" (sem usar Date, para não sofrer com fuso horário) */
export function formatarData(data: string): string {
  const [ano, mes, dia] = data.split('-')
  return `${dia}/${mes}/${ano}`
}
