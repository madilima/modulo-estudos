import { useSearchParams } from 'react-router'
import { TIPOS_COM_TURMA, TIPOS_SOLICITACAO, validarSolicitacao } from '../../../shared/regras.js'
import { BadgeStatus, BotaoSalvar, CabecalhoPagina, Carregando, EstadoVazio, ListaErros, MensagemErro } from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useDadosDoAluno } from '../../hooks/useDadosDoAluno.js'
import { useFormulario } from '../../hooks/useFormulario.js'
import { api } from '../../services/api.js'
import { formatarDataHora } from '../../utils/formatos.js'
import { montarTurmas, rotuloTurma } from '../../utils/turmas.js'

const LIMITE_DESCRICAO = 500

export default function SolicitacoesAluno() {
  const dados = useDadosDoAluno(['solicitacoes', 'turmas', 'disciplinas', 'professores', 'matriculas'])

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />
  if (!dados.aluno) return <MensagemErro mensagem="Seu cadastro não foi encontrado. Saia e entre novamente." />

  const turmas = montarTurmas(dados.turmas, dados)
  const minhas = dados.solicitacoes.filter((s) => s.alunoId === dados.aluno.id).sort((a, b) => b.criadaEm.localeCompare(a.criadaEm))

  return (
    <>
      <CabecalhoPagina titulo="Solicitações" subtitulo="Peça documentos, quebra de pré-requisito, mais vagas e outros atendimentos à secretaria." icone="chat-left-text" />
      <div className="row g-4">
        <div className="col-lg-5">
          <NovaSolicitacao dados={dados} turmas={turmas} />
        </div>
        <div className="col-lg-7">
          <section className="card">
            <div className="card-header fw-semibold">Minhas solicitações ({minhas.length})</div>
            {minhas.length === 0 ? (
              <EstadoVazio icone="chat-square-text" titulo="Você ainda não abriu nenhuma solicitação." />
            ) : (
              <ul className="list-group list-group-flush">
                {minhas.map((s) => {
                  const turma = turmas.find((t) => t.id === s.turmaId)
                  return (
                    <li key={s.id} className="list-group-item py-3">
                      <div className="d-flex justify-content-between align-items-start gap-2">
                        <div className="fw-semibold">
                          #{s.id} · {s.tipo}
                        </div>
                        <BadgeStatus status={s.status} />
                      </div>
                      {turma && <div className="small text-body-secondary">{rotuloTurma(turma)}</div>}
                      <p className="small mb-2 mt-1">{s.descricao}</p>
                      {s.resposta ? (
                        <div className="alert alert-secondary small py-2 mb-2">
                          <i className="bi bi-reply me-1" aria-hidden="true" />
                          <strong>Secretaria:</strong> {s.resposta}
                        </div>
                      ) : (
                        <div className="small text-body-secondary mb-2">Aguardando resposta da secretaria.</div>
                      )}
                      <div className="small text-body-secondary">
                        Aberta em {formatarDataHora(s.criadaEm)}
                        {s.atualizadaEm && ` · atualizada em ${formatarDataHora(s.atualizadaEm)}`}
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </>
  )
}

function NovaSolicitacao({ dados, turmas }) {
  const notificar = useToast()
  // A tela de matrícula pode mandar o tipo e a turma pela URL: /aluno/solicitacoes?tipo=...&turma=14
  const [parametros, setParametros] = useSearchParams()
  const tipoDaUrl = parametros.get('tipo')
  const { valores, alterar, definir, redefinir, erros, enviando, enviar } = useFormulario({
    tipo: TIPOS_SOLICITACAO.includes(tipoDaUrl) ? tipoDaUrl : '',
    turmaId: Number(parametros.get('turma')) || '',
    descricao: '',
  })
  const precisaDeTurma = TIPOS_COM_TURMA.includes(valores.tipo)

  function enviarFormulario(evento) {
    evento.preventDefault()
    const solicitacao = {
      alunoId: dados.aluno.id,
      tipo: valores.tipo,
      turmaId: precisaDeTurma ? valores.turmaId : null,
      descricao: valores.descricao.trim(),
      status: 'Aberta',
    }
    enviar(validarSolicitacao(solicitacao, dados), async () => {
      const criada = await api.criar('solicitacoes', solicitacao)
      notificar(`Solicitação #${criada.id} enviada! Acompanhe a resposta aqui.`)
      redefinir({ tipo: '', turmaId: '', descricao: '' })
      setParametros({})
      dados.recarregar()
    })
  }

  return (
    <form className="card" onSubmit={enviarFormulario} noValidate>
      <div className="card-header fw-semibold">
        <i className="bi bi-send me-1" aria-hidden="true" />
        Nova solicitação
      </div>
      <div className="card-body">
        <ListaErros erros={erros} />
        <div className="mb-3">
          <label htmlFor="tipo" className="form-label">
            Tipo
          </label>
          <select id="tipo" name="tipo" className="form-select" value={valores.tipo} onChange={alterar}>
            <option value="">Selecione...</option>
            {TIPOS_SOLICITACAO.map((tipo) => (
              <option key={tipo}>{tipo}</option>
            ))}
          </select>
        </div>

        {precisaDeTurma && (
          <div className="mb-3">
            <label htmlFor="turmaId" className="form-label">
              Turma
            </label>
            <select id="turmaId" className="form-select" value={valores.turmaId} onChange={(e) => definir('turmaId', Number(e.target.value) || '')}>
              <option value="">Selecione a turma...</option>
              {turmas.map((t) => (
                <option key={t.id} value={t.id}>
                  {rotuloTurma(t)} · {t.horarios.join(', ')}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="descricao" className="form-label">
            Descreva o pedido
          </label>
          <textarea
            id="descricao"
            name="descricao"
            rows={5}
            maxLength={LIMITE_DESCRICAO}
            className="form-control"
            value={valores.descricao}
            onChange={alterar}
            placeholder="Explique o que você precisa e por quê."
          />
          <div className={`form-text text-end ${valores.descricao.length > LIMITE_DESCRICAO - 50 ? 'text-warning' : ''}`}>
            {valores.descricao.length}/{LIMITE_DESCRICAO}
          </div>
        </div>
      </div>
      <div className="card-footer text-end">
        <BotaoSalvar enviando={enviando}>Enviar solicitação</BotaoSalvar>
      </div>
    </form>
  )
}
