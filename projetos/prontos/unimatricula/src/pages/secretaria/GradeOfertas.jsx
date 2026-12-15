import { useState } from 'react'
import { useNavigate } from 'react-router'
import { DIAS, TURNOS } from '../../../shared/regras.js'
import GradeHorarios from '../../components/GradeHorarios.jsx'
import { CabecalhoPagina, Carregando, MensagemErro } from '../../components/Interface.jsx'
import { useColecoes } from '../../hooks/useColecoes.js'
import { montarTurmas } from '../../utils/turmas.js'

export default function GradeOfertas() {
  const dados = useColecoes(['turmas', 'disciplinas', 'professores', 'matriculas'])
  const navigate = useNavigate()
  const [professorId, setProfessorId] = useState('')
  const [sala, setSala] = useState('')

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />

  const todas = montarTurmas(dados.turmas, dados)
  const salas = [...new Set(todas.map((t) => t.sala))].sort()
  const visiveis = todas.filter((t) => (!professorId || t.professorId === Number(professorId)) && (!sala || t.sala === sala))

  // Quantas turmas acontecem em cada turno e dia (ajuda a ver onde a grade está concentrada)
  const porTurno = Object.entries(TURNOS).map(([codigo, nome]) => ({ nome, total: visiveis.filter((t) => t.horarios.some((h) => h[1] === codigo)).length }))
  const porDia = Object.entries(DIAS).map(([codigo, nome]) => ({ nome, total: visiveis.filter((t) => t.horarios.some((h) => h[0] === codigo)).length }))

  return (
    <>
      <CabecalhoPagina titulo="Grade de horários" subtitulo="Todas as turmas ofertadas, por dia da semana e turno. Clique em uma turma para ver os detalhes." icone="calendar3-week" />

      <div className="card mb-3">
        <div className="card-body row g-2">
          <div className="col-md-4">
            <label htmlFor="filtro-professor" className="form-label small">
              Professor
            </label>
            <select id="filtro-professor" className="form-select" value={professorId} onChange={(e) => setProfessorId(e.target.value)}>
              <option value="">Todos os professores</option>
              {dados.professores.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nome}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <label htmlFor="filtro-sala" className="form-label small">
              Sala
            </label>
            <select id="filtro-sala" className="form-select" value={sala} onChange={(e) => setSala(e.target.value)}>
              <option value="">Todas as salas</option>
              {salas.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-4 d-flex align-items-end">
            <div className="small text-body-secondary">
              {visiveis.length} turma(s) ·{' '}
              {porTurno.map((t) => `${t.nome}: ${t.total}`).join(' · ')}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body p-0 p-md-2">
          <GradeHorarios turmas={visiveis} aoClicarTurma={(turma) => navigate(`/secretaria/turmas/${turma.id}`)} mostrarProfessor={!professorId} />
        </div>
        <div className="card-footer small text-body-secondary">
          Turmas por dia: {porDia.map((d) => `${d.nome.split('-')[0]} ${d.total}`).join(' · ')}
        </div>
      </div>
    </>
  )
}
