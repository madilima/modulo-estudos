import { useState } from 'react'
import { Link } from 'react-router'
import { LIMITE_CREDITOS_ALUNO, SEMESTRE_ATUAL } from '../../../shared/regras.js'
import GradeHorarios from '../../components/GradeHorarios.jsx'
import { BadgeHorario, CabecalhoPagina, Carregando, ConfirmarModal, EstadoVazio, MensagemErro } from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useDadosDoAluno } from '../../hooks/useDadosDoAluno.js'
import { api } from '../../services/api.js'
import { formatarDataHora } from '../../utils/formatos.js'
import { montarTurmas } from '../../utils/turmas.js'

export default function MinhasMatriculas() {
  const dados = useDadosDoAluno(['turmas', 'disciplinas', 'professores', 'matriculas'])
  const notificar = useToast()
  const [cancelando, setCancelando] = useState(null)
  const [processando, setProcessando] = useState(false)

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />
  if (!dados.aluno) return <MensagemErro mensagem="Seu cadastro não foi encontrado. Saia e entre novamente." />

  const turmas = montarTurmas(dados.turmas, dados)
  const minhas = dados.matriculas
    .filter((m) => m.alunoId === dados.aluno.id)
    .map((m) => ({ ...m, turma: turmas.find((t) => t.id === m.turmaId) }))
    .filter((m) => m.turma)
    .sort((a, b) => a.turma.horarios[0].localeCompare(b.turma.horarios[0]))
  const totalCreditos = minhas.reduce((soma, m) => soma + m.turma.disciplina.creditos, 0)

  async function cancelar() {
    setProcessando(true)
    try {
      await api.remover('matriculas', cancelando.id)
      notificar(`Matrícula em ${cancelando.turma.disciplina.codigo} cancelada.`, 'info')
      dados.recarregar()
    } catch (erro) {
      notificar(erro.message, 'danger')
    } finally {
      setProcessando(false)
      setCancelando(null)
    }
  }

  return (
    <>
      <CabecalhoPagina titulo="Minhas matrículas" subtitulo={`Semestre ${SEMESTRE_ATUAL} · ${totalCreditos} de ${LIMITE_CREDITOS_ALUNO} créditos`} icone="journal-check">
        <Link to="/aluno/matricula" className="btn btn-outline-primary">
          <i className="bi bi-plus-lg me-1" aria-hidden="true" />
          Adicionar turmas
        </Link>
        {minhas.length > 0 && (
          <Link to="/aluno/comprovante" className="btn btn-primary">
            <i className="bi bi-file-earmark-text me-1" aria-hidden="true" />
            Emitir comprovante
          </Link>
        )}
      </CabecalhoPagina>

      {minhas.length === 0 ? (
        <div className="card">
          <EstadoVazio icone="journal-x" titulo="Você ainda não está matriculado(a) em nenhuma turma.">
            <Link to="/aluno/matricula" className="btn btn-primary mt-2">
              Fazer matrícula
            </Link>
          </EstadoVazio>
        </div>
      ) : (
        <>
          <section className="card mb-4">
            <div className="card-header fw-semibold">Grade da semana</div>
            <div className="card-body p-0 p-md-2">
              <GradeHorarios turmas={minhas.map((m) => m.turma)} />
            </div>
          </section>

          <section className="card">
            <div className="card-header fw-semibold">Turmas ({minhas.length})</div>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Disciplina</th>
                    <th>Horário</th>
                    <th>Professor</th>
                    <th>Sala</th>
                    <th className="text-center">Créditos</th>
                    <th>Matriculado em</th>
                    <th className="text-end">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {minhas.map((m) => (
                    <tr key={m.id}>
                      <td>
                        <div className="fw-semibold">{m.turma.disciplina.codigo}</div>
                        <small className="text-body-secondary">{m.turma.disciplina.nome}</small>
                      </td>
                      <td>
                        <div className="d-flex flex-wrap gap-1">
                          {m.turma.horarios.map((h) => (
                            <BadgeHorario key={h} codigo={h} />
                          ))}
                        </div>
                      </td>
                      <td>{m.turma.professor.nome}</td>
                      <td>{m.turma.sala}</td>
                      <td className="text-center">{m.turma.disciplina.creditos}</td>
                      <td className="small">{formatarDataHora(m.criadaEm)}</td>
                      <td className="text-end">
                        <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setCancelando(m)}>
                          <i className="bi bi-x-lg me-1" aria-hidden="true" />
                          Cancelar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th colSpan={4} className="text-end">
                      Total
                    </th>
                    <th className="text-center">{totalCreditos}</th>
                    <th colSpan={2} />
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        </>
      )}

      {cancelando && (
        <ConfirmarModal titulo="Cancelar matrícula?" textoConfirmar="Cancelar matrícula" processando={processando} aoConfirmar={cancelar} aoCancelar={() => setCancelando(null)}>
          Você vai sair da turma de <strong>{cancelando.turma.disciplina.nome}</strong>. A vaga ficará livre para outro aluno e pode não estar disponível depois.
        </ConfirmarModal>
      )}
    </>
  )
}
