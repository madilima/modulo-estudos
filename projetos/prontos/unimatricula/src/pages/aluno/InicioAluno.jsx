import { Link } from 'react-router'
import { LIMITE_CREDITOS_ALUNO, SEMESTRE_ATUAL, creditosDoAluno, solicitacaoPendente } from '../../../shared/regras.js'
import GradeHorarios from '../../components/GradeHorarios.jsx'
import { BarraProgresso, Carregando, CartaoResumo, MensagemErro } from '../../components/Interface.jsx'
import { useDadosDoAluno } from '../../hooks/useDadosDoAluno.js'
import { primeiroNome } from '../../utils/formatos.js'
import { montarTurmas } from '../../utils/turmas.js'

export default function InicioAluno() {
  const dados = useDadosDoAluno(['turmas', 'disciplinas', 'professores', 'matriculas', 'solicitacoes'])

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />
  if (!dados.aluno) return <MensagemErro mensagem="Seu cadastro não foi encontrado. Saia e entre novamente." />

  const { aluno, disciplinas, matriculas, solicitacoes } = dados
  const idsMinhasTurmas = matriculas.filter((m) => m.alunoId === aluno.id).map((m) => m.turmaId)
  const minhasTurmas = montarTurmas(dados.turmas.filter((t) => idsMinhasTurmas.includes(t.id)), dados)
  const creditos = creditosDoAluno(aluno.id, dados)
  const pendentes = solicitacoes.filter((s) => s.alunoId === aluno.id && solicitacaoPendente(s))

  const concluidas = disciplinas.filter((d) => aluno.concluidas.includes(d.id))
  const creditosConcluidos = concluidas.reduce((soma, d) => soma + d.creditos, 0)
  // Disciplinas que o aluno já pode cursar: não concluídas, ainda não escolhidas e com todos os pré-requisitos cumpridos
  const liberadas = disciplinas.filter(
    (d) =>
      !aluno.concluidas.includes(d.id) &&
      !minhasTurmas.some((t) => t.disciplinaId === d.id) &&
      d.preRequisitos.every((id) => aluno.concluidas.includes(id)),
  )

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h1 className="h3 mb-1">Olá, {primeiroNome(aluno.nome)}!</h1>
          <p className="text-body-secondary mb-0">
            {aluno.curso} · Matrícula {aluno.matricula} · Período {SEMESTRE_ATUAL}
          </p>
        </div>
        <Link to="/aluno/matricula" className="btn btn-primary">
          <i className="bi bi-plus-circle me-1" aria-hidden="true" />
          Escolher turmas
        </Link>
      </div>

      {minhasTurmas.length === 0 && (
        <div className="alert alert-info d-flex align-items-center gap-2">
          <i className="bi bi-megaphone fs-5" aria-hidden="true" />
          <span>
            O período de matrícula {SEMESTRE_ATUAL} está aberto e você ainda não escolheu nenhuma turma. <Link to="/aluno/matricula">Fazer matrícula agora</Link>.
          </span>
        </div>
      )}

      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-xl-3">
          <div className="card h-100">
            <div className="card-body">
              <BarraProgresso valor={creditos} maximo={LIMITE_CREDITOS_ALUNO} rotulo="Créditos no semestre" />
              <div className="small text-body-secondary mt-2">Limite de {LIMITE_CREDITOS_ALUNO} créditos por semestre</div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-xl-3">
          <CartaoResumo titulo="Turmas matriculadas" valor={minhasTurmas.length} icone="journal-check" cor="success" />
        </div>
        <div className="col-sm-6 col-xl-3">
          <CartaoResumo titulo="Disciplinas concluídas" valor={concluidas.length} icone="trophy" cor="info" detalhe={`${creditosConcluidos} créditos`} />
        </div>
        <div className="col-sm-6 col-xl-3">
          <CartaoResumo titulo="Solicitações em andamento" valor={pendentes.length} icone="chat-left-text" cor="warning" />
        </div>
      </div>

      <section className="card mb-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h2 className="h6 mb-0">Minha semana</h2>
          <Link to="/aluno/matriculas" className="small">
            Gerenciar matrículas
          </Link>
        </div>
        <div className="card-body p-0 p-md-2">
          <GradeHorarios turmas={minhasTurmas} />
        </div>
      </section>

      <div className="row g-4">
        <div className="col-lg-6">
          <section className="card h-100">
            <div className="card-header">
              <h2 className="h6 mb-0">Histórico (disciplinas concluídas)</h2>
            </div>
            <ul className="list-group list-group-flush">
              {concluidas.map((d) => (
                <li key={d.id} className="list-group-item d-flex justify-content-between">
                  <span>
                    <strong>{d.codigo}</strong> · {d.nome}
                  </span>
                  <span className="text-body-secondary small">{d.creditos} créd.</span>
                </li>
              ))}
              {concluidas.length === 0 && <li className="list-group-item text-body-secondary">Nenhuma disciplina concluída ainda.</li>}
            </ul>
          </section>
        </div>
        <div className="col-lg-6">
          <section className="card h-100">
            <div className="card-header">
              <h2 className="h6 mb-0">Liberadas para você cursar</h2>
            </div>
            <div className="card-body">
              <p className="small text-body-secondary">Disciplinas cujos pré-requisitos você já cumpriu:</p>
              <div className="d-flex flex-wrap gap-2">
                {liberadas.map((d) => (
                  <span key={d.id} className="badge bg-success-subtle text-success-emphasis border border-success-subtle fw-normal">
                    <strong>{d.codigo}</strong> · {d.nome}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}
