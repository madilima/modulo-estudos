import { useState } from 'react'
import { Link } from 'react-router'
import { STATUS_SOLICITACAO, solicitacaoPendente, validarSolicitacao } from '../../../shared/regras.js'
import {
  BadgeStatus,
  BotaoSalvar,
  CabecalhoPagina,
  Carregando,
  EstadoVazio,
  ListaErros,
  MensagemErro,
  Modal,
} from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useColecoes } from '../../hooks/useColecoes.js'
import { useFormulario } from '../../hooks/useFormulario.js'
import { api } from '../../services/api.js'
import { formatarDataHora } from '../../utils/formatos.js'
import { montarTurmas } from '../../utils/turmas.js'

export default function SolicitacoesSecretaria() {
  const dados = useColecoes(['solicitacoes', 'alunos', 'turmas', 'disciplinas', 'professores', 'matriculas'])
  const notificar = useToast()
  const [filtro, setFiltro] = useState('Pendentes')
  const [respondendo, setRespondendo] = useState(null)

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />

  const turmas = montarTurmas(dados.turmas, dados)
  const abas = [
    { nome: 'Pendentes', filtrar: solicitacaoPendente },
    ...STATUS_SOLICITACAO.map((status) => ({ nome: status, filtrar: (s) => s.status === status })),
    { nome: 'Todas', filtrar: () => true },
  ]
  const abaAtual = abas.find((aba) => aba.nome === filtro)
  const visiveis = dados.solicitacoes.filter(abaAtual.filtrar).sort((a, b) => b.criadaEm.localeCompare(a.criadaEm))

  async function salvarResposta(solicitacao) {
    await api.atualizar('solicitacoes', solicitacao.id, solicitacao)
    notificar(`Solicitação #${solicitacao.id} atualizada para "${solicitacao.status}".`)
    setRespondendo(null)
    dados.recarregar()
  }

  return (
    <>
      <CabecalhoPagina titulo="Solicitações dos alunos" subtitulo="Atendimento: analise os pedidos e responda ao aluno." icone="chat-left-text" />

      <ul className="nav nav-pills mb-3 gap-1 flex-wrap">
        {abas.map((aba) => (
          <li className="nav-item" key={aba.nome}>
            <button type="button" className={`nav-link ${filtro === aba.nome ? 'active' : ''}`} onClick={() => setFiltro(aba.nome)}>
              {aba.nome} <span className="badge text-bg-light ms-1">{dados.solicitacoes.filter(aba.filtrar).length}</span>
            </button>
          </li>
        ))}
      </ul>

      {visiveis.length === 0 ? (
        <div className="card">
          <EstadoVazio icone="check2-all" titulo="Nenhuma solicitação nesta categoria." />
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {visiveis.map((s) => {
            const aluno = dados.alunos.find((a) => a.id === s.alunoId)
            const turma = turmas.find((t) => t.id === s.turmaId)
            return (
              <article className="card" key={s.id}>
                <div className="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
                  <span className="fw-semibold">
                    #{s.id} · {s.tipo}
                  </span>
                  <BadgeStatus status={s.status} />
                </div>
                <div className="card-body">
                  <div className="small text-body-secondary mb-2">
                    <i className="bi bi-person me-1" aria-hidden="true" />
                    {aluno ? `${aluno.nome} (${aluno.matricula}) · ${aluno.curso}` : 'Aluno removido'} · aberta em {formatarDataHora(s.criadaEm)}
                  </div>
                  {s.turmaId && (
                    <div className="small mb-2">
                      <i className="bi bi-collection me-1" aria-hidden="true" />
                      Turma:{' '}
                      {turma ? (
                        <Link to={`/secretaria/turmas/${turma.id}`}>
                          {turma.disciplina.codigo} · {turma.disciplina.nome} (#{turma.id}) — {turma.matriculados}/{turma.vagas} vagas
                        </Link>
                      ) : (
                        'turma removida'
                      )}
                    </div>
                  )}
                  <p className="mb-0">{s.descricao}</p>
                  {s.resposta && (
                    <div className="alert alert-secondary small mt-3 mb-0">
                      <strong>Resposta da secretaria:</strong> {s.resposta}
                    </div>
                  )}
                </div>
                <div className="card-footer text-end">
                  <button type="button" className="btn btn-sm btn-primary" onClick={() => setRespondendo(s)}>
                    <i className="bi bi-reply me-1" aria-hidden="true" />
                    {solicitacaoPendente(s) ? 'Responder' : 'Alterar resposta'}
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {respondendo && (
        <Modal titulo={`Responder solicitação #${respondendo.id}`} aoFechar={() => setRespondendo(null)}>
          <FormularioResposta solicitacao={respondendo} dados={dados} aoSalvar={salvarResposta} aoCancelar={() => setRespondendo(null)} />
        </Modal>
      )}
    </>
  )
}

function FormularioResposta({ solicitacao, dados, aoSalvar, aoCancelar }) {
  const { valores, alterar, erros, enviando, enviar } = useFormulario({
    status: solicitacao.status === 'Aberta' ? 'Em análise' : solicitacao.status,
    resposta: solicitacao.resposta,
  })

  function enviarFormulario(evento) {
    evento.preventDefault()
    const atualizada = { ...solicitacao, status: valores.status, resposta: valores.resposta.trim() }
    enviar(validarSolicitacao(atualizada, dados), () => aoSalvar(atualizada))
  }

  return (
    <form onSubmit={enviarFormulario} noValidate>
      <div className="modal-body">
        <ListaErros erros={erros} />
        <p className="small text-body-secondary">
          <strong>{solicitacao.tipo}:</strong> {solicitacao.descricao}
        </p>
        <label htmlFor="status" className="form-label">
          Novo status
        </label>
        <select id="status" name="status" className="form-select mb-3" value={valores.status} onChange={alterar}>
          {STATUS_SOLICITACAO.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>

        {solicitacao.tipo === 'Quebra de pré-requisito' && valores.status === 'Deferida' && (
          <div className="alert alert-info small">
            <i className="bi bi-info-circle me-1" aria-hidden="true" />
            Ao deferir, o aluno poderá se matricular nessa turma mesmo sem ter concluído o pré-requisito.
          </div>
        )}
        {solicitacao.tipo === 'Aumento de vagas' && valores.status === 'Deferida' && (
          <div className="alert alert-info small">
            <i className="bi bi-info-circle me-1" aria-hidden="true" />
            Lembre-se de aumentar as vagas em{' '}
            <Link to={`/secretaria/turmas/${solicitacao.turmaId}/editar`}>editar turma</Link>.
          </div>
        )}

        <label htmlFor="resposta" className="form-label">
          Resposta ao aluno
        </label>
        <textarea id="resposta" name="resposta" rows={4} className="form-control" value={valores.resposta} onChange={alterar} placeholder="Obrigatória para deferir ou indeferir." />
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-outline-secondary" onClick={aoCancelar}>
          Cancelar
        </button>
        <BotaoSalvar enviando={enviando}>Salvar resposta</BotaoSalvar>
      </div>
    </form>
  )
}
