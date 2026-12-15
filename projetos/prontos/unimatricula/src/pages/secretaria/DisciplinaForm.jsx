import { validarDisciplina } from '../../../shared/regras.js'
import ChecklistDisciplinas from '../../components/ChecklistDisciplinas.jsx'
import { BotaoSalvar, ListaErros } from '../../components/Interface.jsx'
import { useFormulario } from '../../hooks/useFormulario.js'

const NOVA = { codigo: '', nome: '', creditos: 4, ementa: '', preRequisitos: [] }

export default function DisciplinaForm({ inicial, disciplinas, aoSalvar, aoCancelar }) {
  const { valores, alterar, definir, alternarNaLista, erros, enviando, enviar } = useFormulario(inicial ?? NOVA)

  function enviarFormulario(evento) {
    evento.preventDefault()
    const disciplina = { ...valores, codigo: valores.codigo.trim().toUpperCase(), nome: valores.nome.trim() }
    enviar(validarDisciplina(disciplina, { disciplinas }), () => aoSalvar(disciplina))
  }

  return (
    <form onSubmit={enviarFormulario} noValidate>
      <div className="modal-body">
        <ListaErros erros={erros} />
        <div className="row g-3">
          <div className="col-sm-4">
            <label htmlFor="codigo" className="form-label">
              Código
            </label>
            <input id="codigo" name="codigo" className="form-control text-uppercase" placeholder="INF101" maxLength={6} value={valores.codigo} onChange={alterar} />
          </div>
          <div className="col-sm-8">
            <label htmlFor="nome" className="form-label">
              Nome
            </label>
            <input id="nome" name="nome" className="form-control" value={valores.nome} onChange={alterar} />
          </div>
          <div className="col-sm-4">
            <label htmlFor="creditos" className="form-label">
              Créditos
            </label>
            <select id="creditos" className="form-select" value={valores.creditos} onChange={(e) => definir('creditos', Number(e.target.value))}>
              {[2, 4, 6, 8].map((n) => (
                <option key={n} value={n}>
                  {n} créditos
                </option>
              ))}
            </select>
          </div>
          <div className="col-12">
            <label htmlFor="ementa" className="form-label">
              Ementa <span className="text-body-secondary small">(opcional)</span>
            </label>
            <textarea id="ementa" name="ementa" rows={2} className="form-control" value={valores.ementa} onChange={alterar} />
          </div>
          <div className="col-12">
            <span className="form-label d-block">Pré-requisitos</span>
            <ChecklistDisciplinas
              id="pre-requisitos"
              disciplinas={disciplinas}
              selecionadas={valores.preRequisitos}
              aoAlternar={(id) => alternarNaLista('preRequisitos', id)}
              ignorarId={valores.id}
            />
            <div className="form-text">O aluno só pode se matricular depois de concluir todas as disciplinas marcadas.</div>
          </div>
        </div>
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-outline-secondary" onClick={aoCancelar}>
          Cancelar
        </button>
        <BotaoSalvar enviando={enviando} />
      </div>
    </form>
  )
}
