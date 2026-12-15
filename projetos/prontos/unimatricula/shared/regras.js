// Regras de negócio do sistema de matrícula.
//
// Este arquivo é importado pelo front-end (para avisar o usuário ANTES de enviar)
// e pela API (para garantir que nenhum dado inválido seja salvo). Assim a regra
// fica escrita em um lugar só.
//
// Todas as funções são "puras": recebem os dados e devolvem um resultado,
// sem acessar a rede nem alterar nada.

export const SEMESTRE_ATUAL = '2027/1'
export const LIMITE_CREDITOS_ALUNO = 20

// Código de horário = dia da semana + turno. Ex.: "21" = segunda de manhã, "33" = terça à noite.
export const DIAS = { 2: 'Segunda-feira', 3: 'Terça-feira', 4: 'Quarta-feira', 5: 'Quinta-feira', 6: 'Sexta-feira', 7: 'Sábado' }
export const DIAS_CURTOS = { 2: 'Seg', 3: 'Ter', 4: 'Qua', 5: 'Qui', 6: 'Sex', 7: 'Sáb' }
export const TURNOS = { 1: 'Manhã', 2: 'Tarde', 3: 'Noite' }
export const HORARIO_TURNOS = { 1: '08:00 – 11:30', 2: '13:30 – 17:00', 3: '19:30 – 22:45' }

export const CURSOS = [
  'Ciência da Computação',
  'Engenharia de Software',
  'Sistemas de Informação',
  'Análise e Desenvolvimento de Sistemas',
]

export const TIPOS_SOLICITACAO = [
  'Declaração de matrícula',
  'Quebra de pré-requisito',
  'Aumento de vagas',
  'Aproveitamento de estudos',
  'Revisão de nota',
  'Outros',
]
export const TIPOS_COM_TURMA = ['Quebra de pré-requisito', 'Aumento de vagas']
export const STATUS_SOLICITACAO = ['Aberta', 'Em análise', 'Deferida', 'Indeferida']

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// ---------------------------------------------------------------------------
// Horários
// ---------------------------------------------------------------------------

export function horarioValido(codigo) {
  return /^[2-7][1-3]$/.test(codigo)
}

/** "21" -> "Segunda-feira, manhã" */
export function descreverHorario(codigo) {
  if (!horarioValido(codigo)) return codigo
  return `${DIAS[codigo[0]]}, ${TURNOS[codigo[1]].toLowerCase()}`
}

/** "21" -> "Seg · Manhã" */
export function descreverHorarioCurto(codigo) {
  if (!horarioValido(codigo)) return codigo
  return `${DIAS_CURTOS[codigo[0]]} · ${TURNOS[codigo[1]]}`
}

export function horariosEmComum(a = [], b = []) {
  return a.filter((codigo) => b.includes(codigo))
}

// ---------------------------------------------------------------------------
// Consultas usadas por várias regras
// ---------------------------------------------------------------------------

const buscar = (lista = [], id) => lista.find((item) => item.id === id)
const textoPreenchido = (valor) => typeof valor === 'string' && valor.trim().length > 0

function rotuloTurma(turma, disciplinas) {
  const disciplina = buscar(disciplinas, turma.disciplinaId)
  return `${disciplina?.codigo ?? 'Turma'} (#${turma.id})`
}

export function contarMatriculados(turmaId, matriculas = []) {
  return matriculas.filter((m) => m.turmaId === turmaId).length
}

/** Soma dos créditos das turmas de um professor (opcionalmente ignorando uma turma). */
export function cargaDoProfessor(professorId, { turmas = [], disciplinas = [] }, ignorarTurmaId) {
  return turmas
    .filter((t) => t.professorId === professorId && t.id !== ignorarTurmaId)
    .reduce((total, t) => total + (buscar(disciplinas, t.disciplinaId)?.creditos ?? 0), 0)
}

/** Turmas em que o aluno está matriculado. */
export function turmasDoAluno(alunoId, { matriculas = [], turmas = [] }) {
  return matriculas
    .filter((m) => m.alunoId === alunoId)
    .map((m) => buscar(turmas, m.turmaId))
    .filter(Boolean)
}

export function creditosDoAluno(alunoId, dados) {
  return turmasDoAluno(alunoId, dados).reduce(
    (total, t) => total + (buscar(dados.disciplinas, t.disciplinaId)?.creditos ?? 0),
    0,
  )
}

/** true se a disciplina "origemId" exige (direta ou indiretamente) a disciplina "alvoId". */
function dependeDe(origemId, alvoId, disciplinas, visitadas = new Set()) {
  if (origemId === alvoId) return true
  if (visitadas.has(origemId)) return false
  visitadas.add(origemId)
  const origem = buscar(disciplinas, origemId)
  return (origem?.preRequisitos ?? []).some((id) => dependeDe(id, alvoId, disciplinas, visitadas))
}

// ---------------------------------------------------------------------------
// Disciplinas, professores e alunos
// ---------------------------------------------------------------------------

export function validarDisciplina(disciplina, { disciplinas = [] }) {
  const erros = []
  const outras = disciplinas.filter((d) => d.id !== disciplina.id)
  const preRequisitos = disciplina.preRequisitos ?? []

  if (!/^[A-Z]{3}\d{3}$/.test(disciplina.codigo ?? '')) {
    erros.push('O código deve ter 3 letras e 3 números (ex.: INF101).')
  } else if (outras.some((d) => d.codigo === disciplina.codigo)) {
    erros.push(`Já existe uma disciplina com o código ${disciplina.codigo}.`)
  }
  if (!textoPreenchido(disciplina.nome)) erros.push('Informe o nome da disciplina.')
  if (!(Number.isInteger(disciplina.creditos) && disciplina.creditos >= 1 && disciplina.creditos <= 8)) {
    erros.push('Os créditos devem ser um número inteiro de 1 a 8.')
  }
  if (preRequisitos.includes(disciplina.id)) erros.push('Uma disciplina não pode ser pré-requisito dela mesma.')
  if (preRequisitos.some((id) => !buscar(outras, id))) erros.push('Há pré-requisitos que não existem.')

  // Só uma disciplina que já existe pode criar um ciclo (A exige B que exige A).
  if (disciplina.id) {
    for (const id of preRequisitos) {
      if (id !== disciplina.id && dependeDe(id, disciplina.id, outras)) {
        erros.push(`Pré-requisito circular: ${buscar(outras, id).codigo} já depende de ${disciplina.codigo}.`)
      }
    }
  }
  return erros
}

export function validarProfessor(professor, { professores = [], turmas = [], disciplinas = [] }) {
  const erros = []
  const outros = professores.filter((p) => p.id !== professor.id)
  const habilitacoes = professor.habilitacoes ?? []

  if (!textoPreenchido(professor.nome) || professor.nome.trim().length < 3) erros.push('Informe o nome do professor.')
  if (!REGEX_EMAIL.test(professor.email ?? '')) erros.push('Informe um e-mail válido.')
  else if (outros.some((p) => p.email === professor.email)) erros.push('Este e-mail já pertence a outro professor.')
  if (!textoPreenchido(professor.area)) erros.push('Informe a área de atuação.')
  if (!(Number.isInteger(professor.cargaMaxima) && professor.cargaMaxima >= 2 && professor.cargaMaxima <= 40)) {
    erros.push('A carga máxima deve ser um número inteiro entre 2 e 40 créditos.')
  }
  if (habilitacoes.length === 0) erros.push('Selecione ao menos uma disciplina que o professor pode lecionar.')

  // Na edição, o professor não pode "perder" algo que já está usando.
  if (professor.id) {
    const suasTurmas = turmas.filter((t) => t.professorId === professor.id)
    const carga = cargaDoProfessor(professor.id, { turmas, disciplinas })
    if (carga > professor.cargaMaxima) {
      erros.push(`O professor já tem ${carga} créditos atribuídos; a carga máxima não pode ser menor que isso.`)
    }
    for (const turma of suasTurmas) {
      if (!habilitacoes.includes(turma.disciplinaId)) {
        erros.push(`O professor ainda leciona ${rotuloTurma(turma, disciplinas)}; realoque a turma antes de remover essa habilitação.`)
      }
    }
  }
  return erros
}

export function validarAluno(aluno, { alunos = [], disciplinas = [] }) {
  const erros = []
  const outros = alunos.filter((a) => a.id !== aluno.id)

  if (!textoPreenchido(aluno.nome) || aluno.nome.trim().length < 3) erros.push('Informe o nome do aluno.')
  if (!/^\d{10}$/.test(aluno.matricula ?? '')) erros.push('A matrícula deve ter 10 dígitos.')
  else if (outros.some((a) => a.matricula === aluno.matricula)) erros.push('Esta matrícula já está em uso.')
  if (!REGEX_EMAIL.test(aluno.email ?? '')) erros.push('Informe um e-mail válido.')
  if (!CURSOS.includes(aluno.curso)) erros.push('Selecione o curso.')
  if ((aluno.concluidas ?? []).some((id) => !buscar(disciplinas, id))) erros.push('Há disciplinas concluídas que não existem.')
  return erros
}

// ---------------------------------------------------------------------------
// Turmas (oferta feita pela secretaria)
// ---------------------------------------------------------------------------

/**
 * Situação de um professor para assumir uma turma: se está habilitado,
 * como fica a carga e com quais turmas dele há choque de horário.
 */
export function analisarProfessor(professor, turma, { turmas = [], disciplinas = [] }) {
  const disciplina = buscar(disciplinas, turma.disciplinaId)
  const carga = cargaDoProfessor(professor.id, { turmas, disciplinas }, turma.id)
  const cargaFinal = carga + (disciplina?.creditos ?? 0)
  const conflitos = turmas.filter(
    (t) => t.id !== turma.id && t.professorId === professor.id && horariosEmComum(turma.horarios, t.horarios).length > 0,
  )
  const habilitado = Boolean(disciplina) && professor.habilitacoes.includes(disciplina.id)
  const excedeCarga = cargaFinal > professor.cargaMaxima
  return { habilitado, carga, cargaFinal, excedeCarga, conflitos, disponivel: habilitado && !excedeCarga && conflitos.length === 0 }
}

/**
 * Sugere o professor habilitado e livre no horário que tem a MENOR ocupação
 * (carga / carga máxima), para manter a distribuição equilibrada.
 */
export function sugerirProfessor(turma, dados) {
  const candidatos = (dados.professores ?? [])
    .map((professor) => ({ professor, analise: analisarProfessor(professor, turma, dados) }))
    .filter(({ analise }) => analise.disponivel)
    .sort((a, b) => a.analise.carga / a.professor.cargaMaxima - b.analise.carga / b.professor.cargaMaxima)
  return candidatos[0]?.professor ?? null
}

/** Horários em que o professor escolhido ou a sala já estão ocupados: { "21": "motivo" }. */
export function horariosIndisponiveis(turma, { turmas = [], disciplinas = [], professores = [] }) {
  const ocupados = {}
  const sala = (turma.sala ?? '').trim().toLowerCase()
  for (const outra of turmas) {
    if (outra.id === turma.id) continue
    const motivos = []
    if (turma.professorId && outra.professorId === turma.professorId) {
      motivos.push(`${buscar(professores, outra.professorId)?.nome} leciona ${rotuloTurma(outra, disciplinas)}`)
    }
    if (sala && outra.sala.trim().toLowerCase() === sala) {
      motivos.push(`sala ${outra.sala} ocupada por ${rotuloTurma(outra, disciplinas)}`)
    }
    for (const codigo of motivos.length ? outra.horarios : []) {
      ocupados[codigo] = [ocupados[codigo], ...motivos].filter(Boolean).join('; ')
    }
  }
  return ocupados
}

export function validarTurma(turma, dados) {
  const { turmas = [], disciplinas = [], professores = [], matriculas = [] } = dados
  const erros = []
  const disciplina = buscar(disciplinas, turma.disciplinaId)
  const professor = buscar(professores, turma.professorId)
  const horarios = turma.horarios ?? []

  if (!disciplina) erros.push('Selecione a disciplina.')
  if (horarios.length === 0) erros.push('Escolha pelo menos um horário.')
  else if (!horarios.every(horarioValido)) erros.push('Há um código de horário inválido.')
  if (!professor) erros.push('Selecione o professor.')
  if (!textoPreenchido(turma.sala)) erros.push('Informe a sala.')
  if (!(Number.isInteger(turma.vagas) && turma.vagas > 0 && turma.vagas <= 200)) {
    erros.push('O número de vagas deve ser um inteiro entre 1 e 200.')
  } else if (turma.id) {
    const matriculados = contarMatriculados(turma.id, matriculas)
    if (turma.vagas < matriculados) erros.push(`A turma já tem ${matriculados} alunos matriculados; as vagas não podem ser menos que isso.`)
  }

  if (professor && disciplina) {
    const analise = analisarProfessor(professor, turma, dados)
    if (!analise.habilitado) erros.push(`${professor.nome} não está habilitado(a) para lecionar ${disciplina.nome}.`)
    if (analise.excedeCarga) {
      erros.push(`A carga de ${professor.nome} ficaria em ${analise.cargaFinal} créditos (máximo: ${professor.cargaMaxima}).`)
    }
    for (const outra of analise.conflitos) {
      const comuns = horariosEmComum(horarios, outra.horarios).join(', ')
      erros.push(`${professor.nome} já leciona ${rotuloTurma(outra, disciplinas)} no horário ${comuns}.`)
    }
  }

  if (textoPreenchido(turma.sala)) {
    const sala = turma.sala.trim().toLowerCase()
    for (const outra of turmas) {
      const comuns = horariosEmComum(horarios, outra.horarios)
      if (outra.id !== turma.id && outra.sala.trim().toLowerCase() === sala && comuns.length) {
        erros.push(`A sala ${outra.sala} já está ocupada por ${rotuloTurma(outra, disciplinas)} no horário ${comuns.join(', ')}.`)
      }
    }
  }
  return erros
}

// ---------------------------------------------------------------------------
// Matrícula (feita pelo aluno)
// ---------------------------------------------------------------------------

/** Quebra de pré-requisito deferida pela secretaria para esta turma. */
export function temQuebraDePreRequisito(alunoId, turmaId, solicitacoes = []) {
  return solicitacoes.some(
    (s) => s.alunoId === alunoId && s.turmaId === turmaId && s.tipo === 'Quebra de pré-requisito' && s.status === 'Deferida',
  )
}

/**
 * Tudo que impede o aluno de se matricular na turma.
 * Cada problema tem um "tipo" (para a interface decidir o que mostrar) e uma mensagem.
 * Lista vazia = matrícula permitida.
 */
export function problemasMatricula(alunoId, turmaId, dados) {
  const { alunos = [], turmas = [], disciplinas = [], matriculas = [], solicitacoes = [] } = dados
  const aluno = buscar(alunos, alunoId)
  const turma = buscar(turmas, turmaId)
  if (!aluno) return [{ tipo: 'invalido', mensagem: 'Aluno não encontrado.' }]
  if (!turma) return [{ tipo: 'invalido', mensagem: 'Turma não encontrada.' }]

  const disciplina = buscar(disciplinas, turma.disciplinaId)
  const minhasTurmas = turmasDoAluno(alunoId, { matriculas, turmas })
  if (minhasTurmas.some((t) => t.id === turma.id)) {
    return [{ tipo: 'matriculado', mensagem: 'Você já está matriculado(a) nesta turma.' }]
  }

  const problemas = []
  if (aluno.concluidas.includes(disciplina.id)) {
    problemas.push({ tipo: 'concluida', mensagem: `Você já concluiu ${disciplina.codigo}.` })
  }
  const outraDaMesma = minhasTurmas.find((t) => t.disciplinaId === disciplina.id)
  if (outraDaMesma) {
    problemas.push({ tipo: 'mesma-disciplina', mensagem: `Você já está em outra turma de ${disciplina.codigo} (#${outraDaMesma.id}).` })
  }
  if (contarMatriculados(turma.id, matriculas) >= turma.vagas) {
    problemas.push({ tipo: 'lotada', mensagem: 'A turma está lotada.' })
  }
  const pendentes = disciplina.preRequisitos.filter((id) => !aluno.concluidas.includes(id))
  if (pendentes.length && !temQuebraDePreRequisito(alunoId, turma.id, solicitacoes)) {
    const codigos = pendentes.map((id) => buscar(disciplinas, id)?.codigo).join(', ')
    problemas.push({ tipo: 'pre-requisito', mensagem: `Falta concluir o pré-requisito: ${codigos}.` })
  }
  for (const minha of minhasTurmas) {
    const comuns = horariosEmComum(turma.horarios, minha.horarios)
    if (comuns.length) {
      problemas.push({ tipo: 'conflito', mensagem: `Choque de horário (${comuns.join(', ')}) com ${rotuloTurma(minha, disciplinas)}.` })
    }
  }
  const creditos = creditosDoAluno(alunoId, { matriculas, turmas, disciplinas }) + disciplina.creditos
  if (creditos > LIMITE_CREDITOS_ALUNO) {
    problemas.push({ tipo: 'creditos', mensagem: `Passaria do limite de ${LIMITE_CREDITOS_ALUNO} créditos (ficaria com ${creditos}).` })
  }
  return problemas
}

export function validarMatricula(matricula, dados) {
  return problemasMatricula(matricula.alunoId, matricula.turmaId, dados).map((p) => p.mensagem)
}

// ---------------------------------------------------------------------------
// Solicitações (atendimento ao aluno)
// ---------------------------------------------------------------------------

/** Ainda espera uma decisão da secretaria? */
export function solicitacaoPendente(solicitacao) {
  return solicitacao.status === 'Aberta' || solicitacao.status === 'Em análise'
}

export function validarSolicitacao(solicitacao, { alunos = [], turmas = [] }) {
  const erros = []
  if (!buscar(alunos, solicitacao.alunoId)) erros.push('Aluno não encontrado.')
  if (!TIPOS_SOLICITACAO.includes(solicitacao.tipo)) erros.push('Selecione o tipo de solicitação.')
  if (TIPOS_COM_TURMA.includes(solicitacao.tipo) && !buscar(turmas, solicitacao.turmaId)) {
    erros.push('Selecione a turma relacionada à solicitação.')
  }
  const descricao = (solicitacao.descricao ?? '').trim()
  if (descricao.length < 10) erros.push('Descreva o pedido com pelo menos 10 caracteres.')
  if (descricao.length > 500) erros.push('A descrição pode ter no máximo 500 caracteres.')
  if (!STATUS_SOLICITACAO.includes(solicitacao.status)) erros.push('Status inválido.')
  if (['Deferida', 'Indeferida'].includes(solicitacao.status) && !textoPreenchido(solicitacao.resposta)) {
    erros.push('Escreva uma resposta para o aluno ao concluir a solicitação.')
  }
  return erros
}

// ---------------------------------------------------------------------------
// Exclusões: o que impede apagar um registro (integridade dos dados)
// ---------------------------------------------------------------------------

export function impedimentosExclusao(colecao, id, { disciplinas = [], turmas = [], matriculas = [] }) {
  switch (colecao) {
    case 'disciplinas': {
      const erros = []
      const ofertas = turmas.filter((t) => t.disciplinaId === id).length
      const dependentes = disciplinas.filter((d) => d.preRequisitos.includes(id)).map((d) => d.codigo)
      if (ofertas) erros.push(`Existem ${ofertas} turma(s) ofertada(s) desta disciplina.`)
      if (dependentes.length) erros.push(`Ela é pré-requisito de: ${dependentes.join(', ')}.`)
      return erros
    }
    case 'professores': {
      const quantidade = turmas.filter((t) => t.professorId === id).length
      return quantidade ? [`O professor leciona ${quantidade} turma(s). Realoque-as antes de excluir.`] : []
    }
    case 'alunos': {
      const quantidade = matriculas.filter((m) => m.alunoId === id).length
      return quantidade ? [`O aluno tem ${quantidade} matrícula(s) ativa(s). Cancele-as antes de excluir.`] : []
    }
    case 'turmas': {
      const quantidade = contarMatriculados(id, matriculas)
      return quantidade ? [`A turma tem ${quantidade} aluno(s) matriculado(s). Remova as matrículas antes de excluir.`] : []
    }
    default:
      return []
  }
}
