// Loaders: buscam os dados ANTES de a página aparecer.
// O React Router passa a URL (request) e os parâmetros da rota (params).
// O request.signal cancela o fetch se a pessoa navegar para outro lugar.
import { data, type LoaderFunctionArgs } from 'react-router'
import { buscarProduto, listarCategorias, listarProdutos } from '../api/produtos'
import { buscarPedido } from '../utils/pedidos'

export async function carregarCatalogo({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url)
  const parametros = {
    busca: url.searchParams.get('q')?.trim() ?? '',
    categoria: url.searchParams.get('categoria') ?? '',
    pagina: Math.max(1, Number(url.searchParams.get('pagina')) || 1),
  }

  // As duas requisições saem AO MESMO TEMPO (em paralelo)
  const [pagina, categorias] = await Promise.all([
    listarProdutos(parametros, request.signal),
    listarCategorias(request.signal),
  ])

  return { pagina, categorias, parametros }
}

export async function carregarProduto({ params, request }: LoaderFunctionArgs) {
  return buscarProduto(params.id ?? '', request.signal)
}

export function carregarPedido({ params }: LoaderFunctionArgs) {
  const pedido = buscarPedido(params.numero ?? '')
  if (!pedido) throw data('Pedido não encontrado', { status: 404 })
  return pedido
}
