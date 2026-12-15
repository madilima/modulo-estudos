import { Component } from 'react'

// Captura erros inesperados de renderização para o app não ficar com a tela em branco.
// Precisa ser um componente de CLASSE: só classes têm os métodos de ciclo de vida
// getDerivedStateFromError e componentDidCatch.
export default class ErrorBoundary extends Component {
  state = { erro: null }

  static getDerivedStateFromError(erro) {
    return { erro }
  }

  componentDidCatch(erro, info) {
    console.error('Erro inesperado na interface:', erro, info.componentStack)
  }

  render() {
    if (!this.state.erro) return this.props.children

    return (
      <div className="container py-5 text-center">
        <i className="bi bi-bug display-4 text-danger" aria-hidden="true" />
        <h1 className="h3 mt-3">Algo deu errado</h1>
        <p className="text-body-secondary">{this.state.erro.message}</p>
        <button type="button" className="btn btn-primary" onClick={() => window.location.assign('/')}>
          Voltar ao início
        </button>
      </div>
    )
  }
}
