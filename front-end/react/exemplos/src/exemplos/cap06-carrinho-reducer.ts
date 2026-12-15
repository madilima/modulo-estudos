// Capítulo 6 — O reducer do carrinho fica num arquivo próprio:
// é uma função pura, fácil de testar sem renderizar nada.

export type Produto = { id: number; nome: string; preco: number }
export type ItemCarrinho = Produto & { quantidade: number }

// Todas as formas de mudar o estado, descritas como "ações"
export type Acao =
  | { tipo: 'adicionar'; produto: Produto }
  | { tipo: 'remover'; id: number }
  | { tipo: 'alterarQuantidade'; id: number; quantidade: number }
  | { tipo: 'esvaziar' }

// O reducer é uma função PURA: (estado atual, ação) => novo estado
export function carrinhoReducer(estado: ItemCarrinho[], acao: Acao): ItemCarrinho[] {
  switch (acao.tipo) {
    case 'adicionar': {
      const existe = estado.find((item) => item.id === acao.produto.id)
      if (existe) {
        return estado.map((item) =>
          item.id === acao.produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item,
        )
      }
      return [...estado, { ...acao.produto, quantidade: 1 }]
    }
    case 'remover':
      return estado.filter((item) => item.id !== acao.id)
    case 'alterarQuantidade':
      if (acao.quantidade <= 0) return estado.filter((item) => item.id !== acao.id)
      return estado.map((item) =>
        item.id === acao.id ? { ...item, quantidade: acao.quantidade } : item,
      )
    case 'esvaziar':
      return []
  }
}
