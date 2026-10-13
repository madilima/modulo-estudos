import { describe, expect, it } from 'vitest'
import { montarUrlCatalogo, precoEmCentavos, precoOriginalEmCentavos } from './api/produtos'
import { calcularSubtotal, carrinhoReducer, totalDeItens, type ItemCarrinho } from './carrinho/carrinhoReducer'
import { calcularFrete, faltaParaFreteGratis } from './utils/dinheiro'

const caneca = { id: 1, titulo: 'Caneca', imagem: '', precoCentavos: 4990, estoque: 3 }

describe('carrinhoReducer', () => {
  it('soma a quantidade quando o produto já está no carrinho', () => {
    let itens: ItemCarrinho[] = []
    itens = carrinhoReducer(itens, { tipo: 'adicionar', item: caneca, quantidade: 1 })
    itens = carrinhoReducer(itens, { tipo: 'adicionar', item: caneca, quantidade: 1 })
    expect(itens).toEqual([{ ...caneca, quantidade: 2 }])
  })

  it('nunca passa do estoque', () => {
    const itens = carrinhoReducer([], { tipo: 'adicionar', item: caneca, quantidade: 10 })
    expect(itens[0].quantidade).toBe(3)
    const alterado = carrinhoReducer(itens, { tipo: 'alterarQuantidade', id: 1, quantidade: 99 })
    expect(alterado[0].quantidade).toBe(3)
  })

  it('quantidade zero remove o item', () => {
    const itens = carrinhoReducer([{ ...caneca, quantidade: 2 }], { tipo: 'alterarQuantidade', id: 1, quantidade: 0 })
    expect(itens).toEqual([])
  })

  it('calcula total de itens e subtotal em centavos', () => {
    const itens = [
      { ...caneca, quantidade: 2 },
      { ...caneca, id: 2, precoCentavos: 1999, quantidade: 1 },
    ]
    expect(totalDeItens(itens)).toBe(3)
    expect(calcularSubtotal(itens)).toBe(11979)
  })
})

describe('frete', () => {
  it('cobra R$ 19,90 abaixo de R$ 299,00 e é grátis a partir daí', () => {
    expect(calcularFrete(0)).toBe(0)
    expect(calcularFrete(29899)).toBe(1990)
    expect(calcularFrete(29900)).toBe(0)
    expect(faltaParaFreteGratis(25000)).toBe(4900)
    expect(faltaParaFreteGratis(30000)).toBe(0)
  })
})

describe('API', () => {
  it('monta a URL do catálogo conforme os filtros', () => {
    expect(montarUrlCatalogo({ busca: '', categoria: '', pagina: 1 })).toContain('/products?limit=12&skip=0')
    expect(montarUrlCatalogo({ busca: '', categoria: 'laptops', pagina: 3 })).toContain(
      '/products/category/laptops?limit=12&skip=24',
    )
    // a busca tem prioridade sobre a categoria
    expect(montarUrlCatalogo({ busca: 'phone', categoria: 'laptops', pagina: 1 })).toMatch(
      /\/products\/search\?.*q=phone/,
    )
  })

  it('converte preços para centavos sem erro de arredondamento', () => {
    expect(precoEmCentavos({ price: 19.99 })).toBe(1999)
    expect(precoEmCentavos({ price: 0.1 + 0.2 })).toBe(30)
    const produto = { id: 1, title: '', price: 80, discountPercentage: 20, rating: 5, stock: 1, category: '', thumbnail: '' }
    expect(precoOriginalEmCentavos(produto)).toBe(10000)
  })
})
