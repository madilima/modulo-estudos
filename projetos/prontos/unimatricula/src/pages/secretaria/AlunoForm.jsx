import { CURSOS, validarAluno } from '../../../shared/regras.js'
import ChecklistDisciplinas from '../../components/ChecklistDisciplinas.jsx'
import { BotaoSalvar, ListaErros } from '../../components/Interface.jsx'
import { useFormulario } from '../../hooks/useFormulario.js'

const NOVO = { nome: '', matricula: '', email: '', curso: '', concluidas: [] }

export default function AlunoForm({ inicial, dados, aoSalvar, aoCancelar }) {
  const { valores, alterar, alternarNaLista, erros, enviando, enviar } = useFormulario(inicial ?? NOVO)

  function enviarFormulario(evento) {
    evento.preventDefault()
    const aluno = { ...valores, nome: valores.nome.trim(), matricula: valores.matricula.trim(), email: valores.email.trim().toLowerCase() }
    enviar(validarAluno(aluno, dados), () => aoSalvar(aluno))
  }

  return (
    <form onSubmit={enviarFormulario} noValidate>
      <div className="modal-body">
        <ListaErros erros={erros} />
        <div className="row g-3">
          <div className="col-sm-8">
            <label htmlFor="nome" className="form-label">
              Nome completo
            </label>
            <input id="nome" name="nome" className="form-control" value={valores.nome} onChange={alterar} />
          </div>
          <div className="col-sm-4">
            <label htmlFor="matricula" className="form-label">
              Matrícula
            </label>
            <input id="matricula" name="matricula" inputMode="numeric" maxLength={10} className="form-control font-monospace" placeholder="2027100001" value={valores.matricula} onChange={alterar} />
          </div>
          <div className="col-sm-6">
            <label htmlFor="email" className="form-label">
              E-mail
            </label>
            <input id="email" name="email" type="email" className="form-control" value={valores.email} onChange={alterar} />
          </div>
          <div className="col-sm-6">
            <label htmlFor="curso" className="form-label">
              Curso
            </label>
            <select id="curso" name="curso" className="form-select" value={valores.curso} onChange={alterar}>
              <option value="">Selecione...</option>
              {CURSOS.map((curso) => (
                <option key={curso}>{curso}</option>
              ))}
            </select>
          </div>
          <div className="col-12">
            <span className="form-label d-block">Disciplinas já concluídas (histórico)</span>
            <ChecklistDisciplinas
              id="concluidas"
              disciplinas={dados.disciplinas}
              selecionadas={valores.concluidas}
              aoAlternar={(id) => alternarNaLista('concluidas', id)}
            />
            <div className="form-text">Usado para conferir os pré-requisitos na hora da matrícula.</div>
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
