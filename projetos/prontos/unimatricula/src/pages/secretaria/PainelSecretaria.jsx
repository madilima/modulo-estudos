import { useState } from 'react'
import { Link } from 'react-router'
import { SEMESTRE_ATUAL, cargaDoProfessor, solicitacaoPendente } from '../../../shared/regras.js'
import {
  BadgeStatus,
  BarraProgresso,
  CabecalhoPagina,
  Carregando,
  CartaoResumo,
  ConfirmarModal,
  MensagemErro,
} from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useColecoes } from '../../hooks/useColecoes.js'
import { api } from '../../services/api.js'
import { formatarData } from '../../utils/formatos.js'
import { montarTurmas } from '../../utils/turmas.js'

export default function PainelSecretaria() {
  const dados = useColecoes(['turmas', 'disciplinas', 'professores', 'alunos', 'matriculas', 'solicitacoes'])
  const notificar = useToast()
  const [confirmandoRestauracao, setConfirmandoRestauracao] = useState(false)
  const [restaurando, setRestaurando] = useState(false)

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />

  const { disciplinas, professores, alunos, matriculas, solicitacoes } = dados
  const turmas = montarTurmas(dados.turmas, dados)
  const totalVagas = turmas.reduce((soma, t) => soma + t.vagas, 0)
  const ocupacao = totalVagas ? Math.round((matriculas.length / totalVagas) * 100) : 0
  const pendentes = solicitacoes.filter(solicitacaoPendente)

  const maisProcuradas = [...turmas].sort((a, b) => b.matriculados / b.vagas - a.matriculados / a.vagas).slice(0, 5)
  const cargas = professores
    .map((p) => ({ ...p, carga: cargaDoProfessor(p.id, dados) }))
    .sort((a, b) => b.carga / b.cargaMaxima - a.carga / a.cargaMaxima)
  const semOferta = disciplinas.filter((d) => !turmas.some((t) => t.disciplinaId === d.id))
  const recentes = [...solicitacoes].sort((a, b) => b.criadaEm.localeCompare(a.criadaEm)).slice(0, 4)
  const nomeDoAluno = (id) => alunos.find((a) => a.id === id)?.nome ?? 'Aluno removido'

  async function restaurar() {
    setRestaurando(true)
    try {
      await api.restaurarExemplo()
      notificar('Dados de exemplo restaurados.')
      dados.recarregar()
    } catch (erro) {
      notificar(erro.message, 'danger')
    } finally {
      setRestaurando(false)
      setConfirmandoRestauracao(false)
    }
  }

  return (
    <>
      <CabecalhoPagina titulo="Painel da secretaria" subtitulo={`Visão geral do período de matrícula ${SEMESTRE_ATUAL}`} icone="speedometer2">
        <button type="button" className="btn btn-outline-secondary" onClick={() => setConfirmandoRestauracao(true)}>
          <i className="bi bi-arrow-counterclockwise me-1" aria-hidden="true" />
          Restaurar dados de exemplo
        </button>
        <Link to="/secretaria/turmas/nova" className="btn btn-primary">
          <i className="bi bi-plus-lg me-1" aria-hidden="true" />
          Ofertar turma
        </Link>
      </CabecalhoPagina>

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <CartaoResumo titulo="Turmas ofertadas" valor={turmas.length} icone="collection" detalhe={`${disciplinas.length} disciplinas no catálogo`} />
        </div>
        <div className="col-sm-6 col-xl-3">
          <CartaoResumo titulo="Matrículas" valor={matriculas.length} icone="journal-check" cor="success" detalhe={`${alunos.length} alunos cadastrados`} />
        </div>
        <div className="col-sm-6 col-xl-3">
          <CartaoResumo titulo="Ocupação das vagas" valor={`${ocupacao}%`} icone="pie-chart" cor="info" detalhe={`${matriculas.length} de ${totalVagas} vagas`} />
        </div>
        <div className="col-sm-6 col-xl-3">
          <CartaoResumo titulo="Solicitações pendentes" valor={pendentes.length} icone="chat-left-text" cor="warning" detalhe="abertas ou em análise" />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <section className="card h-100">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h2 className="h6 mb-0">Turmas mais procuradas</h2>
              <Link to="/secretaria/turmas" className="small">
                Ver todas
              </Link>
            </div>
            <ul className="list-group list-group-flush">
              {maisProcuradas.map((turma) => (
                <li key={turma.id} className="list-group-item">
                  <Link to={`/secretaria/turmas/${turma.id}`} className="text-decoration-none text-body">
                    <BarraProgresso valor={turma.matriculados} maximo={turma.vagas} rotulo={`${turma.disciplina.codigo} · ${turma.disciplina.nome} (#${turma.id})`} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="col-lg-6">
          <section className="card h-100">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h2 className="h6 mb-0">Carga docente (créditos)</h2>
              <Link to="/secretaria/professores" className="small">
                Professores
              </Link>
            </div>
            <ul className="list-group list-group-flush">
              {cargas.map((professor) => (
                <li key={professor.id} className="list-group-item">
                  <BarraProgresso valor={professor.carga} maximo={professor.cargaMaxima} rotulo={professor.nome} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="col-lg-6">
          <section className="card h-100">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h2 className="h6 mb-0">Solicitações recentes</h2>
              <Link to="/secretaria/solicitacoes" className="small">
                Atender
              </Link>
            </div>
            <ul className="list-group list-group-flush">
              {recentes.map((s) => (
                <li key={s.id} className="list-group-item d-flex justify-content-between align-items-start gap-2">
                  <div>
                    <div className="fw-semibold">
                      #{s.id} · {s.tipo}
                    </div>
                    <small className="text-body-secondary">
                      {nomeDoAluno(s.alunoId)} · {formatarData(s.criadaEm)}
                    </small>
                  </div>
                  <BadgeStatus status={s.status} />
                </li>
              ))}
              {recentes.length === 0 && <li className="list-group-item text-body-secondary">Nenhuma solicitação.</li>}
            </ul>
          </section>
        </div>

        <div className="col-lg-6">
          <section className="card h-100">
            <div className="card-header">
              <h2 className="h6 mb-0">Disciplinas sem turma ofertada</h2>
            </div>
            <div className="card-body">
              {semOferta.length === 0 ? (
                <p className="text-success mb-0">
                  <i className="bi bi-check-circle me-1" aria-hidden="true" />
                  Todas as disciplinas do catálogo têm turma neste período.
                </p>
              ) : (
                <>
                  <p className="small text-body-secondary">Alunos não conseguem se matricular nestas disciplinas:</p>
                  <div className="d-flex flex-wrap gap-2">
                    {semOferta.map((d) => (
                      <span key={d.id} className="badge text-bg-warning" title={d.nome}>
                        {d.codigo} · {d.nome}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        </div>
      </div>

      {confirmandoRestauracao && (
        <ConfirmarModal
          titulo="Restaurar dados de exemplo?"
          textoConfirmar="Restaurar"
          variante="warning"
          processando={restaurando}
          aoConfirmar={restaurar}
          aoCancelar={() => setConfirmandoRestauracao(false)}
        >
          Todas as alterações feitas (turmas, matrículas, solicitações...) serão descartadas e o sistema voltará aos dados iniciais.
        </ConfirmarModal>
      )}
    </>
  )
}
