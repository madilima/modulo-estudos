import { contarMatriculados } from '../../shared/regras.js'

const DISCIPLINA_AUSENTE = { codigo: '???', nome: '(disciplina removida)', creditos: 0, preRequisitos: [] }
const PROFESSOR_AUSENTE = { nome: '(sem professor)', cargaMaxima: 0, habilitacoes: [] }

/**
 * Junta cada turma com sua disciplina, seu professor e a contagem de matriculados,
 * para as telas não precisarem procurar isso toda hora. Já devolve ordenado por código.
 */
export function montarTurmas(turmas, { disciplinas = [], professores = [], matriculas = [] }) {
  return turmas
    .map((turma) => {
      const matriculados = contarMatriculados(turma.id, matriculas)
      return {
        ...turma,
        disciplina: disciplinas.find((d) => d.id === turma.disciplinaId) ?? DISCIPLINA_AUSENTE,
        professor: professores.find((p) => p.id === turma.professorId) ?? PROFESSOR_AUSENTE,
        matriculados,
        vagasRestantes: turma.vagas - matriculados,
      }
    })
    .sort((a, b) => a.disciplina.codigo.localeCompare(b.disciplina.codigo) || a.id - b.id)
}

/** Texto usado nos selects: "INF101 · Algoritmos e Programação (#1)" */
export function rotuloTurma(turma) {
  return `${turma.disciplina.codigo} · ${turma.disciplina.nome} (#${turma.id})`
}
