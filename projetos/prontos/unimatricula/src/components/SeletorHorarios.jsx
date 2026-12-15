import { DIAS, DIAS_CURTOS, TURNOS, descreverHorario } from '../../shared/regras.js'

const dias = Object.keys(DIAS)
const turnos = Object.keys(TURNOS)

/**
 * Grade clicável para escolher os códigos de horário de uma turma.
 * "indisponiveis" = { "21": "motivo" } -> aparece em vermelho com o motivo na dica.
 */
export default function SeletorHorarios({ selecionados, aoAlternar, indisponiveis = {} }) {
  return (
    <div className="table-responsive">
      <table className="table table-sm table-borderless text-center align-middle mb-0 seletor-horarios">
        <thead>
          <tr>
            <th />
            {dias.map((dia) => (
              <th key={dia} className="small">
                {DIAS_CURTOS[dia]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {turnos.map((turno) => (
            <tr key={turno}>
              <th className="small text-start">{TURNOS[turno]}</th>
              {dias.map((dia) => {
                const codigo = `${dia}${turno}`
                const marcado = selecionados.includes(codigo)
                const motivo = indisponiveis[codigo]
                const cor = marcado ? (motivo ? 'btn-danger' : 'btn-primary') : motivo ? 'btn-outline-danger' : 'btn-outline-secondary'
                return (
                  <td key={codigo}>
                    <button
                      type="button"
                      className={`btn btn-sm w-100 ${cor}`}
                      aria-pressed={marcado}
                      title={motivo ? `${descreverHorario(codigo)} — ${motivo}` : descreverHorario(codigo)}
                      onClick={() => aoAlternar(codigo)}
                    >
                      {codigo}
                      {motivo && <i className="bi bi-exclamation-circle ms-1" aria-hidden="true" />}
                    </button>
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
