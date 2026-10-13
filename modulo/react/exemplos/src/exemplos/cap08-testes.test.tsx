// Capítulo 8 — Testes com Vitest + Testing Library.
// Rode com: npm test
// A ideia é testar como a PESSOA usa a tela (clicar, digitar, ler textos),
// e não os detalhes internos do componente.
import { act, render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { useLocalStorage } from '../hooks/useLocalStorage'
import Contador from './cap04-contador'
import FormularioCadastro from './cap04-formulario'
import ListaCompras from './cap04-lista-compras'
import { carrinhoReducer } from './cap06-carrinho-reducer'

describe('Contador', () => {
  it('começa com o valor inicial e soma/subtrai pelo passo', async () => {
    const usuario = userEvent.setup()
    render(<Contador inicial={10} passo={5} />)

    const valor = screen.getByLabelText('valor do contador')
    expect(valor).toHaveTextContent('10')

    await usuario.click(screen.getByRole('button', { name: 'aumentar' }))
    expect(valor).toHaveTextContent('15')

    await usuario.click(screen.getByRole('button', { name: 'diminuir' }))
    expect(valor).toHaveTextContent('10')
  })

  it('"+3 de uma vez" soma três passos (atualização com função)', async () => {
    const usuario = userEvent.setup()
    render(<Contador />)
    await usuario.click(screen.getByRole('button', { name: '+3 de uma vez' }))
    expect(screen.getByLabelText('valor do contador')).toHaveTextContent('3')
  })

  it('o botão Zerar fica desabilitado no valor inicial', () => {
    render(<Contador inicial={7} />)
    expect(screen.getByRole('button', { name: 'Zerar' })).toBeDisabled()
  })
})

describe('FormularioCadastro', () => {
  it('mostra os erros só depois de tentar enviar', async () => {
    const usuario = userEvent.setup()
    render(<FormularioCadastro />)

    expect(screen.queryByText('E-mail inválido')).not.toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Cadastrar' }))

    expect(screen.getByText('Informe pelo menos 3 letras')).toBeInTheDocument()
    expect(screen.getByText('E-mail inválido')).toBeInTheDocument()
    expect(screen.getByText('Você precisa aceitar os termos')).toBeInTheDocument()
  })

  it('envia os dados válidos e limpa o formulário', async () => {
    const usuario = userEvent.setup()
    const aoCadastrar = vi.fn() // função "espiã": registra como foi chamada
    render(<FormularioCadastro onCadastrar={aoCadastrar} />)

    await usuario.type(screen.getByLabelText('Nome'), 'Maria')
    await usuario.type(screen.getByLabelText('E-mail'), 'maria@exemplo.com')
    await usuario.selectOptions(screen.getByLabelText('Plano'), 'premium')
    await usuario.click(screen.getByLabelText('Aceito os termos'))
    await usuario.click(screen.getByRole('button', { name: 'Cadastrar' }))

    expect(aoCadastrar).toHaveBeenCalledWith({
      nome: 'Maria',
      email: 'maria@exemplo.com',
      plano: 'premium',
      aceite: true,
    })
    expect(screen.getByLabelText('Nome')).toHaveValue('')
    expect(screen.getByRole('list', { name: 'cadastrados' })).toHaveTextContent(
      'Maria — maria@exemplo.com (premium)',
    )
  })
})

describe('ListaCompras', () => {
  it('adiciona, filtra e remove itens', async () => {
    const usuario = userEvent.setup()
    render(<ListaCompras />)

    await usuario.type(screen.getByLabelText('novo item'), 'Café{Enter}')
    const lista = screen.getByRole('list', { name: 'lista de compras' })
    expect(lista).toHaveTextContent('Café')
    expect(screen.getByText('2 pendente(s) de 3')).toBeInTheDocument()

    await usuario.click(screen.getByLabelText('Mostrar só os pendentes'))
    expect(lista).not.toHaveTextContent('Feijão') // Feijão já está comprado

    await usuario.click(screen.getByRole('button', { name: 'remover Café' }))
    expect(lista).not.toHaveTextContent('Café')
  })
})

describe('carrinhoReducer (função pura: fácil de testar)', () => {
  const caneca = { id: 1, nome: 'Caneca', preco: 39.9 }

  it('adicionar o mesmo produto duas vezes soma a quantidade', () => {
    let estado = carrinhoReducer([], { tipo: 'adicionar', produto: caneca })
    estado = carrinhoReducer(estado, { tipo: 'adicionar', produto: caneca })
    expect(estado).toEqual([{ ...caneca, quantidade: 2 }])
  })

  it('quantidade zero remove o item', () => {
    const estado = carrinhoReducer([{ ...caneca, quantidade: 2 }], {
      tipo: 'alterarQuantidade',
      id: 1,
      quantidade: 0,
    })
    expect(estado).toEqual([])
  })
})

describe('useLocalStorage', () => {
  it('lê o valor salvo e grava as mudanças', () => {
    localStorage.setItem('tema', JSON.stringify('escuro'))
    const { result } = renderHook(() => useLocalStorage('tema', 'claro'))
    expect(result.current[0]).toBe('escuro')

    act(() => result.current[1]('claro'))
    expect(localStorage.getItem('tema')).toBe('"claro"')
  })
})
