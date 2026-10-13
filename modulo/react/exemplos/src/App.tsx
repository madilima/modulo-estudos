// Menu dos exemplos. A escolha fica no "#" da URL (ex.: #cap04-contador),
// então dá para recarregar a página ou mandar o link de um exemplo.
import { useEffect, useState, type ComponentType } from 'react'
import ExemploJsx from './exemplos/cap02-jsx'
import ExemploComponentes from './exemplos/cap03-componentes'
import Contador from './exemplos/cap04-contador'
import ConversorTemperatura from './exemplos/cap04-conversor'
import FormularioCadastro from './exemplos/cap04-formulario'
import ListaCompras from './exemplos/cap04-lista-compras'
import ExemploEfeitos from './exemplos/cap05-efeitos'
import ExemploAcoesReact19 from './exemplos/cap06-acoes-react19'
import ExemploDesempenho from './exemplos/cap06-desempenho'
import ExemploReducerContext from './exemplos/cap06-reducer-context'
import ExemploEstilos from './exemplos/cap07-estilos'
import ExemploRotas from './exemplos/cap07-rotas'
import ExemploErrorBoundary from './exemplos/cap08-error-boundary'

type Exemplo = { id: string; capitulo: number; titulo: string; Componente: ComponentType }

const EXEMPLOS: Exemplo[] = [
  { id: 'cap02-jsx', capitulo: 2, titulo: 'JSX', Componente: ExemploJsx },
  { id: 'cap03-componentes', capitulo: 3, titulo: 'Componentes e props', Componente: ExemploComponentes },
  { id: 'cap04-contador', capitulo: 4, titulo: 'Contador (useState)', Componente: Contador },
  { id: 'cap04-formulario', capitulo: 4, titulo: 'Formulário controlado', Componente: FormularioCadastro },
  { id: 'cap04-lista-compras', capitulo: 4, titulo: 'Lista de compras', Componente: ListaCompras },
  { id: 'cap04-conversor', capitulo: 4, titulo: 'Elevando o estado', Componente: ConversorTemperatura },
  { id: 'cap05-efeitos', capitulo: 5, titulo: 'Efeitos, refs e CEP', Componente: ExemploEfeitos },
  { id: 'cap06-reducer-context', capitulo: 6, titulo: 'useReducer + Context', Componente: ExemploReducerContext },
  { id: 'cap06-desempenho', capitulo: 6, titulo: 'Desempenho e lazy', Componente: ExemploDesempenho },
  { id: 'cap06-acoes-react19', capitulo: 6, titulo: 'Actions do React 19', Componente: ExemploAcoesReact19 },
  { id: 'cap07-rotas', capitulo: 7, titulo: 'React Router', Componente: ExemploRotas },
  { id: 'cap07-estilos', capitulo: 7, titulo: 'CSS Modules', Componente: ExemploEstilos },
  { id: 'cap08-error-boundary', capitulo: 8, titulo: 'Error Boundary', Componente: ExemploErrorBoundary },
]

function lerHash() {
  const id = window.location.hash.slice(1)
  return EXEMPLOS.some((e) => e.id === id) ? id : EXEMPLOS[0].id
}

export default function App() {
  const [atual, setAtual] = useState(lerHash)

  // Acompanha os botões voltar/avançar do navegador
  useEffect(() => {
    const aoMudarHash = () => setAtual(lerHash())
    window.addEventListener('hashchange', aoMudarHash)
    return () => window.removeEventListener('hashchange', aoMudarHash)
  }, [])

  const exemplo = EXEMPLOS.find((e) => e.id === atual) ?? EXEMPLOS[0]
  const { Componente } = exemplo

  return (
    <div className="pagina">
      <aside>
        <h1>Exemplos de React</h1>
        <nav>
          {EXEMPLOS.map((e) => (
            <a key={e.id} href={`#${e.id}`} aria-current={e.id === atual ? 'page' : undefined}>
              <small>Cap. {e.capitulo}</small> {e.titulo}
            </a>
          ))}
        </nav>
      </aside>
      <main>
        <h2>{exemplo.titulo}</h2>
        <p className="arquivo">
          Código: <code>src/exemplos/{exemplo.id}.tsx</code>
        </p>
        {/* key: ao trocar de exemplo, o anterior é desmontado e o estado zera */}
        <div className="palco" key={exemplo.id}>
          <Componente />
        </div>
      </main>
    </div>
  )
}
