import { useState } from 'react'
import { CURSOS, LIMITE_CREDITOS_ALUNO, creditosDoAluno } from '../../../shared/regras.js'
import { CabecalhoPagina, Carregando, ConfirmarModal, EstadoVazio, MensagemErro, Modal } from '../../components/Interface.jsx'
import { useToast } from '../../contexts/ToastContext.jsx'
import { useColecoes } from '../../hooks/useColecoes.js'
import { api } from '../../services/api.js'
import { contemTexto } from '../../utils/formatos.js'
import AlunoForm from './AlunoForm.jsx'

export default function Alunos() {
  const dados = useColecoes(['alunos', 'disciplinas', 'turmas', 'matriculas'])
  const notificar = useToast()
  const [busca, setBusca] = useState('')
  const [curso, setCurso] = useState('')
  const [emEdicao, setEmEdicao] = useState(null) // null = fechado · 'novo' · objeto do aluno
  const [excluindo, setExcluindo] = useState(null)
  const [processando, setProcessando] = useState(false)

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />

  const visiveis = dados.alunos
    .filter((a) => contemTexto(`${a.nome} ${a.matricula} ${a.email}`, busca) && (!curso || a.curso === curso))
    .sort((a, b) => a.nome.localeCompare(b.nome))

  async function salvar(aluno) {
    if (aluno.id) await api.atualizar('alunos', aluno.id, aluno)
    else await api.criar('alunos', aluno)
    notificar(aluno.id ? 'Dados do aluno atualizados.' : 'Aluno cadastrado.')
    setEmEdicao(null)
    dados.recarregar()
  }

  async function excluir() {
    setProcessando(true)
    try {
      await api.remover('alunos', excluindo.id)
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
      <CabecalhoPagina titulo="Alunos" subtitulo="Cadastro de alunos e histórico de disciplinas concluídas." icone="people">
        <button type="button" className="btn btn-primary" onClick={() => setEmEdicao('novo')}>
          <i className="bi bi-plus-lg me-1" aria-hidden="true" />
          Novo aluno
        </button>
      </CabecalhoPagina>

      <div className="card">
        <div className="card-header row g-2 mx-0">
          <div className="col-md-8 ps-0">
            <input className="form-control" placeholder="Buscar por nome, matrícula ou e-mail..." aria-label="Buscar aluno" value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
          <div className="col-md-4 pe-0">
            <select className="form-select" aria-label="Filtrar por curso" value={curso} onChange={(e) => setCurso(e.target.value)}>
              <option value="">Todos os cursos</option>
              {CURSOS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        {visiveis.length === 0 ? (
          <EstadoVazio icone="search" titulo="Nenhum aluno encontrado." />
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Matrícula</th>
                  <th>Nome</th>
                  <th>Curso</th>
                  <th className="text-center">Concluídas</th>
                  <th className="text-center">Matrículas (créditos)</th>
                  <th className="text-end">Ações</th>
                </tr>
              </thead>
              <tbody>
                {visiveis.map((a) => {
                  const turmas = dados.matriculas.filter((m) => m.alunoId === a.id).length
                  const creditos = creditosDoAluno(a.id, dados)
                  return (
                    <tr key={a.id}>
                      <td className="font-monospace">{a.matricula}</td>
                      <td>
                        {a.nome}
                        <div className="small text-body-secondary">{a.email}</div>
                      </td>
                      <td>{a.curso}</td>
                      <td className="text-center">{a.concluidas.length}</td>
                      <td className="text-center">
                        {turmas} <span className="text-body-secondary small">({creditos}/{LIMITE_CREDITOS_ALUNO})</span>
                      </td>
                      <td className="text-end text-nowrap">
                        <button type="button" className="btn btn-sm btn-outline-secondary me-1" title="Editar" onClick={() => setEmEdicao(a)}>
                          <i className="bi bi-pencil" aria-hidden="true" />
                          <span className="visually-hidden">Editar</span>
                        </button>
                        <button type="button" className="btn btn-sm btn-outline-danger" title="Excluir" onClick={() => setExcluindo(a)}>
                          <i className="bi bi-trash" aria-hidden="true" />
                          <span className="visually-hidden">Excluir</span>
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {emEdicao && (
        <Modal titulo={emEdicao === 'novo' ? 'Novo aluno' : `Editar ${emEdicao.nome}`} aoFechar={() => setEmEdicao(null)} tamanho="lg">
          <AlunoForm inicial={emEdicao === 'novo' ? null : emEdicao} dados={dados} aoSalvar={salvar} aoCancelar={() => setEmEdicao(null)} />
        </Modal>
      )}

      {excluindo && (
        <ConfirmarModal titulo="Excluir aluno?" textoConfirmar="Excluir" processando={processando} aoConfirmar={excluir} aoCancelar={() => setExcluindo(null)}>
          <strong>{excluindo.nome}</strong> e suas solicitações serão removidos. Alunos com matrículas ativas não podem ser excluídos.
        </ConfirmarModal>
      )}
    </>
  )
}
