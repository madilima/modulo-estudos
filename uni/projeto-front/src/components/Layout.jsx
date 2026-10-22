import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { SEMESTRE_ATUAL } from '../../shared/regras.js'
import { inicioDoPerfil, useAuth } from '../contexts/AuthContext.jsx'

const MENUS = {
  secretaria: [
    { para: '/secretaria', rotulo: 'Painel', icone: 'speedometer2', exato: true },
    { para: '/secretaria/turmas', rotulo: 'Turmas', icone: 'collection' },
    { para: '/secretaria/grade', rotulo: 'Grade', icone: 'calendar3-week' },
    { para: '/secretaria/disciplinas', rotulo: 'Disciplinas', icone: 'book' },
    { para: '/secretaria/professores', rotulo: 'Professores', icone: 'person-badge' },
    { para: '/secretaria/alunos', rotulo: 'Alunos', icone: 'people' },
    { para: '/secretaria/solicitacoes', rotulo: 'Solicitações', icone: 'chat-left-text' },
  ],
  aluno: [
    { para: '/aluno', rotulo: 'Início', icone: 'house', exato: true },
    { para: '/aluno/matricula', rotulo: 'Fazer matrícula', icone: 'plus-circle' },
    { para: '/aluno/matriculas', rotulo: 'Minhas matrículas', icone: 'journal-check' },
    { para: '/aluno/solicitacoes', rotulo: 'Solicitações', icone: 'chat-left-text' },
  ],
}

export default function Layout({ tema, aoAlternarTema }) {
  const { usuario, sair } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [menuAberto, setMenuAberto] = useState(false)
  const ehSecretaria = usuario.perfil === 'secretaria'

  // Ao trocar de página, volta para o topo (como acontece num site tradicional)
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  function encerrarSessao() {
    sair()
    navigate('/')
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className={`navbar navbar-expand-xl d-print-none ${ehSecretaria ? 'bg-dark' : 'bg-primary'}`} data-bs-theme="dark">
        <div className="container-xl">
          <Link className="navbar-brand d-flex align-items-center gap-2" to={inicioDoPerfil(usuario)}>
            <i className="bi bi-mortarboard-fill" aria-hidden="true" />
            UniMatrícula
            <span className="badge text-bg-light fw-normal small">{ehSecretaria ? 'Secretaria' : 'Aluno'}</span>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            aria-controls="menu-principal"
            aria-expanded={menuAberto}
            aria-label="Abrir menu"
            onClick={() => setMenuAberto(!menuAberto)}
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div id="menu-principal" className={`collapse navbar-collapse ${menuAberto ? 'show' : ''}`}>
            <ul className="navbar-nav me-auto">
              {MENUS[usuario.perfil].map((item) => (
                <li className="nav-item" key={item.para}>
                  <NavLink className="nav-link" to={item.para} end={item.exato} onClick={() => setMenuAberto(false)}>
                    <i className={`bi bi-${item.icone} me-1`} aria-hidden="true" />
                    {item.rotulo}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="d-flex align-items-center gap-2 pb-2 pb-xl-0">
              <span className="navbar-text small me-1 text-nowrap" title={usuario.nome}>
                <i className="bi bi-person-circle me-1" aria-hidden="true" />
                {/* Em telas médias o menu ocupa a largura toda: ali só o ícone aparece */}
                <span className="d-xl-none d-xxl-inline">{usuario.nome}</span>
              </span>
              <button
                type="button"
                className="btn btn-sm btn-outline-light"
                onClick={aoAlternarTema}
                title={tema === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
                aria-label="Alternar tema"
              >
                <i className={`bi bi-${tema === 'dark' ? 'sun' : 'moon-stars'}`} aria-hidden="true" />
              </button>
              <button type="button" className="btn btn-sm btn-light text-nowrap" onClick={encerrarSessao}>
                <i className="bi bi-box-arrow-right me-1" aria-hidden="true" />
                Sair
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="container-xl py-4 flex-grow-1">
        <Outlet />
      </main>

      <footer className="border-top py-3 text-center small text-body-secondary d-print-none">
        UniMatrícula · Período de matrícula {SEMESTRE_ATUAL} · Projeto acadêmico de Programação Front-end
      </footer>
    </div>
  )
}
