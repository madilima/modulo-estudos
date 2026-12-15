// Dados de exemplo usados na primeira vez que o app abre
import type { Transacao } from '../tipos'

function dataDoMes(mesesAtras: number, dia: number) {
  const hoje = new Date()
  const data = new Date(hoje.getFullYear(), hoje.getMonth() - mesesAtras, dia)
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  return `${ano}-${mes}-${String(dia).padStart(2, '0')}`
}

export function criarDadosDeExemplo(): Transacao[] {
  return [
    { id: 'ex1', descricao: 'Salário', valorCentavos: 520000, tipo: 'entrada', categoria: 'Salário', data: dataDoMes(0, 5) },
    { id: 'ex2', descricao: 'Aluguel', valorCentavos: 180000, tipo: 'saida', categoria: 'Moradia', data: dataDoMes(0, 6) },
    { id: 'ex3', descricao: 'Mercado do mês', valorCentavos: 64235, tipo: 'saida', categoria: 'Alimentação', data: dataDoMes(0, 8) },
    { id: 'ex4', descricao: 'Bilhete único', valorCentavos: 21500, tipo: 'saida', categoria: 'Transporte', data: dataDoMes(0, 8) },
    { id: 'ex5', descricao: 'Site para cliente', valorCentavos: 150000, tipo: 'entrada', categoria: 'Freelance', data: dataDoMes(0, 10) },
    { id: 'ex6', descricao: 'Curso de React', valorCentavos: 29790, tipo: 'saida', categoria: 'Educação', data: dataDoMes(0, 11) },
    { id: 'ex7', descricao: 'Cinema', valorCentavos: 6400, tipo: 'saida', categoria: 'Lazer', data: dataDoMes(0, 12) },
    { id: 'ex8', descricao: 'Salário', valorCentavos: 520000, tipo: 'entrada', categoria: 'Salário', data: dataDoMes(1, 5) },
    { id: 'ex9', descricao: 'Aluguel', valorCentavos: 180000, tipo: 'saida', categoria: 'Moradia', data: dataDoMes(1, 6) },
    { id: 'ex10', descricao: 'Farmácia', valorCentavos: 8790, tipo: 'saida', categoria: 'Saúde', data: dataDoMes(1, 15) },
  ]
}
