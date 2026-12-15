// API REST simples (Express) usada pelo front-end.
//
// Rotas genéricas para todas as coleções:
//   GET    /api/:colecao          lista (aceita filtros: /api/matriculas?alunoId=1)
//   GET    /api/:colecao/:id      busca um registro
//   POST   /api/:colecao          cria
//   PUT    /api/:colecao/:id      atualiza
//   DELETE /api/:colecao/:id      exclui
// Antes de gravar, a API aplica as MESMAS regras de negócio usadas no front-end (shared/regras.js).
import express from 'express'
import { obterDados, proximoId, restaurarExemplo, salvar } from './banco.js'
import {
  impedimentosExclusao,
  validarAluno,
  validarDisciplina,
  validarMatricula,
  validarProfessor,
  validarSolicitacao,
  validarTurma,
} from '../shared/regras.js'

const PORTA = process.env.PORTA ?? 3333

// Coleções disponíveis e a regra de validação de cada uma
const validadores = {
  disciplinas: validarDisciplina,
  professores: validarProfessor,
  alunos: validarAluno,
  turmas: validarTurma,
  matriculas: validarMatricula,
  solicitacoes: validarSolicitacao,
}

const app = express()
app.use(express.json())

// Log simples de cada requisição no terminal
app.use((req, _res, next) => {
  console.log(`${new Date().toLocaleTimeString('pt-BR')}  ${req.method} ${req.url}`)
  next()
})

// Restaura os dados de exemplo (útil para demonstrar o sistema do zero)
app.post('/api/restaurar', (_req, res) => {
  restaurarExemplo()
  res.json({ mensagem: 'Dados de exemplo restaurados.' })
})

// Valida o nome da coleção e o id em todas as rotas abaixo
app.param('colecao', (req, res, next, colecao) => {
  if (!Object.hasOwn(validadores, colecao)) return res.status(404).json({ erro: `A coleção "${colecao}" não existe.` })
  next()
})
app.param('id', (req, res, next, id) => {
  const registro = obterDados()[req.params.colecao].find((r) => r.id === Number(id))
  if (!registro) return res.status(404).json({ erro: 'Registro não encontrado.' })
  req.registro = registro
  next()
})

app.get('/api/:colecao', (req, res) => {
  const filtros = Object.entries(req.query)
  const lista = obterDados()[req.params.colecao].filter((registro) =>
    filtros.every(([campo, valor]) => String(registro[campo]) === valor),
  )
  res.json(lista)
})

app.get('/api/:colecao/:id', (req, res) => {
  res.json(req.registro)
})

app.post('/api/:colecao', (req, res) => {
  const { colecao } = req.params
  const { id: _ignorado, ...corpo } = req.body ?? {}
  const novo = { ...corpo, criadaEm: new Date().toISOString() }
  // Toda solicitação nasce "Aberta"; só a secretaria muda o status depois.
  if (colecao === 'solicitacoes') Object.assign(novo, { status: 'Aberta', resposta: '' })

  const erros = validadores[colecao](novo, obterDados())
  if (erros.length) return res.status(422).json({ erro: 'Não foi possível salvar.', detalhes: erros })

  const registro = { id: proximoId(colecao), ...novo }
  obterDados()[colecao].push(registro)
  salvar()
  res.status(201).json(registro)
})

app.put('/api/:colecao/:id', (req, res) => {
  const { colecao } = req.params
  const atualizado = { ...req.registro, ...req.body, id: req.registro.id, atualizadaEm: new Date().toISOString() }

  const erros = validadores[colecao](atualizado, obterDados())
  if (erros.length) return res.status(422).json({ erro: 'Não foi possível salvar.', detalhes: erros })

  const lista = obterDados()[colecao]
  lista[lista.indexOf(req.registro)] = atualizado
  salvar()
  res.json(atualizado)
})

app.delete('/api/:colecao/:id', (req, res) => {
  const { colecao } = req.params
  const dados = obterDados()
  const erros = impedimentosExclusao(colecao, req.registro.id, dados)
  if (erros.length) return res.status(409).json({ erro: 'Não foi possível excluir.', detalhes: erros })

  dados[colecao] = dados[colecao].filter((r) => r !== req.registro)
  // As solicitações do aluno saem junto com ele
  if (colecao === 'alunos') dados.solicitacoes = dados.solicitacoes.filter((s) => s.alunoId !== req.registro.id)
  salvar()
  res.status(204).end()
})

app.use('/api', (_req, res) => res.status(404).json({ erro: 'Rota não encontrada.' }))

app.listen(PORTA, () => {
  console.log(`API do UniMatrícula rodando em http://localhost:${PORTA}/api`)
})
