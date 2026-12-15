import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { descreverHorario } from '../../../shared/regras.js'
import {
  BadgeStatus,
  BarraProgresso,
  CabecalhoPagina,
  Carregando,
  ConfirmarModal,
  EstadoVazio,
  MensagemErro,
} from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useColecoes } from '../../hooks/useColecoes.js'
import { api } from '../../services/api.js'
import { formatarData, formatarDataHora } from '../../utils/formatos.js'
import { montarTurmas } from '../../utils/turmas.js'
import NaoEncontrada from '../NaoEncontrada.jsx'

export default function TurmaDetalhe() {
  const { id } = useParams()
  const dados = useColecoes(['turmas', 'disciplinas', 'professores', 'matriculas', 'alunos', 'solicitacoes'])
  const notificar = useToast()
  const [removendo, setRemovendo] = useState(null)
  const [processando, setProcessando] = useState(false)

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />

  const turma = montarTurmas(dados.turmas, dados).find((t) => t.id === Number(id))
  if (!turma) return <NaoEncontrada mensagem={`A turma #${id} não existe.`} />

  const inscritos = dados.matriculas
    .filter((m) => m.turmaId === turma.id)
    .map((m) => ({ ...m, aluno: dados.alunos.find((a) => a.id === m.alunoId) }))
    .filter((m) => m.aluno)
    .sort((a, b) => a.aluno.nome.localeCompare(b.aluno.nome))
  const solicitacoes = dados.solicitacoes.filter((s) => s.turmaId === turma.id)

  async function removerMatricula() {
    setProcessando(true)
    try {
      await api.remover('matriculas', removendo.id)
      notificar(`${removendo.aluno.nome} foi removido(a) da turma.`)
      dados.recarregar()
    } catch (erro) {
      notificar(erro.message, 'danger')
    } finally {
      setProcessando(false)
      setRemovendo(null)
    }
  }

  return (
    <>
      <nav aria-label="breadcrumb" className="d-print-none">
        <ol className="breadcrumb small">
          <li className="breadcrumb-item">
            <Link to="/secretaria/turmas">Turmas</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Turma #{turma.id}
          </li>
        </ol>
      </nav>

      <CabecalhoPagina titulo={`${turma.disciplina.codigo} · ${turma.disciplina.nome}`} subtitulo={`Turma #${turma.id} · ${turma.disciplina.creditos} créditos`}>
        <button type="button" className="btn btn-outline-secondary" onClick={() => window.print()}>
          <i className="bi bi-printer me-1" aria-hidden="true" />
          Imprimir lista
        </button>
        <Link to={`/secretaria/turmas/${turma.id}/editar`} className="btn btn-primary">
          <i className="bi bi-pencil me-1" aria-hidden="true" />
          Editar turma
        </Link>
      </CabecalhoPagina>

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card h-100">
            <div className="card-body">
              <div className="small text-body-secondary">Professor</div>
              <div className="fw-semibold">{turma.professor.nome}</div>
              <div className="small text-body-secondary">{turma.professor.email}</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100">
            <div className="card-body">
              <div className="small text-body-secondary">Horário</div>
              {turma.horarios.map((h) => (
                <div key={h} className="fw-semibold">
                  {h} · {descreverHorario(h)}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100">
            <div className="card-body">
              <div className="small text-body-secondary">Sala</div>
              <div className="fw-semibold">{turma.sala}</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card h-100">
            <div className="card-body">
              <BarraProgresso valor={turma.matriculados} maximo={turma.vagas} rotulo="Vagas ocupadas" />
              <div className="small text-body-secondary mt-2">{turma.vagasRestantes > 0 ? `${turma.vagasRestantes} vaga(s) livre(s)` : 'Turma lotada'}</div>
            </div>
          </div>
        </div>
      </div>

      <section className="card mb-4">
        <div className="card-header fw-semibold">Alunos matriculados ({inscritos.length})</div>
        {inscritos.length === 0 ? (
          <EstadoVazio icone="people" titulo="Ainda não há alunos nesta turma." />
        ) : (
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Matrícula</th>
                  <th>Nome</th>
                  <th>Curso</th>
                  <th>Matriculado em</th>
                  <th className="text-end d-print-none">Ações</th>
                </tr>
              </thead>
              <tbody>
                {inscritos.map((m) => (
                  <tr key={m.id}>
                    <td className="font-monospace">{m.aluno.matricula}</td>
                    <td>{m.aluno.nome}</td>
                    <td>{m.aluno.curso}</td>
                    <td>{formatarDataHora(m.criadaEm)}</td>
                    <td className="text-end d-print-none">
                      <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setRemovendo(m)}>
                        <i className="bi bi-person-dash me-1" aria-hidden="true" />
                        Remover
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {solicitacoes.length > 0 && (
        <section className="card d-print-none">
          <div className="card-header d-flex justify-content-between">
            <span className="fw-semibold">Solicitações sobre esta turma</span>
            <Link to="/secretaria/solicitacoes" className="small">
              Atender solicitações
            </Link>
          </div>
          <ul className="list-group list-group-flush">
            {solicitacoes.map((s) => (
              <li key={s.id} className="list-group-item d-flex justify-content-between gap-2">
                <span>
                  #{s.id} · {s.tipo} · {dados.alunos.find((a) => a.id === s.alunoId)?.nome}{' '}
                  <small className="text-body-secondary">({formatarData(s.criadaEm)})</small>
                </span>
                <BadgeStatus status={s.status} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {removendo && (
        <ConfirmarModal titulo="Remover aluno da turma?" textoConfirmar="Remover" processando={processando} aoConfirmar={removerMatricula} aoCancelar={() => setRemovendo(null)}>
          A matrícula de <strong>{removendo.aluno.nome}</strong> em {turma.disciplina.codigo} será cancelada e a vaga ficará livre.
        </ConfirmarModal>
      )}
    </>
  )
}
