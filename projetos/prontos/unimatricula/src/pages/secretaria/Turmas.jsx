import { useState } from 'react'
import { Link } from 'react-router'
import { DIAS, TURNOS } from '../../../shared/regras.js'
import {
  BadgeHorario,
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
import { contemTexto } from '../../utils/formatos.js'
import { montarTurmas } from '../../utils/turmas.js'

const FILTROS_INICIAIS = { busca: '', professorId: '', dia: '', turno: '', somenteComVagas: false }

export default function Turmas() {
  const dados = useColecoes(['turmas', 'disciplinas', 'professores', 'matriculas'])
  const notificar = useToast()
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
  const [excluindo, setExcluindo] = useState(null)
  const [processando, setProcessando] = useState(false)

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />

  const todas = montarTurmas(dados.turmas, dados)
  const visiveis = todas.filter(
    (t) =>
      (contemTexto(`${t.disciplina.codigo} ${t.disciplina.nome} ${t.professor.nome} ${t.sala}`, filtros.busca)) &&
      (!filtros.professorId || t.professorId === Number(filtros.professorId)) &&
      (!filtros.dia || t.horarios.some((h) => h[0] === filtros.dia)) &&
      (!filtros.turno || t.horarios.some((h) => h[1] === filtros.turno)) &&
      (!filtros.somenteComVagas || t.vagasRestantes > 0),
  )

  function alterarFiltro(evento) {
    const { name, value, type, checked } = evento.target
    setFiltros((atuais) => ({ ...atuais, [name]: type === 'checkbox' ? checked : value }))
  }

  async function excluir() {
    setProcessando(true)
    try {
      await api.remover('turmas', excluindo.id)
      notificar(`Turma #${excluindo.id} excluída.`)
      dados.recarregar()
    } catch (erro) {
      notificar(erro.message, 'danger')
    } finally {
      setProcessando(false)
      setExcluindo(null)
    }
  }

  return (
    <>
      <CabecalhoPagina titulo="Turmas ofertadas" subtitulo="Cada turma reúne uma disciplina, um professor, um horário e os alunos matriculados." icone="collection">
        <Link to="/secretaria/turmas/nova" className="btn btn-primary">
          <i className="bi bi-plus-lg me-1" aria-hidden="true" />
          Nova turma
        </Link>
      </CabecalhoPagina>

      <div className="card mb-3">
        <div className="card-body row g-2 align-items-end">
          <div className="col-md-3">
            <label className="form-label small" htmlFor="busca">
              Buscar
            </label>
            <input id="busca" name="busca" className="form-control" placeholder="Disciplina, professor ou sala" value={filtros.busca} onChange={alterarFiltro} />
          </div>
          <div className="col-md-3">
            <label className="form-label small" htmlFor="professorId">
              Professor
            </label>
            <select id="professorId" name="professorId" className="form-select" value={filtros.professorId} onChange={alterarFiltro}>
              <option value="">Todos</option>
              {dados.professores.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nome}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label small" htmlFor="dia">
              Dia
            </label>
            <select id="dia" name="dia" className="form-select" value={filtros.dia} onChange={alterarFiltro}>
              <option value="">Todos</option>
              {Object.entries(DIAS).map(([codigo, nome]) => (
                <option key={codigo} value={codigo}>
                  {nome}
                </option>
              ))}
            </select>
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label small" htmlFor="turno">
              Turno
            </label>
            <select id="turno" name="turno" className="form-select" value={filtros.turno} onChange={alterarFiltro}>
              <option value="">Todos</option>
              {Object.entries(TURNOS).map(([codigo, nome]) => (
                <option key={codigo} value={codigo}>
                  {nome}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-2">
            <div className="form-check mb-2">
              <input id="somenteComVagas" name="somenteComVagas" type="checkbox" className="form-check-input" checked={filtros.somenteComVagas} onChange={alterarFiltro} />
              <label className="form-check-label small" htmlFor="somenteComVagas">
                Com vagas
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header small text-body-secondary d-flex justify-content-between">
          <span>
            Mostrando {visiveis.length} de {todas.length} turmas
          </span>
          {visiveis.length !== todas.length && (
            <button type="button" className="btn btn-link btn-sm p-0" onClick={() => setFiltros(FILTROS_INICIAIS)}>
              Limpar filtros
            </button>
          )}
        </div>
        {visiveis.length === 0 ? (
          <EstadoVazio icone="search" titulo="Nenhuma turma encontrada com esses filtros." />
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Disciplina</th>
                  <th>Professor</th>
                  <th>Horário</th>
                  <th>Sala</th>
                  <th style={{ minWidth: 140 }}>Vagas</th>
                  <th className="text-end">Ações</th>
                </tr>
              </thead>
              <tbody>
                {visiveis.map((turma) => (
                  <tr key={turma.id}>
                    <td className="text-body-secondary">{turma.id}</td>
                    <td>
                      <div className="fw-semibold">{turma.disciplina.codigo}</div>
                      <small className="text-body-secondary">
                        {turma.disciplina.nome} · {turma.disciplina.creditos} créd.
                      </small>
                    </td>
                    <td>{turma.professor.nome}</td>
                    <td>
                      <div className="d-flex flex-wrap gap-1">
                        {turma.horarios.map((h) => (
                          <BadgeHorario key={h} codigo={h} />
                        ))}
                      </div>
                    </td>
                    <td>{turma.sala}</td>
                    <td>
                      <BarraProgresso valor={turma.matriculados} maximo={turma.vagas} rotulo={turma.vagasRestantes > 0 ? `${turma.vagasRestantes} livres` : 'Lotada'} />
                    </td>
                    <td className="text-end text-nowrap">
                      <Link to={`/secretaria/turmas/${turma.id}`} className="btn btn-sm btn-outline-primary me-1" title="Ver alunos">
                        <i className="bi bi-people" aria-hidden="true" />
                        <span className="visually-hidden">Ver alunos</span>
                      </Link>
                      <Link to={`/secretaria/turmas/${turma.id}/editar`} className="btn btn-sm btn-outline-secondary me-1" title="Editar">
                        <i className="bi bi-pencil" aria-hidden="true" />
                        <span className="visually-hidden">Editar</span>
                      </Link>
                      <button type="button" className="btn btn-sm btn-outline-danger" title="Excluir" onClick={() => setExcluindo(turma)}>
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

      {excluindo && (
        <ConfirmarModal titulo="Excluir turma?" textoConfirmar="Excluir" processando={processando} aoConfirmar={excluir} aoCancelar={() => setExcluindo(null)}>
          A turma <strong>#{excluindo.id}</strong> de <strong>{excluindo.disciplina.nome}</strong> será removida da oferta.
          {excluindo.matriculados > 0 && (
            <div className="alert alert-warning mt-3 mb-0 small">
              Ela tem {excluindo.matriculados} aluno(s) matriculado(s). A API só permite excluir turmas vazias.
            </div>
          )}
        </ConfirmarModal>
      )}
    </>
  )
}
