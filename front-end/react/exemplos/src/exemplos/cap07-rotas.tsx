// Capítulo 7 — React Router (modo "data"): rotas, layout, parâmetros, loader e erros.
// Usamos createMemoryRouter para o exemplo funcionar dentro desta página.
// Num app de verdade você usaria createBrowserRouter (a URL do navegador muda).
import {
  createMemoryRouter,
  data,
  isRouteErrorResponse,
  Link,
  NavLink,
  Outlet,
  useLoaderData,
  useNavigation,
  useParams,
  useRouteError,
  type LoaderFunctionArgs,
} from 'react-router'
import { RouterProvider } from 'react-router/dom'

type Curso = { id: string; titulo: string; descricao: string }

const CURSOS: Curso[] = [
  { id: 'react', titulo: 'React', descricao: 'Componentes, estado e hooks.' },
  { id: 'next', titulo: 'Next.js', descricao: 'React no servidor, rotas e cache.' },
  { id: 'cobol', titulo: 'COBOL', descricao: 'Batch, arquivos e mainframe.' },
]

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms))

// loader: busca os dados ANTES de a página aparecer
async function carregarCurso({ params }: LoaderFunctionArgs) {
  await esperar(600) // simula a rede
  const curso = CURSOS.find((c) => c.id === params.id)
  if (!curso) throw data('Curso não encontrado', { status: 404 })
  return curso
}

function Layout() {
  const navegacao = useNavigation() // "loading" enquanto um loader roda
  return (
    <div className="mini-app">
      <nav className="linha">
        {/* NavLink sabe se está ativo e aplica a classe "active" */}
        <NavLink to="/" end>
          Início
        </NavLink>
        <NavLink to="/cursos">Cursos</NavLink>
        <Link to="/pagina-que-nao-existe">Link quebrado</Link>
      </nav>
      {navegacao.state === 'loading' && <p className="carregando">Carregando…</p>}
      {/* Outlet = onde a rota filha aparece */}
      <Outlet />
    </div>
  )
}

function Inicio() {
  return <p>Bem-vinda! Escolha um curso no menu.</p>
}

function ListaCursos() {
  return (
    <ul>
      {CURSOS.map((curso) => (
        <li key={curso.id}>
          <Link to={`/cursos/${curso.id}`}>{curso.titulo}</Link>
        </li>
      ))}
      <li>
        <Link to="/cursos/inexistente">Curso inexistente (dá 404)</Link>
      </li>
    </ul>
  )
}

function DetalheCurso() {
  const curso = useLoaderData<typeof carregarCurso>()
  const { id } = useParams() // também dá para ler o parâmetro da URL
  return (
    <article>
      <h4>{curso.titulo}</h4>
      <p>{curso.descricao}</p>
      <small>parâmetro :id = {id}</small>
      <p>
        <Link to="/cursos">← voltar</Link>
      </p>
    </article>
  )
}

function PaginaDeErro() {
  const erro = useRouteError()
  if (isRouteErrorResponse(erro)) {
    return (
      <p className="erro">
        Erro {erro.status}: {String(erro.data)}
      </p>
    )
  }
  return <p className="erro">Página não encontrada ou erro inesperado.</p>
}

const roteador = createMemoryRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      {
        // rota "sem caminho": só serve para pegar os erros das filhas
        // e mostrar a mensagem DENTRO do layout (o menu continua na tela)
        ErrorBoundary: PaginaDeErro,
        children: [
          { index: true, Component: Inicio },
          { path: 'cursos', Component: ListaCursos },
          { path: 'cursos/:id', Component: DetalheCurso, loader: carregarCurso },
          { path: '*', Component: PaginaDeErro },
        ],
      },
    ],
  },
])

export default function ExemploRotas() {
  return <RouterProvider router={roteador} />
}
