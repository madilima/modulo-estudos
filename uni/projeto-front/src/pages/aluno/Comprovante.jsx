import { Link } from 'react-router'
import { SEMESTRE_ATUAL, descreverHorario } from '../../../shared/regras.js'
import { Carregando, MensagemErro } from '../../components/Interface.jsx'
import { useDadosDoAluno } from '../../hooks/useDadosDoAluno.js'
import { formatarDataHora } from '../../utils/formatos.js'
import { montarTurmas } from '../../utils/turmas.js'

/** Código curto que muda sempre que as turmas do aluno mudam (simula uma autenticação do documento). */
function codigoDeVerificacao(texto) {
  let hash = 0
  for (const caractere of texto) hash = (hash * 31 + caractere.charCodeAt(0)) >>> 0
  return hash.toString(36).toUpperCase().padStart(7, '0').replace(/(.{4})/, '$1-')
}

export default function Comprovante() {
  const dados = useDadosDoAluno(['turmas', 'disciplinas', 'professores', 'matriculas'])

  if (dados.carregando) return <Carregando />
  if (dados.erro) return <MensagemErro mensagem={dados.erro} aoTentarNovamente={dados.recarregar} />
  if (!dados.aluno) return <MensagemErro mensagem="Seu cadastro não foi encontrado. Saia e entre novamente." />

  const { aluno } = dados
  const ids = dados.matriculas.filter((m) => m.alunoId === aluno.id).map((m) => m.turmaId)
  const turmas = montarTurmas(dados.turmas.filter((t) => ids.includes(t.id)), dados)
  const totalCreditos = turmas.reduce((soma, t) => soma + t.disciplina.creditos, 0)
  const emitidoEm = new Date().toISOString()
  const codigo = codigoDeVerificacao(`${aluno.matricula}|${SEMESTRE_ATUAL}|${ids.sort((a, b) => a - b).join(',')}`)

  return (
    <>
      <div className="d-flex justify-content-between mb-3 d-print-none">
        <Link to="/aluno/matriculas" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-1" aria-hidden="true" />
          Voltar
        </Link>
        <button type="button" className="btn btn-primary" onClick={() => window.print()} disabled={turmas.length === 0}>
          <i className="bi bi-printer me-1" aria-hidden="true" />
          Imprimir / salvar PDF
        </button>
      </div>

      {/* O documento fica sempre claro, como uma folha de papel */}
      <article className="card mx-auto shadow" style={{ maxWidth: 820 }} data-bs-theme="light">
        <div className="card-body p-4 p-md-5">
          <header className="d-flex align-items-center gap-3 border-bottom pb-3 mb-4">
            <i className="bi bi-mortarboard-fill fs-1 text-primary" aria-hidden="true" />
            <div>
              <div className="fw-bold fs-5">UniMatrícula · Universidade</div>
              <div className="small text-body-secondary">Secretaria Acadêmica</div>
            </div>
          </header>

          <h1 className="h4 text-center mb-4">Comprovante de matrícula · {SEMESTRE_ATUAL}</h1>

          {turmas.length === 0 ? (
            <p className="text-center text-body-secondary">Você não possui matrículas neste semestre, então não há comprovante para emitir.</p>
          ) : (
            <>
              <p>
                Declaramos que <strong>{aluno.nome}</strong>, matrícula <strong>{aluno.matricula}</strong>, do curso de <strong>{aluno.curso}</strong>, está
                regularmente matriculado(a) no semestre {SEMESTRE_ATUAL} nas seguintes disciplinas:
              </p>
              <div className="table-responsive">
                <table className="table table-sm table-bordered">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Disciplina</th>
                      <th>Horário</th>
                      <th>Sala</th>
                      <th>Professor(a)</th>
                      <th className="text-center">Créd.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {turmas.map((t) => (
                      <tr key={t.id}>
                        <td>{t.disciplina.codigo}</td>
                        <td>{t.disciplina.nome}</td>
                        <td>{t.horarios.map((h) => `${h} (${descreverHorario(h)})`).join('; ')}</td>
                        <td>{t.sala}</td>
                        <td>{t.professor.nome}</td>
                        <td className="text-center">{t.disciplina.creditos}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <th colSpan={5} className="text-end">
                        Total de créditos
                      </th>
                      <th className="text-center">{totalCreditos}</th>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <footer className="d-flex flex-wrap justify-content-between gap-2 small text-body-secondary mt-4">
                <span>Emitido em {formatarDataHora(emitidoEm)}</span>
                <span>
                  Código de verificação: <strong className="font-monospace">{codigo}</strong>
                </span>
              </footer>
            </>
          )}
        </div>
      </article>
    </>
  )
}
