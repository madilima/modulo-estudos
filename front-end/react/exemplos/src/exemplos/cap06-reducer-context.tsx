// Capítulo 6 — useReducer + Context: estado global de um carrinho
import { createContext, use, useReducer, type ReactNode } from 'react'
import { carrinhoReducer, type Acao, type ItemCarrinho, type Produto } from './cap06-carrinho-reducer'

// O Context leva o estado para qualquer componente, sem "prop drilling"
type ValorCarrinho = { itens: ItemCarrinho[]; despachar: (acao: Acao) => void }
const CarrinhoContext = createContext<ValorCarrinho | null>(null)

function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [itens, despachar] = useReducer(carrinhoReducer, [])
  // No React 19 o próprio contexto é o provider: <Contexto value={...}>
  return <CarrinhoContext value={{ itens, despachar }}>{children}</CarrinhoContext>
}

// Hook que lê o contexto e avisa se for usado fora do provider
function useCarrinho() {
  const valor = use(CarrinhoContext) // use() pode ser chamado até dentro de if
  if (!valor) throw new Error('useCarrinho precisa estar dentro de <CarrinhoProvider>')
  return valor
}

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

const PRODUTOS: Produto[] = [
  { id: 1, nome: 'Caneca', preco: 39.9 },
  { id: 2, nome: 'Camiseta', preco: 79.9 },
  { id: 3, nome: 'Adesivos', preco: 12.5 },
]

function Vitrine() {
  const { despachar } = useCarrinho()
  return (
    <ul className="vitrine">
      {PRODUTOS.map((produto) => (
        <li key={produto.id}>
          {produto.nome} — {moeda.format(produto.preco)}{' '}
          <button onClick={() => despachar({ tipo: 'adicionar', produto })}>
            Adicionar
          </button>
        </li>
      ))}
    </ul>
  )
}

// Componente "longe" da vitrine que também enxerga o carrinho
function IconeCarrinho() {
  const { itens } = useCarrinho()
  const quantidade = itens.reduce((soma, item) => soma + item.quantidade, 0)
  return <p className="selo">🛒 {quantidade} item(ns)</p>
}

function ResumoCarrinho() {
  const { itens, despachar } = useCarrinho()
  const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  if (itens.length === 0) return <p>Carrinho vazio.</p>

  return (
    <>
      <ul>
        {itens.map((item) => (
          <li key={item.id} className="linha">
            {item.nome}
            <input
              type="number"
              min={0}
              value={item.quantidade}
              aria-label={`quantidade de ${item.nome}`}
              onChange={(e) =>
                despachar({
                  tipo: 'alterarQuantidade',
                  id: item.id,
                  quantidade: Number(e.target.value),
                })
              }
            />
            {moeda.format(item.preco * item.quantidade)}
          </li>
        ))}
      </ul>
      <p>
        <strong>Total: {moeda.format(total)}</strong>{' '}
        <button onClick={() => despachar({ tipo: 'esvaziar' })}>Esvaziar</button>
      </p>
    </>
  )
}

export default function ExemploReducerContext() {
  return (
    <CarrinhoProvider>
      <IconeCarrinho />
      <Vitrine />
      <ResumoCarrinho />
    </CarrinhoProvider>
  )
}
