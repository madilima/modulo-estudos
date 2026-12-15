// Capítulo 8 — Error Boundary: impede que um erro derrube a tela inteira
import { Component, useState, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback: (erro: Error, tentarDeNovo: () => void) => ReactNode }
type Estado = { erro: Error | null }

// Error boundaries ainda precisam ser componentes de CLASSE no React.
// Em projetos reais é comum usar a biblioteca "react-error-boundary".
export class ErrorBoundary extends Component<Props, Estado> {
  state: Estado = { erro: null }

  static getDerivedStateFromError(erro: Error): Estado {
    return { erro } // na próxima renderização, mostra o fallback
  }

  componentDidCatch(erro: Error, info: ErrorInfo) {
    // Aqui você mandaria o erro para um serviço de monitoramento (ex.: Sentry)
    console.error('Erro capturado:', erro, info.componentStack)
  }

  tentarDeNovo = () => this.setState({ erro: null })

  render() {
    if (this.state.erro) return this.props.fallback(this.state.erro, this.tentarDeNovo)
    return this.props.children
  }
}

function Perfil({ nome }: { nome: string | null }) {
  // Bug proposital: nome pode ser null e .toUpperCase() quebra
  return <p>Perfil de {nome!.toUpperCase()}</p>
}

export default function ExemploErrorBoundary() {
  const [nome, setNome] = useState<string | null>('maria')

  return (
    <>
      <button onClick={() => setNome(null)}>Provocar erro</button>{' '}
      <button onClick={() => setNome('maria')}>Corrigir dados</button>
      <ErrorBoundary
        fallback={(erro, tentarDeNovo) => (
          <div className="caixa-erro" role="alert">
            <p>😵 Esta parte da tela falhou: {erro.message}</p>
            <button onClick={tentarDeNovo}>Tentar de novo</button>
          </div>
        )}
      >
        <Perfil nome={nome} />
      </ErrorBoundary>
      <p>Este texto fica FORA do boundary e continua funcionando.</p>
    </>
  )
}
