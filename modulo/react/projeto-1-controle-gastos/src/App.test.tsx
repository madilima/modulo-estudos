// Teste de integração: usa o app inteiro como uma pessoa usaria
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { TransacoesProvider } from './estado/TransacoesProvider'

function renderizarApp() {
  return render(
    <TransacoesProvider>
      <App />
    </TransacoesProvider>,
  )
}

function textoDoSaldo() {
  return screen.getByTestId('saldo').textContent?.replace(/\s/g, ' ')
}

describe('Controle de Gastos', () => {
  beforeEach(() => {
    // Começa com a lista vazia (sem os dados de exemplo)
    localStorage.setItem('controle-gastos:transacoes', '[]')
  })

  it('adiciona uma entrada e uma saída e atualiza o saldo', async () => {
    const usuario = userEvent.setup()
    renderizarApp()
    expect(textoDoSaldo()).toBe('R$ 0,00')

    await usuario.click(screen.getByLabelText('Entrada'))
    await usuario.type(screen.getByLabelText('Descrição'), 'Salário')
    await usuario.type(screen.getByLabelText('Valor (R$)'), '3.000,00')
    await usuario.selectOptions(screen.getByLabelText('Categoria'), 'Salário')
    await usuario.click(screen.getByRole('button', { name: 'Adicionar' }))

    await usuario.type(screen.getByLabelText('Descrição'), 'Mercado')
    await usuario.type(screen.getByLabelText('Valor (R$)'), '450,50')
    await usuario.click(screen.getByRole('button', { name: 'Adicionar' }))

    expect(textoDoSaldo()).toBe('R$ 2.549,50')
    const tabela = screen.getByRole('table')
    expect(within(tabela).getByText('Mercado')).toBeInTheDocument()
    expect(within(tabela).getByText('Salário', { selector: 'td' })).toBeInTheDocument()

    // salvou no navegador
    const salvas = JSON.parse(localStorage.getItem('controle-gastos:transacoes')!)
    expect(salvas).toHaveLength(2)
  })

  it('mostra erro de validação e não adiciona', async () => {
    const usuario = userEvent.setup()
    renderizarApp()

    await usuario.type(screen.getByLabelText('Valor (R$)'), 'abc')
    await usuario.click(screen.getByRole('button', { name: 'Adicionar' }))

    expect(screen.getByText('Descreva a transação')).toBeInTheDocument()
    expect(screen.getByText('Use o formato 1.234,56')).toBeInTheDocument()
    expect(screen.getByText('Nenhuma transação encontrada com esses filtros.')).toBeInTheDocument()
  })

  it('edita, remove e desfaz a remoção', async () => {
    const usuario = userEvent.setup()
    renderizarApp()

    await usuario.type(screen.getByLabelText('Descrição'), 'Cinema')
    await usuario.type(screen.getByLabelText('Valor (R$)'), '40')
    await usuario.click(screen.getByRole('button', { name: 'Adicionar' }))

    // Editar
    await usuario.click(screen.getByRole('button', { name: 'Editar Cinema' }))
    expect(screen.getByRole('heading', { name: 'Editar transação' })).toBeInTheDocument()
    const valor = screen.getByLabelText('Valor (R$)')
    expect(valor).toHaveValue('40,00')
    await usuario.clear(valor)
    await usuario.type(valor, '55,00')
    await usuario.click(screen.getByRole('button', { name: 'Salvar alterações' }))
    expect(textoDoSaldo()).toBe('-R$ 55,00')

    // Remover e desfazer
    await usuario.click(screen.getByRole('button', { name: 'Remover Cinema' }))
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    await usuario.click(screen.getByRole('button', { name: 'Desfazer' }))
    expect(within(screen.getByRole('table')).getByText('Cinema')).toBeInTheDocument()
  })
})
