import { Link } from 'react-router'
import {
  analisarProfessor,
  contarMatriculados,
  descreverHorario,
  horariosIndisponiveis,
  sugerirProfessor,
  validarTurma,
} from '../../../shared/regras.js'
import { BotaoSalvar, ListaErros } from '../../components/Interface.jsx'
import SeletorHorarios from '../../components/SeletorHorarios.jsx'
import { useFormulario } from '../../hooks/useFormulario.js'

const NOVA_TURMA = { disciplinaId: '', professorId: '', horarios: [], sala: '', vagas: 30 }

export default function FormularioTurma({ inicial, dados, aoSalvar }) {
  const { valores, alterar, definir, alternarNaLista, erros, enviando, enviar } = useFormulario(inicial ?? NOVA_TURMA)
  const { disciplinas, professores, turmas, matriculas } = dados

  const disciplina = disciplinas.find((d) => d.id === valores.disciplinaId)
  const professor = professores.find((p) => p.id === valores.professorId)
  const horariosOrdenados = [...valores.horarios].sort()
  const matriculados = inicial ? contarMatriculados(inicial.id, matriculas) : 0
  const salasExistentes = [...new Set(turmas.map((t) => t.sala))].sort()

  // Tudo abaixo é recalculado a cada renderização: a tela avisa os problemas enquanto o usuário preenche.
  const pendencias = validarTurma(valores, dados)
  const indisponiveis = horariosIndisponiveis(valores, dados)
  const sugerido = disciplina && valores.horarios.length ? sugerirProfessor(valores, dados) : null
  const candidatos = disciplina
    ? professores
        .filter((p) => p.habilitacoes.includes(disciplina.id))
        .map((p) => ({ professor: p, analise: analisarProfessor(p, valores, dados) }))
        .sort((a, b) => a.analise.carga / a.professor.cargaMaxima - b.analise.carga / b.professor.cargaMaxima)
    : []

  function escolherDisciplina(evento) {
    const novaId = Number(evento.target.value) || ''
    definir('disciplinaId', novaId)
    // Se o professor marcado não pode lecionar a nova disciplina, ele é desmarcado
    if (professor && !professor.habilitacoes.includes(novaId)) definir('professorId', '')
  }

  function enviarFormulario(evento) {
    evento.preventDefault()
    enviar(pendencias, () => aoSalvar({ ...valores, sala: valores.sala.trim(), horarios: horariosOrdenados }))
  }

  return (
    <form onSubmit={enviarFormulario} noValidate>
      <div className="row g-4">
        <div className="col-lg-8 d-flex flex-column gap-4">
          {/* 1. Disciplina */}
          <section className="card">
            <div className="card-header fw-semibold">1. Disciplina</div>
            <div className="card-body">
              <select className="form-select" aria-label="Disciplina" value={valores.disciplinaId} onChange={escolherDisciplina}>
                <option value="">Selecione a disciplina...</option>
                {disciplinas.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.codigo} · {d.nome} ({d.creditos} créditos)
                  </option>
                ))}
              </select>
              {disciplina && (
                <div className="small text-body-secondary mt-2">
                  <div>{disciplina.ementa}</div>
                  <div className="mt-1">
                    <strong>Pré-requisitos:</strong>{' '}
                    {disciplina.preRequisitos.length
                      ? disciplina.preRequisitos.map((id) => disciplinas.find((d) => d.id === id)?.codigo).join(', ')
                      : 'nenhum'}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* 2. Horários */}
          <section className="card">
            <div className="card-header fw-semibold">2. Horários (dia + turno)</div>
            <div className="card-body">
              <SeletorHorarios selecionados={valores.horarios} aoAlternar={(codigo) => alternarNaLista('horarios', codigo)} indisponiveis={indisponiveis} />
              <p className="small text-body-secondary mt-2 mb-0">
                O código junta o dia (2 = segunda ... 7 = sábado) e o turno (1 = manhã, 2 = tarde, 3 = noite): <strong>21</strong> é segunda de manhã e{' '}
                <strong>33</strong> é terça à noite. <span className="text-danger">Em vermelho</span>: horário em que o professor escolhido ou a sala já estão ocupados.
              </p>
            </div>
          </section>

          {/* 3. Professor */}
          <section className="card">
            <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
              <span className="fw-semibold">3. Professor</span>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary"
                disabled={!sugerido || sugerido.id === valores.professorId}
                onClick={() => definir('professorId', sugerido.id)}
              >
                <i className="bi bi-magic me-1" aria-hidden="true" />
                Sugerir professor
              </button>
            </div>
            <div className="card-body">
              {!disciplina ? (
                <p className="text-body-secondary mb-0">Escolha a disciplina para ver os professores habilitados.</p>
              ) : candidatos.length === 0 ? (
                <p className="text-danger mb-0">Nenhum professor está habilitado para esta disciplina. Cadastre a habilitação em Professores.</p>
              ) : (
                <>
                  <p className="small text-body-secondary">
                    {sugerido
                      ? `Sugestão para equilibrar a carga: ${sugerido.nome} (habilitado, livre no horário e com a menor ocupação).`
                      : valores.horarios.length
                        ? 'Nenhum professor habilitado está livre nesse horário com carga disponível.'
                        : 'Escolha os horários para receber uma sugestão de professor.'}
                  </p>
                  <div className="list-group">
                    {candidatos.map(({ professor: p, analise }) => {
                      const selecionado = p.id === valores.professorId
                      return (
                        <label key={p.id} className={`list-group-item list-group-item-action opcao-professor ${selecionado ? 'active' : ''}`}>
                          <div className="d-flex gap-3 align-items-center">
                            <input
                              type="radio"
                              className="form-check-input mt-0 flex-shrink-0"
                              name="professor"
                              checked={selecionado}
                              onChange={() => definir('professorId', p.id)}
                            />
                            <div className="flex-grow-1">
                              <div className="d-flex flex-wrap justify-content-between gap-2">
                                <span className="fw-semibold">{p.nome}</span>
                                <SituacaoProfessor analise={analise} />
                              </div>
                              <small className="text-body-secondary">
                                {p.area} · carga atual {analise.carga}/{p.cargaMaxima} créditos → {analise.cargaFinal} com esta turma
                              </small>
                            </div>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </>
              )}
            </div>
          </section>

          {/* 4. Sala e vagas */}
          <section className="card">
            <div className="card-header fw-semibold">4. Sala e vagas</div>
            <div className="card-body row g-3">
              <div className="col-sm-6">
                <label htmlFor="sala" className="form-label">
                  Sala
                </label>
                <input id="sala" name="sala" className="form-control" list="salas" placeholder="Ex.: Lab 2" value={valores.sala} onChange={alterar} />
                <datalist id="salas">
                  {salasExistentes.map((sala) => (
                    <option key={sala} value={sala} />
                  ))}
                </datalist>
              </div>
              <div className="col-sm-6">
                <label htmlFor="vagas" className="form-label">
                  Vagas
                </label>
                <input id="vagas" name="vagas" type="number" min={Math.max(1, matriculados)} max="200" className="form-control" value={valores.vagas} onChange={alterar} />
                {inicial && <div className="form-text">{matriculados} aluno(s) já matriculado(s).</div>}
              </div>
            </div>
          </section>
        </div>

        {/* Resumo e verificação em tempo real */}
        <div className="col-lg-4">
          <aside className="card sticky-lg-top" style={{ top: '1rem' }}>
            <div className="card-header fw-semibold">
              <i className="bi bi-clipboard-check me-1" aria-hidden="true" />
              Verificação da oferta
            </div>
            <div className="card-body">
              {pendencias.length === 0 ? (
                <p className="text-success mb-0">
                  <i className="bi bi-check-circle-fill me-1" aria-hidden="true" />
                  Tudo certo! A turma pode ser salva.
                </p>
              ) : (
                <ul className="list-unstyled small mb-0">
                  {pendencias.map((pendencia) => (
                    <li key={pendencia} className="d-flex gap-2 mb-2">
                      <i className="bi bi-exclamation-triangle text-warning" aria-hidden="true" />
                      <span>{pendencia}</span>
                    </li>
                  ))}
                </ul>
              )}
              <hr />
              <dl className="row small mb-0">
                <dt className="col-4">Disciplina</dt>
                <dd className="col-8">{disciplina ? `${disciplina.codigo} · ${disciplina.creditos} créditos` : '—'}</dd>
                <dt className="col-4">Horários</dt>
                <dd className="col-8">{horariosOrdenados.length ? horariosOrdenados.map((h) => `${h} (${descreverHorario(h)})`).join('; ') : '—'}</dd>
                <dt className="col-4">Professor</dt>
                <dd className="col-8">{professor?.nome ?? '—'}</dd>
                <dt className="col-4">Sala</dt>
                <dd className="col-8">{valores.sala || '—'}</dd>
                <dt className="col-4">Vagas</dt>
                <dd className="col-8 mb-0">{valores.vagas || '—'}</dd>
              </dl>
              <div className="mt-3">
                <ListaErros erros={erros} />
              </div>
            </div>
            <div className="card-footer d-flex justify-content-end gap-2">
              <Link to="/secretaria/turmas" className="btn btn-outline-secondary">
                Cancelar
              </Link>
              <BotaoSalvar enviando={enviando} desabilitado={pendencias.length > 0}>
                {inicial ? 'Salvar alterações' : 'Ofertar turma'}
              </BotaoSalvar>
            </div>
          </aside>
        </div>
      </div>
    </form>
  )
}

function SituacaoProfessor({ analise }) {
  if (analise.conflitos.length) return <span className="badge text-bg-danger">Choque de horário</span>
  if (analise.excedeCarga) return <span className="badge text-bg-warning">Excede a carga máxima</span>
  return <span className="badge text-bg-success">Disponível</span>
}
