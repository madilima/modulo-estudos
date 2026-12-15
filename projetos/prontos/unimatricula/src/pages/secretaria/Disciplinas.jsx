import { useState } from 'react'
import { CabecalhoPagina, Carregando, ConfirmarModal, EstadoVazio, MensagemErro, Modal } from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useColecoes } from '../../hooks/useColecoes.js'
import { api } from '../../services/api.js'
import { contemTexto } from '../../utils/formatos.js'
import DisciplinaForm from './DisciplinaForm.jsx'

export default function Disciplinas() {
  const { disciplinas, turmas, carregando, erro, recarregar } = useColecoes(['disciplinas', 'turmas'])
  const notificar = useToast()
  const [busca, setBusca] = useState('')
  const [emEdicao, setEmEdicao] = useState(null) // null = fechado · 'nova' · objeto da disciplina
  const [excluindo, setExcluindo] = useState(null)
  const [processando, setProcessando] = useState(false)

  if (carregando) return <Carregando />
  if (erro) return <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />

  const codigoDe = (id) => disciplinas.find((d) => d.id === id)?.codigo
  const visiveis = disciplinas
    .filter((d) => contemTexto(`${d.codigo} ${d.nome}`, busca))
    .sort((a, b) => a.codigo.localeCompare(b.codigo))

  async function salvar(disciplina) {
    if (disciplina.id) await api.atualizar('disciplinas', disciplina.id, disciplina)
    else await api.criar('disciplinas', disciplina)
    notificar(disciplina.id ? `${disciplina.codigo} atualizada.` : `${disciplina.codigo} cadastrada.`)
    setEmEdicao(null)
    recarregar()
  }

  async function excluir() {
    setProcessando(true)
    try {
      await api.remover('disciplinas', excluindo.id)
      notificar(`${excluindo.codigo} excluída.`)
      recarregar()
    } catch (e) {
      notificar(e.message, 'danger')
    } finally {
      setProcessando(false)
      setExcluindo(null)
    }
  }

  return (
    <>
      <CabecalhoPagina titulo="Disciplinas" subtitulo="Catálogo de disciplinas, créditos e pré-requisitos." icone="book">
        <button type="button" className="btn btn-primary" onClick={() => setEmEdicao('nova')}>
          <i className="bi bi-plus-lg me-1" aria-hidden="true" />
          Nova disciplina
        </button>
      </CabecalhoPagina>

      <div className="card">
        <div className="card-header">
          <input className="form-control" placeholder="Buscar por código ou nome..." aria-label="Buscar disciplina" value={busca} onChange={(e) => setBusca(e.target.value)} />
        </div>
        {visiveis.length === 0 ? (
          <EstadoVazio icone="search" titulo="Nenhuma disciplina encontrada." />
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Nome</th>
                  <th className="text-center">Créditos</th>
                  <th>Pré-requisitos</th>
                  <th className="text-center">Turmas</th>
                  <th className="text-end">Ações</th>
                </tr>
              </thead>
              <tbody>
                {visiveis.map((d) => (
                  <tr key={d.id}>
                    <td className="fw-semibold">{d.codigo}</td>
                    <td>
                      {d.nome}
                      {d.ementa && <div className="small text-body-secondary text-truncate" style={{ maxWidth: 380 }}>{d.ementa}</div>}
                    </td>
                    <td className="text-center">{d.creditos}</td>
                    <td>
                      {d.preRequisitos.length === 0 ? (
                        <span className="text-body-secondary small">—</span>
                      ) : (
                        <div className="d-flex flex-wrap gap-1">
                          {d.preRequisitos.map((id) => (
                            <span key={id} className="badge text-bg-secondary">
                              {codigoDe(id)}
                            </span>
                          ))}
                        </div>
                      )}
                    </td>
                    <td className="text-center">{turmas.filter((t) => t.disciplinaId === d.id).length}</td>
                    <td className="text-end text-nowrap">
                      <button type="button" className="btn btn-sm btn-outline-secondary me-1" title="Editar" onClick={() => setEmEdicao(d)}>
                        <i className="bi bi-pencil" aria-hidden="true" />
                        <span className="visually-hidden">Editar</span>
                      </button>
                      <button type="button" className="btn btn-sm btn-outline-danger" title="Excluir" onClick={() => setExcluindo(d)}>
                        <i className="bi bi-trash" aria-hidden="true" />
                        <span className="visually-hidden">Excluir</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {emEdicao && (
        <Modal titulo={emEdicao === 'nova' ? 'Nova disciplina' : `Editar ${emEdicao.codigo}`} aoFechar={() => setEmEdicao(null)} tamanho="lg">
          <DisciplinaForm inicial={emEdicao === 'nova' ? null : emEdicao} disciplinas={disciplinas} aoSalvar={salvar} aoCancelar={() => setEmEdicao(null)} />
        </Modal>
      )}

      {excluindo && (
        <ConfirmarModal titulo="Excluir disciplina?" textoConfirmar="Excluir" processando={processando} aoConfirmar={excluir} aoCancelar={() => setExcluindo(null)}>
          <strong>{excluindo.codigo} · {excluindo.nome}</strong> será removida do catálogo. Disciplinas com turmas ofertadas ou que são pré-requisito de outras não podem ser excluídas.
        </ConfirmarModal>
      )}
    </>
  )
}
