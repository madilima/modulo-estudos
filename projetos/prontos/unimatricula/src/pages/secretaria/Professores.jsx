import { useState } from 'react'
import { Link } from 'react-router'
import { cargaDoProfessor } from '../../../shared/regras.js'
import {
  BadgeHorario,
  BarraProgresso,
  CabecalhoPagina,
  Carregando,
  ConfirmarModal,
  EstadoVazio,
  MensagemErro,
  Modal,
} from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useColecoes } from '../../hooks/useColecoes.js'
import { api } from '../../services/api.js'
import { contemTexto } from '../../utils/formatos.js'
import ProfessorForm from './ProfessorForm.jsx'

export default function Professores() {
  const dados = useColecoes(['professores', 'disciplinas', 'turmas'])
  const notificar = useToast()
  const [busca, setBusca] = useState('')
  const [emEdicao, setEmEdicao] = useState(null) // null = fechado · 'novo' · objeto do professor
  const [excluindo, setExcluindo] = useState(null)
  const [processando, setProcessando] = useState(false)

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />

  const { professores, disciplinas, turmas } = dados
  const codigoDe = (id) => disciplinas.find((d) => d.id === id)?.codigo
  // "original" é o registro como veio da API: é ele que vai para o formulário de edição
  const lista = professores
    .filter((p) => contemTexto(`${p.nome} ${p.area} ${p.email}`, busca))
    .map((p) => ({ ...p, original: p, carga: cargaDoProfessor(p.id, dados), turmas: turmas.filter((t) => t.professorId === p.id) }))
    .sort((a, b) => a.nome.localeCompare(b.nome))

  const totalCarga = professores.reduce((soma, p) => soma + cargaDoProfessor(p.id, dados), 0)
  const totalMaximo = professores.reduce((soma, p) => soma + p.cargaMaxima, 0)

  async function salvar(professor) {
    if (professor.id) await api.atualizar('professores', professor.id, professor)
    else await api.criar('professores', professor)
    notificar(professor.id ? 'Professor atualizado.' : 'Professor cadastrado.')
    setEmEdicao(null)
    dados.recarregar()
  }

  async function excluir() {
    setProcessando(true)
    try {
      await api.remover('professores', excluindo.id)
      notificar(`${excluindo.nome} foi excluído(a).`)
      dados.recarregar()
    } catch (e) {
      notificar(e.message, 'danger')
    } finally {
      setProcessando(false)
      setExcluindo(null)
    }
  }

  return (
    <>
      <CabecalhoPagina
        titulo="Professores"
        subtitulo={`Carga docente total: ${totalCarga} de ${totalMaximo} créditos disponíveis (${totalMaximo ? Math.round((totalCarga / totalMaximo) * 100) : 0}%).`}
        icone="person-badge"
      >
        <button type="button" className="btn btn-primary" onClick={() => setEmEdicao('novo')}>
          <i className="bi bi-plus-lg me-1" aria-hidden="true" />
          Novo professor
        </button>
      </CabecalhoPagina>

      <input className="form-control mb-3" placeholder="Buscar por nome, área ou e-mail..." aria-label="Buscar professor" value={busca} onChange={(e) => setBusca(e.target.value)} />

      {lista.length === 0 ? (
        <EstadoVazio icone="search" titulo="Nenhum professor encontrado." />
      ) : (
        <div className="row g-3">
          {lista.map((p) => (
            <div className="col-md-6 col-xl-4" key={p.id}>
              <article className="card h-100">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <div>
                      <h2 className="h6 mb-0">{p.nome}</h2>
                      <small className="text-body-secondary">{p.area}</small>
                    </div>
                    <div className="text-nowrap">
                      <button type="button" className="btn btn-sm btn-outline-secondary me-1" title="Editar" onClick={() => setEmEdicao(p.original)}>
                        <i className="bi bi-pencil" aria-hidden="true" />
                        <span className="visually-hidden">Editar</span>
                      </button>
                      <button type="button" className="btn btn-sm btn-outline-danger" title="Excluir" onClick={() => setExcluindo(p)}>
                        <i className="bi bi-trash" aria-hidden="true" />
                        <span className="visually-hidden">Excluir</span>
                      </button>
                    </div>
                  </div>
                  <div className="small text-body-secondary mb-3">
                    <i className="bi bi-envelope me-1" aria-hidden="true" />
                    {p.email}
                  </div>

                  <BarraProgresso valor={p.carga} maximo={p.cargaMaxima} rotulo="Carga (créditos)" />

                  <div className="small mt-3">
                    <div className="fw-semibold mb-1">Habilitado para</div>
                    <div className="d-flex flex-wrap gap-1">
                      {p.habilitacoes.map((id) => (
                        <span key={id} className="badge text-bg-secondary">
                          {codigoDe(id)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="small mt-3">
                    <div className="fw-semibold mb-1">Turmas ({p.turmas.length})</div>
                    {p.turmas.length === 0 && <span className="text-body-secondary">Sem turmas neste período.</span>}
                    <ul className="list-unstyled mb-0">
                      {p.turmas.map((t) => (
                        <li key={t.id} className="d-flex justify-content-between align-items-center gap-2 mb-1">
                          <Link to={`/secretaria/turmas/${t.id}`}>
                            {codigoDe(t.disciplinaId)} (#{t.id})
                          </Link>
                          <span className="d-flex gap-1">
                            {t.horarios.map((h) => (
                              <BadgeHorario key={h} codigo={h} />
                            ))}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      )}

      {emEdicao && (
        <Modal titulo={emEdicao === 'novo' ? 'Novo professor' : `Editar ${emEdicao.nome}`} aoFechar={() => setEmEdicao(null)} tamanho="lg">
          <ProfessorForm inicial={emEdicao === 'novo' ? null : emEdicao} dados={dados} aoSalvar={salvar} aoCancelar={() => setEmEdicao(null)} />
        </Modal>
      )}

      {excluindo && (
        <ConfirmarModal titulo="Excluir professor?" textoConfirmar="Excluir" processando={processando} aoConfirmar={excluir} aoCancelar={() => setExcluindo(null)}>
          <strong>{excluindo.nome}</strong> será removido(a). Professores com turmas atribuídas não podem ser excluídos.
        </ConfirmarModal>
      )}
    </>
  )
}
