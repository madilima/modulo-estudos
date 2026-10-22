import { useState } from 'react'
import { Link } from 'react-router'
import {
  DIAS,
  LIMITE_CREDITOS_ALUNO,
  TURNOS,
  creditosDoAluno,
  descreverHorario,
  problemasMatricula,
  solicitacaoPendente,
} from '../../../shared/regras.js'
import GradeHorarios from '../../components/GradeHorarios.jsx'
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
import { useDadosDoAluno } from '../../hooks/useDadosDoAluno.js'
import { api } from '../../services/api.js'
import { contemTexto } from '../../utils/formatos.js'
import { montarTurmas } from '../../utils/turmas.js'

const FILTROS_INICIAIS = { busca: '', dia: '', turno: '', mostrar: 'todas', ocultarConcluidas: true }

// Ordem dos cartões: primeiro o que dá para escolher, depois o que já escolheu, por fim o indisponível
const ordem = (oferta) => (oferta.disponivel ? 0 : oferta.matriculado ? 1 : 2)

export default function Ofertas() {
  const dados = useDadosDoAluno(['turmas', 'disciplinas', 'professores', 'matriculas', 'solicitacoes'])
  const notificar = useToast()
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS)
  const [mostrarGrade, setMostrarGrade] = useState(false)
  const [confirmando, setConfirmando] = useState(null)
  const [processando, setProcessando] = useState(false)

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />
  if (!dados.aluno) return <MensagemErro mensagem="Seu cadastro não foi encontrado. Saia e entre novamente." />

  const { aluno, disciplinas, solicitacoes } = dados
  const creditos = creditosDoAluno(aluno.id, dados)

  // Para cada turma, as mesmas regras que a API vai conferir quando o aluno clicar em "Matricular-se"
  const ofertas = montarTurmas(dados.turmas, dados).map((turma) => {
    const problemas = problemasMatricula(aluno.id, turma.id, dados)
    return {
      ...turma,
      problemas,
      matriculado: problemas.some((p) => p.tipo === 'matriculado'),
      concluida: problemas.some((p) => p.tipo === 'concluida'),
      disponivel: problemas.length === 0,
    }
  })
  const minhasTurmas = ofertas.filter((o) => o.matriculado)
  const quantidadeDisponiveis = ofertas.filter((o) => o.disponivel).length

  const visiveis = ofertas
    .filter(
      (o) =>
        contemTexto(`${o.disciplina.codigo} ${o.disciplina.nome} ${o.professor.nome}`, filtros.busca) &&
        (!filtros.dia || o.horarios.some((h) => h[0] === filtros.dia)) &&
        (!filtros.turno || o.horarios.some((h) => h[1] === filtros.turno)) &&
        (filtros.mostrar === 'todas' || (filtros.mostrar === 'disponiveis' ? o.disponivel : !o.disponivel && !o.matriculado)) &&
        !(filtros.ocultarConcluidas && o.concluida),
    )
    .sort((a, b) => ordem(a) - ordem(b))

  function alterarFiltro(evento) {
    const { name, value, type, checked } = evento.target
    setFiltros((atuais) => ({ ...atuais, [name]: type === 'checkbox' ? checked : value }))
  }

  function temPedidoEmAndamento(turmaId, tipo) {
    return solicitacoes.some((s) => s.alunoId === aluno.id && s.turmaId === turmaId && s.tipo === tipo && solicitacaoPendente(s))
  }

  async function matricular() {
    setProcessando(true)
    try {
      await api.criar('matriculas', { alunoId: aluno.id, turmaId: confirmando.id })
      notificar(`Matrícula confirmada em ${confirmando.disciplina.codigo} · ${confirmando.disciplina.nome}!`)
    } catch (erro) {
      // Ex.: a última vaga foi ocupada por outro aluno enquanto esta tela estava aberta
      notificar(erro.message, 'danger')
    } finally {
      setProcessando(false)
      setConfirmando(null)
      dados.recarregar()
    }
  }

  return (
    <>
      <CabecalhoPagina titulo="Fazer matrícula" subtitulo="Escolha as turmas do próximo semestre. O sistema confere pré-requisitos, vagas, choques de horário e o limite de créditos." icone="plus-circle" />

      <div className="card mb-3">
        <div className="card-body row g-3 align-items-center">
          <div className="col-md-5">
            <BarraProgresso valor={creditos} maximo={LIMITE_CREDITOS_ALUNO} rotulo="Seus créditos no semestre" />
          </div>
          <div className="col-md-4 small text-body-secondary">
            <i className="bi bi-check2-circle text-success me-1" aria-hidden="true" />
            {quantidadeDisponiveis} turma(s) disponível(is) para você · {minhasTurmas.length} escolhida(s)
          </div>
          <div className="col-md-3 text-md-end">
            <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setMostrarGrade(!mostrarGrade)} aria-expanded={mostrarGrade}>
              <i className={`bi bi-${mostrarGrade ? 'eye-slash' : 'calendar3-week'} me-1`} aria-hidden="true" />
              {mostrarGrade ? 'Esconder minha grade' : 'Ver minha grade'}
            </button>
          </div>
        </div>
        {mostrarGrade && (
          <div className="card-body border-top p-0 p-md-2">
            <GradeHorarios turmas={minhasTurmas} />
          </div>
        )}
      </div>

      <div className="card mb-3">
        <div className="card-body row g-2 align-items-end">
          <div className="col-md-4">
            <label htmlFor="busca" className="form-label small">
              Buscar
            </label>
            <input id="busca" name="busca" className="form-control" placeholder="Disciplina ou professor" value={filtros.busca} onChange={alterarFiltro} />
          </div>
          <div className="col-6 col-md-2">
            <label htmlFor="dia" className="form-label small">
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
            <label htmlFor="turno" className="form-label small">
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
            <label htmlFor="mostrar" className="form-label small">
              Mostrar
            </label>
            <select id="mostrar" name="mostrar" className="form-select" value={filtros.mostrar} onChange={alterarFiltro}>
              <option value="todas">Todas</option>
              <option value="disponiveis">Disponíveis</option>
              <option value="indisponiveis">Indisponíveis</option>
            </select>
          </div>
          <div className="col-md-2">
            <div className="form-check mb-2">
              <input id="ocultarConcluidas" name="ocultarConcluidas" type="checkbox" className="form-check-input" checked={filtros.ocultarConcluidas} onChange={alterarFiltro} />
              <label htmlFor="ocultarConcluidas" className="form-check-label small">
                Ocultar concluídas
              </label>
            </div>
          </div>
        </div>
      </div>

      {visiveis.length === 0 ? (
        <div className="card">
          <EstadoVazio icone="search" titulo="Nenhuma turma encontrada com esses filtros." />
        </div>
      ) : (
        <div className="row g-3">
          {visiveis.map((oferta) => (
            <div className="col-md-6 col-xl-4" key={oferta.id}>
              <CartaoOferta
                oferta={oferta}
                aluno={aluno}
                disciplinas={disciplinas}
                aoMatricular={() => setConfirmando(oferta)}
                temPedidoEmAndamento={temPedidoEmAndamento}
              />
            </div>
          ))}
        </div>
      )}

      {confirmando && (
        <ConfirmarModal
          titulo="Confirmar matrícula"
          textoConfirmar="Confirmar matrícula"
          variante="primary"
          processando={processando}
          aoConfirmar={matricular}
          aoCancelar={() => setConfirmando(null)}
        >
          <p>
            Você será matriculado(a) em <strong>{confirmando.disciplina.codigo} · {confirmando.disciplina.nome}</strong> (turma #{confirmando.id}).
          </p>
          <ul className="small mb-3">
            <li>Horário: {confirmando.horarios.map(descreverHorario).join('; ')}</li>
            <li>Professor(a): {confirmando.professor.nome}</li>
            <li>Sala: {confirmando.sala}</li>
          </ul>
          <p className="small mb-0">
            Seus créditos passarão de <strong>{creditos}</strong> para <strong>{creditos + confirmando.disciplina.creditos}</strong> (limite: {LIMITE_CREDITOS_ALUNO}).
          </p>
        </ConfirmarModal>
      )}
    </>
  )
}

function CartaoOferta({ oferta, aluno, disciplinas, aoMatricular, temPedidoEmAndamento }) {
  const { disciplina, problemas } = oferta
  const tipos = problemas.map((p) => p.tipo)
  const soFaltaPreRequisito = tipos.length > 0 && tipos.every((t) => t === 'pre-requisito')
  const soEstaLotada = tipos.length > 0 && tipos.every((t) => t === 'lotada')

  return (
    <article className={`card h-100 ${oferta.matriculado ? 'border-success border-2' : ''} ${!oferta.disponivel && !oferta.matriculado ? 'opacity-75' : ''}`}>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <span className="badge text-bg-primary">{disciplina.codigo}</span>
          <small className="text-body-secondary">
            {disciplina.creditos} créditos · turma #{oferta.id}
          </small>
        </div>
        <h2 className="h6 mb-1">{disciplina.nome}</h2>
        <div className="small text-body-secondary mb-2">
          <i className="bi bi-person me-1" aria-hidden="true" />
          {oferta.professor.nome} · <i className="bi bi-geo-alt me-1" aria-hidden="true" />
          Sala {oferta.sala}
        </div>
        <div className="d-flex flex-wrap gap-1 mb-2">
          {oferta.horarios.map((h) => (
            <BadgeHorario key={h} codigo={h} />
          ))}
        </div>

        {disciplina.preRequisitos.length > 0 && (
          <div className="small mb-2">
            Pré-requisitos:{' '}
            {disciplina.preRequisitos.map((id) => {
              const cumprido = aluno.concluidas.includes(id)
              return (
                <span key={id} className={`me-2 ${cumprido ? 'text-success' : 'text-danger'}`}>
                  <i className={`bi bi-${cumprido ? 'check-circle' : 'x-circle'} me-1`} aria-hidden="true" />
                  {disciplinas.find((d) => d.id === id)?.codigo}
                </span>
              )
            })}
          </div>
        )}

        <BarraProgresso valor={oferta.matriculados} maximo={oferta.vagas} rotulo={oferta.vagasRestantes > 0 ? `${oferta.vagasRestantes} vaga(s) livre(s)` : 'Sem vagas'} />

        <div className="mt-auto pt-3">
          {oferta.matriculado ? (
            <div className="text-success fw-semibold small">
              <i className="bi bi-check-circle-fill me-1" aria-hidden="true" />
              Você está nesta turma · <Link to="/aluno/matriculas">gerenciar</Link>
            </div>
          ) : oferta.disponivel ? (
            <button type="button" className="btn btn-primary w-100" onClick={aoMatricular}>
              <i className="bi bi-plus-lg me-1" aria-hidden="true" />
              Matricular-se
            </button>
          ) : (
            <>
              <ul className="list-unstyled small text-danger mb-2">
                {problemas.map((p) => (
                  <li key={p.mensagem}>
                    <i className="bi bi-slash-circle me-1" aria-hidden="true" />
                    {p.mensagem}
                  </li>
                ))}
              </ul>
              {soFaltaPreRequisito && (
                <BotaoSolicitar turmaId={oferta.id} tipo="Quebra de pré-requisito" pendente={temPedidoEmAndamento(oferta.id, 'Quebra de pré-requisito')} />
              )}
              {soEstaLotada && <BotaoSolicitar turmaId={oferta.id} tipo="Aumento de vagas" pendente={temPedidoEmAndamento(oferta.id, 'Aumento de vagas')} />}
            </>
          )}
        </div>
      </div>
    </article>
  )
}

function BotaoSolicitar({ turmaId, tipo, pendente }) {
  if (pendente) {
    return (
      <span className="badge text-bg-warning w-100 py-2">
        <i className="bi bi-hourglass-split me-1" aria-hidden="true" />
        {tipo}: pedido em análise
      </span>
    )
  }
  const busca = new URLSearchParams({ tipo, turma: turmaId })
  return (
    <Link to={`/aluno/solicitacoes?${busca}`} className="btn btn-sm btn-outline-primary w-100">
      <i className="bi bi-send me-1" aria-hidden="true" />
      Pedir {tipo.toLowerCase()}
    </Link>
  )
}
