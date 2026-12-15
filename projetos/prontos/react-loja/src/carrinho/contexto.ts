import { createContext, use } from 'react'
import type { ItemCarrinho } from './carrinhoReducer'

export type ValorCarrinho = {
  itens: ItemCarrinho[]
  quantidadeTotal: number
  subtotal: number
  adicionar: (item: Omit<ItemCarrinho, 'quantidade'>, quantidade?: number) => void
  alterarQuantidade: (id: number, quantidade: number) => void
  remover: (id: number) => void
  esvaziar: () => void
}

export const CarrinhoContext = createContext<ValorCarrinho | null>(null)

export function useCarrinho() {
  const valor = use(CarrinhoContext)
  if (!valor) throw new Error('useCarrinho precisa estar dentro de <CarrinhoProvider>')
  return valor
}
