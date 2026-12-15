// Testa uma página de verdade: carrinho (Context) + roteador em memória
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { CarrinhoProvider } from '../carrinho/CarrinhoProvider'
import Carrinho from './Carrinho'

function renderizarCarrinho(itens: unknown[]) {
  localStorage.setItem('loja:carrinho', JSON.stringify(itens))
  const roteador = createMemoryRouter([{ path: '/', Component: Carrinho }])
  render(
    <CarrinhoProvider>
      <RouterProvider router={roteador} />
    </CarrinhoProvider>,
  )
}

const texto = (el: HTMLElement) => el.textContent?.replace(/\s/g, ' ')

describe('Página do carrinho', () => {
  it('mostra o estado vazio', () => {
    renderizarCarrinho([])
    expect(screen.getByRole('heading', { name: 'Seu carrinho está vazio' })).toBeInTheDocument()
  })

  it('soma o frete abaixo de R$ 299 e tira o frete quando passa do valor', async () => {
    const usuario = userEvent.setup()
    renderizarCarrinho([{ id: 7, titulo: 'Fone', imagem: 'fone.png', precoCentavos: 15000, quantidade: 1, estoque: 5 }])

    expect(texto(screen.getByTestId('total'))).toBe('R$ 169,90') // 150,00 + 19,90
    expect(screen.getByText(/Faltam R\$\s149,00 para ganhar frete grátis/)).toBeInTheDocument()

    expect(screen.getByRole('button', { name: 'Diminuir Fone' })).toBeDisabled()
    await usuario.click(screen.getByRole('button', { name: 'Aumentar Fone' }))
    expect(screen.getByLabelText('Quantidade de Fone')).toHaveTextContent('2')

    expect(texto(screen.getByTestId('total'))).toBe('R$ 300,00') // frete grátis
    expect(screen.getByText('Grátis 🎉')).toBeInTheDocument()
  })

  it('remove o item', async () => {
    const usuario = userEvent.setup()
    renderizarCarrinho([{ id: 7, titulo: 'Fone', imagem: 'fone.png', precoCentavos: 15000, quantidade: 1, estoque: 5 }])
    await usuario.click(screen.getByRole('button', { name: 'Remover' }))
    expect(screen.getByRole('heading', { name: 'Seu carrinho está vazio' })).toBeInTheDocument()
  })
})
