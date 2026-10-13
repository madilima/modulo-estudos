// Camada de acesso à API. Os componentes NÃO chamam fetch direto:
// usam estas funções, que já devolvem dados tipados e tratam erros.
// API de testes gratuita: https://dummyjson.com (preços fictícios)
import { data } from 'react-router'

const BASE = 'https://dummyjson.com'
export const POR_PAGINA = 12

export type ResumoProduto = {
  id: number
  title: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  category: string
  thumbnail: string
}

export type Avaliacao = {
  rating: number
  comment: string
  date: string
  reviewerName: string
}

export type Produto = ResumoProduto & {
  description: string
  brand?: string
  images: string[]
  reviews: Avaliacao[]
  warrantyInformation: string
  shippingInformation: string
  returnPolicy: string
}

export type Categoria = { slug: string; name: string }

export type PaginaDeProdutos = {
  products: ResumoProduto[]
  total: number
  skip: number
  limit: number
}

export type ParametrosCatalogo = {
  busca: string
  categoria: string
  pagina: number
}

const CAMPOS = 'title,price,discountPercentage,rating,stock,category,thumbnail'

/** Função pura: monta a URL certa para cada combinação de filtros */
export function montarUrlCatalogo({ busca, categoria, pagina }: ParametrosCatalogo): string {
  const consulta = new URLSearchParams({
    limit: String(POR_PAGINA),
    skip: String((pagina - 1) * POR_PAGINA),
    select: CAMPOS,
  })
  // A API não combina busca com categoria: a busca tem prioridade
  if (busca) {
    consulta.set('q', busca)
    return `${BASE}/products/search?${consulta}`
  }
  if (categoria) return `${BASE}/products/category/${encodeURIComponent(categoria)}?${consulta}`
  return `${BASE}/products?${consulta}`
}

async function buscarJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  let resposta: Response
  try {
    resposta = await fetch(url, { signal })
  } catch (erro) {
    if (signal?.aborted) throw erro // navegação cancelada: não é erro de verdade
    throw data('Não foi possível falar com a loja. Verifique sua conexão.', { status: 503 })
  }
  if (resposta.status === 404) throw data('Não encontramos o que você procurou.', { status: 404 })
  if (!resposta.ok) throw data('A loja está com problemas. Tente de novo.', { status: resposta.status })
  return resposta.json() as Promise<T>
}

export function listarProdutos(parametros: ParametrosCatalogo, signal?: AbortSignal) {
  return buscarJson<PaginaDeProdutos>(montarUrlCatalogo(parametros), signal)
}

export function buscarProduto(id: string, signal?: AbortSignal) {
  if (!/^\d+$/.test(id)) throw data('Produto inválido', { status: 404 })
  return buscarJson<Produto>(`${BASE}/products/${id}`, signal)
}

export function listarCategorias(signal?: AbortSignal) {
  return buscarJson<Categoria[]>(`${BASE}/products/categories`, signal)
}

/** Preço com desconto, em centavos (dinheiro sempre em inteiros) */
export function precoEmCentavos(produto: Pick<ResumoProduto, 'price'>): number {
  return Math.round(produto.price * 100)
}

/** Preço "de", antes do desconto, em centavos */
export function precoOriginalEmCentavos(produto: ResumoProduto): number {
  return Math.round((produto.price / (1 - produto.discountPercentage / 100)) * 100)
}
