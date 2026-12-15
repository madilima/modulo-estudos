import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { SEMESTRE_ATUAL } from '../../shared/regras.js'
import { MensagemErro } from '../components/Interface.jsx'
import { inicioDoPerfil, useAuth } from '../contexts/AuthContext.jsx'
import { useColecoes } from '../hooks/useColecoes.js'

export default function Login() {
  const { usuario, entrar } = useAuth()
  const navigate = useNavigate()
  const { alunos, carregando, erro, recarregar } = useColecoes(['alunos'])
  const [alunoId, setAlunoId] = useState('')

  // Quem já entrou vai direto para a sua área
  if (usuario) return <Navigate to={inicioDoPerfil(usuario)} replace />

  function entrarComoSecretaria() {
    entrar({ perfil: 'secretaria', nome: 'Secretaria Acadêmica' })
    navigate('/secretaria')
  }

  function entrarComoAluno(evento) {
    evento.preventDefault()
    const aluno = alunos.find((a) => a.id === Number(alunoId))
    if (!aluno) return
    entrar({ perfil: 'aluno', id: aluno.id, nome: aluno.nome })
    navigate('/aluno')
  }

  return (
    <div className="login-fundo d-flex align-items-center py-5" data-bs-theme="light">
      <div className="container" style={{ maxWidth: 960 }}>
        <header className="text-center text-white mb-5">
          <i className="bi bi-mortarboard-fill display-3" aria-hidden="true" />
          <h1 className="display-6 fw-bold mt-2">UniMatrícula</h1>
          <p className="lead mb-0 opacity-75">Sistema de matrícula e atendimento ao aluno · Período {SEMESTRE_ATUAL}</p>
        </header>

        {erro && <MensagemErro mensagem={erro} aoTentarNovamente={recarregar} />}

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card h-100 shadow login-cartao">
              <div className="card-body p-4 d-flex flex-column">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="icone-resumo bg-dark text-white">
                    <i className="bi bi-building" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="h5 mb-0">Secretaria acadêmica</h2>
                    <small className="text-body-secondary">Visão da instituição</small>
                  </div>
                </div>
                <ul className="small text-body-secondary flex-grow-1">
                  <li>Ofertar turmas com horário, sala e professor</li>
                  <li>Controlar pré-requisitos e carga docente</li>
                  <li>Acompanhar matrículas e responder solicitações</li>
                </ul>
                <button type="button" className="btn btn-dark w-100" onClick={entrarComoSecretaria}>
                  Entrar como secretaria <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <form className="card h-100 shadow login-cartao" onSubmit={entrarComoAluno}>
              <div className="card-body p-4 d-flex flex-column">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="icone-resumo bg-primary text-white">
                    <i className="bi bi-person-workspace" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="h5 mb-0">Portal do aluno</h2>
                    <small className="text-body-secondary">Visão do estudante</small>
                  </div>
                </div>
                <ul className="small text-body-secondary">
                  <li>Escolher turmas e montar a grade da semana</li>
                  <li>Emitir comprovante de matrícula</li>
                  <li>Abrir e acompanhar solicitações</li>
                </ul>
                <label htmlFor="aluno" className="form-label small fw-semibold mt-auto">
                  Quem é você?
                </label>
                <select id="aluno" className="form-select mb-3" value={alunoId} onChange={(e) => setAlunoId(e.target.value)} disabled={carregando}>
                  <option value="">{carregando ? 'Carregando alunos...' : 'Selecione um aluno'}</option>
                  {alunos.map((aluno) => (
                    <option key={aluno.id} value={aluno.id}>
                      {aluno.nome} — {aluno.matricula}
                    </option>
                  ))}
                </select>
                <button type="submit" className="btn btn-primary w-100" disabled={!alunoId}>
                  Entrar como aluno <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <p className="text-center text-white-50 small mt-4 mb-0">
          <i className="bi bi-info-circle me-1" aria-hidden="true" />
          Protótipo acadêmico: o acesso é simulado e não pede senha.
        </p>
      </div>
    </div>
  )
}
