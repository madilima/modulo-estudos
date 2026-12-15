import { validarProfessor } from '../../../shared/regras.js'
import ChecklistDisciplinas from '../../components/ChecklistDisciplinas.jsx'
import { BotaoSalvar, ListaErros } from '../../components/Interface.jsx'
import { useFormulario } from '../../hooks/useFormulario.js'

const NOVO = { nome: '', email: '', area: '', cargaMaxima: 12, habilitacoes: [] }

export default function ProfessorForm({ inicial, dados, aoSalvar, aoCancelar }) {
  const { valores, alterar, alternarNaLista, erros, enviando, enviar } = useFormulario(inicial ?? NOVO)

  function enviarFormulario(evento) {
    evento.preventDefault()
    const professor = { ...valores, nome: valores.nome.trim(), email: valores.email.trim().toLowerCase(), area: valores.area.trim() }
    enviar(validarProfessor(professor, dados), () => aoSalvar(professor))
  }

  return (
    <form onSubmit={enviarFormulario} noValidate>
      <div className="modal-body">
        <ListaErros erros={erros} />
        <div className="row g-3">
          <div className="col-12">
            <label htmlFor="nome" className="form-label">
              Nome completo
            </label>
            <input id="nome" name="nome" className="form-control" value={valores.nome} onChange={alterar} />
          </div>
          <div className="col-sm-7">
            <label htmlFor="email" className="form-label">
              E-mail
            </label>
            <input id="email" name="email" type="email" className="form-control" value={valores.email} onChange={alterar} />
          </div>
          <div className="col-sm-5">
            <label htmlFor="area" className="form-label">
              Área
            </label>
            <input id="area" name="area" className="form-control" placeholder="Ex.: Programação" value={valores.area} onChange={alterar} />
          </div>
          <div className="col-sm-5">
            <label htmlFor="cargaMaxima" className="form-label">
              Carga máxima (créditos)
            </label>
            <input id="cargaMaxima" name="cargaMaxima" type="number" min="2" max="40" step="2" className="form-control" value={valores.cargaMaxima} onChange={alterar} />
            <div className="form-text">Soma dos créditos das turmas que pode assumir no semestre.</div>
          </div>
          <div className="col-12">
            <span className="form-label d-block">Disciplinas que pode lecionar</span>
            <ChecklistDisciplinas
              id="habilitacoes"
              disciplinas={dados.disciplinas}
              selecionadas={valores.habilitacoes}
              aoAlternar={(id) => alternarNaLista('habilitacoes', id)}
            />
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
