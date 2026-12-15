import { useEffect, useReducer, type ReactNode } from 'react'
import { calcularSubtotal, carrinhoReducer, totalDeItens, type ItemCarrinho } from './carrinhoReducer'
import { CarrinhoContext, type ValorCarrinho } from './contexto'

const CHAVE = 'loja:carrinho'

function carregar(): ItemCarrinho[] {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? '[]') as ItemCarrinho[]
  } catch {
    return []
  }
}

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [itens, despachar] = useReducer(carrinhoReducer, undefined, carregar)

  // O carrinho sobrevive a um F5 e a fechar a aba
  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(itens))
  }, [itens])

  const valor: ValorCarrinho = {
    itens,
    quantidadeTotal: totalDeItens(itens),
    subtotal: calcularSubtotal(itens),
    adicionar: (item, quantidade = 1) => despachar({ tipo: 'adicionar', item, quantidade }),
    alterarQuantidade: (id, quantidade) => despachar({ tipo: 'alterarQuantidade', id, quantidade }),
    remover: (id) => despachar({ tipo: 'remover', id }),
    esvaziar: () => despachar({ tipo: 'esvaziar' }),
  }

  return <CarrinhoContext value={valor}>{children}</CarrinhoContext>
}
