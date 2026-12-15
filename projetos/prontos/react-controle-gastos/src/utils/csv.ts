import type { Transacao } from '../tipos'
import { formatarData } from './calculos'
import { centavosParaTexto } from './dinheiro'

/** Gera um CSV com ";" (o Excel em português abre direto) */
export function gerarCsv(transacoes: Transacao[]): string {
  const cabecalho = ['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor']
  const linhas = transacoes.map((t) => [
    formatarData(t.data),
    `"${t.descricao.replace(/"/g, '""')}"`,
    t.categoria,
    t.tipo === 'entrada' ? 'Entrada' : 'Saída',
    (t.tipo === 'saida' ? '-' : '') + centavosParaTexto(t.valorCentavos),
  ])
  return [cabecalho, ...linhas].map((linha) => linha.join(';')).join('\n')
}

/** Faz o navegador baixar um arquivo gerado na hora */
export function baixarArquivo(nome: string, conteudo: string) {
  // O "\uFEFF" (BOM) avisa o Excel que o arquivo é UTF-8 (acentos corretos)
  const blob = new Blob(['\uFEFF' + conteudo], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = nome
  link.click()
  URL.revokeObjectURL(url)
}
