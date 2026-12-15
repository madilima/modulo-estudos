import { DIAS, DIAS_CURTOS, HORARIO_TURNOS, TURNOS } from '../../shared/regras.js'
import { primeiroNome } from '../utils/formatos.js'

const dias = Object.keys(DIAS)
const turnos = Object.keys(TURNOS)

/**
 * Grade semanal (dias x turnos). Cada célula mostra as turmas daquele código de horário.
 * Recebe turmas já "montadas" (com disciplina e professor) — ver utils/turmas.js.
 */
export default function GradeHorarios({ turmas, aoClicarTurma, mostrarProfessor = true }) {
  return (
    <div className="table-responsive">
      <table className="table table-bordered grade-horarios mb-0">
        <thead>
          <tr>
            <th scope="col" className="text-body-secondary small">
              Turno
            </th>
            {dias.map((dia) => (
              <th scope="col" key={dia} className="text-center">
                <span className="d-none d-md-inline">{DIAS[dia]}</span>
                <span className="d-md-none">{DIAS_CURTOS[dia]}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {turnos.map((turno) => (
            <tr key={turno}>
              <th scope="row" className="text-nowrap">
                {TURNOS[turno]}
                <div className="small fw-normal text-body-secondary">{HORARIO_TURNOS[turno]}</div>
              </th>
              {dias.map((dia) => {
                const codigo = `${dia}${turno}`
                const doHorario = turmas.filter((t) => t.horarios.includes(codigo))
                return (
                  <td key={codigo} className="grade-celula">
                    <span className="grade-codigo">{codigo}</span>
                    {doHorario.map((turma) => (
                      <button
                        type="button"
                        key={turma.id}
                        className="grade-turma"
                        onClick={() => aoClicarTurma?.(turma)}
                        disabled={!aoClicarTurma}
                        title={`${turma.disciplina.nome} · ${turma.professor.nome} · Sala ${turma.sala}`}
                      >
                        <strong>{turma.disciplina.codigo}</strong>
                        <span className="d-block text-truncate">{turma.disciplina.nome}</span>
                        <span className="d-block text-body-secondary">
                          Sala {turma.sala}
                          {mostrarProfessor && ` · ${primeiroNome(turma.professor.nome)}`}
                        </span>
                      </button>
                    ))}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
