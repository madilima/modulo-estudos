import { useAuth } from '../contexts/AuthContext.jsx'
import { useColecoes } from './useColecoes.js'

/** Dados das telas do aluno: as coleções pedidas + o cadastro do aluno logado. */
export function useDadosDoAluno(colecoes) {
  const { usuario } = useAuth()
  const dados = useColecoes(['alunos', ...colecoes])
  const aluno = dados.alunos.find((a) => a.id === usuario.id) ?? null
  return { ...dados, aluno }
}
