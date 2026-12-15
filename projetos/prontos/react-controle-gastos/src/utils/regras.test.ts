import { describe, expect, it } from 'vitest'
import { transacoesReducer } from '../estado/transacoesReducer'
import type { Transacao } from '../tipos'
import { calcularResumo, filtrarTransacoes, gastosPorCategoria } from './calculos'
import { gerarCsv } from './csv'
import { formatarMoeda, paraCentavos } from './dinheiro'

const t = (dados: Partial<Transacao> & Pick<Transacao, 'id'>): Transacao => ({
  descricao: 'Teste',
  valorCentavos: 1000,
  tipo: 'saida',
  categoria: 'Outros',
  data: '2026-10-01',
  ...dados,
})

describe('dinheiro', () => {
  it.each([
    ['1234,56', 123456],
    ['1.234,56', 123456],
    ['1234.56', 123456],
    ['R$ 10', 1000],
    ['0,1', 10],
    ['7', 700],
  ])('paraCentavos("%s") = %i', (texto, centavos) => {
    expect(paraCentavos(texto)).toBe(centavos)
  })

  it.each(['', 'abc', '1,234', '12,345', '-5'])('rejeita "%s"', (texto) => {
    expect(paraCentavos(texto)).toBeNull()
  })

  it('somar centavos não tem erro de arredondamento', () => {
    // 0,10 + 0,20 em reais = 10 + 20 centavos
    expect(paraCentavos('0,10')! + paraCentavos('0,20')!).toBe(30)
    expect(0.1 + 0.2).not.toBe(0.3) // é por isso que guardamos centavos!
  })

  it('formata em reais', () => {
    // o Intl usa espaço não separável entre "R$" e o número
    expect(formatarMoeda(123456).replace(/\s/g, ' ')).toBe('R$ 1.234,56')
  })
})

describe('cálculos', () => {
  const lista = [
    t({ id: '1', tipo: 'entrada', valorCentavos: 500000, categoria: 'Salário', data: '2026-10-05' }),
    t({ id: '2', valorCentavos: 150000, categoria: 'Moradia', data: '2026-10-06', descricao: 'Aluguel' }),
    t({ id: '3', valorCentavos: 50000, categoria: 'Alimentação', data: '2026-10-08' }),
    t({ id: '4', valorCentavos: 9999, categoria: 'Alimentação', data: '2026-09-20' }),
  ]

  it('calcula entradas, saídas e saldo', () => {
    expect(calcularResumo(lista)).toEqual({ entradas: 500000, saidas: 209999, saldo: 290001 })
  })

  it('soma gastos por categoria, do maior para o menor', () => {
    const outubro = filtrarTransacoes(lista, { mes: '2026-10', tipo: 'todos', categoria: 'todas', busca: '' })
    expect(gastosPorCategoria(outubro)).toEqual([
      { categoria: 'Moradia', total: 150000, percentual: 75 },
      { categoria: 'Alimentação', total: 50000, percentual: 25 },
    ])
  })

  it('filtra por mês, tipo e busca, e ordena do mais recente', () => {
    const resultado = filtrarTransacoes(lista, { mes: '', tipo: 'saida', categoria: 'todas', busca: '' })
    expect(resultado.map((x) => x.id)).toEqual(['3', '2', '4'])

    const busca = filtrarTransacoes(lista, { mes: '', tipo: 'todos', categoria: 'todas', busca: 'ALUG' })
    expect(busca.map((x) => x.id)).toEqual(['2'])
  })
})

describe('transacoesReducer', () => {
  it('adiciona, edita e remove sem alterar o array original', () => {
    const inicial: Transacao[] = []
    const comUma = transacoesReducer(inicial, { tipo: 'adicionar', transacao: t({ id: 'a' }) })
    expect(inicial).toHaveLength(0) // o estado antigo continua igual
    expect(comUma).toHaveLength(1)

    const editada = transacoesReducer(comUma, {
      tipo: 'editar',
      id: 'a',
      dados: { descricao: 'Novo', valorCentavos: 5, tipo: 'entrada', categoria: 'Lazer', data: '2026-01-01' },
    })
    expect(editada[0]).toMatchObject({ id: 'a', descricao: 'Novo', valorCentavos: 5 })

    expect(transacoesReducer(editada, { tipo: 'remover', id: 'a' })).toEqual([])
  })
})

describe('CSV', () => {
  it('gera cabeçalho e linhas com ponto e vírgula', () => {
    const csv = gerarCsv([t({ id: '1', descricao: 'Pizza "grande"', valorCentavos: 4590 })])
    expect(csv).toBe(
      'Data;Descrição;Categoria;Tipo;Valor\n01/10/2026;"Pizza ""grande""";Outros;Saída;-45,90',
    )
  })
})
