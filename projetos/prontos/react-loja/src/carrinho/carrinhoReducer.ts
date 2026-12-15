// Regras do carrinho como função PURA (testável sem React)

export type ItemCarrinho = {
  id: number
  titulo: string
  imagem: string
  precoCentavos: number
  quantidade: number
  estoque: number
}

export type AcaoCarrinho =
  | { tipo: 'adicionar'; item: Omit<ItemCarrinho, 'quantidade'>; quantidade: number }
  | { tipo: 'alterarQuantidade'; id: number; quantidade: number }
  | { tipo: 'remover'; id: number }
  | { tipo: 'esvaziar' }

/** Nunca deixa a quantidade passar do estoque nem ficar menor que 1 */
function limitar(quantidade: number, estoque: number) {
  return Math.min(Math.max(1, Math.floor(quantidade)), estoque)
}

export function carrinhoReducer(itens: ItemCarrinho[], acao: AcaoCarrinho): ItemCarrinho[] {
  switch (acao.tipo) {
    case 'adicionar': {
      const existente = itens.find((i) => i.id === acao.item.id)
      if (existente) {
        return itens.map((i) =>
          i.id === acao.item.id
            ? { ...i, quantidade: limitar(i.quantidade + acao.quantidade, i.estoque) }
            : i,
        )
      }
      return [...itens, { ...acao.item, quantidade: limitar(acao.quantidade, acao.item.estoque) }]
    }
    case 'alterarQuantidade':
      if (acao.quantidade <= 0) return itens.filter((i) => i.id !== acao.id)
      return itens.map((i) =>
        i.id === acao.id ? { ...i, quantidade: limitar(acao.quantidade, i.estoque) } : i,
      )
    case 'remover':
      return itens.filter((i) => i.id !== acao.id)
    case 'esvaziar':
      return []
  }
}

export function totalDeItens(itens: ItemCarrinho[]) {
  return itens.reduce((soma, i) => soma + i.quantidade, 0)
}

export function calcularSubtotal(itens: ItemCarrinho[]) {
  return itens.reduce((soma, i) => soma + i.precoCentavos * i.quantidade, 0)
}
