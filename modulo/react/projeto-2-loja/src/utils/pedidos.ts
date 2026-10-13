// "Banco de dados" de pedidos no localStorage (num sistema real seria uma API)
import type { ItemCarrinho } from '../carrinho/carrinhoReducer'

export type Pedido = {
  numero: string
  data: string // ISO
  itens: ItemCarrinho[]
  subtotal: number
  frete: number
  total: number
  cliente: { nome: string; email: string }
  endereco: { cep: string; rua: string; numero: string; bairro: string; cidade: string; uf: string }
  pagamento: 'pix' | 'cartao' | 'boleto'
}

const CHAVE = 'loja:pedidos'

function lerTodos(): Pedido[] {
  try {
    return JSON.parse(localStorage.getItem(CHAVE) ?? '[]') as Pedido[]
  } catch {
    return []
  }
}

export function salvarPedido(pedido: Pedido) {
  localStorage.setItem(CHAVE, JSON.stringify([...lerTodos(), pedido]))
}

export function buscarPedido(numero: string): Pedido | undefined {
  return lerTodos().find((p) => p.numero === numero)
}
