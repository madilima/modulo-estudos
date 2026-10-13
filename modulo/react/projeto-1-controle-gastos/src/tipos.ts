export type Tipo = 'entrada' | 'saida'

export const CATEGORIAS = [
  'Salário',
  'Freelance',
  'Moradia',
  'Alimentação',
  'Transporte',
  'Saúde',
  'Lazer',
  'Educação',
  'Outros',
] as const

export type Categoria = (typeof CATEGORIAS)[number]

export type Transacao = {
  id: string
  descricao: string
  /** Valor em CENTAVOS (número inteiro). R$ 12,34 é guardado como 1234. */
  valorCentavos: number
  tipo: Tipo
  categoria: Categoria
  /** Data no formato AAAA-MM-DD (o mesmo do <input type="date">) */
  data: string
}

export type NovaTransacao = Omit<Transacao, 'id'>

export type Filtros = {
  mes: string // AAAA-MM ou '' para todos
  tipo: Tipo | 'todos'
  categoria: Categoria | 'todas'
  busca: string
}
