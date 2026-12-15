import { Link } from 'react-router'

export default function NaoEncontrada({ mensagem = 'A página que você procurou não existe.' }) {
  return (
    <div className="container py-5 text-center">
      <p className="display-1 fw-bold text-primary mb-0">404</p>
      <h1 className="h4">Página não encontrada</h1>
      <p className="text-body-secondary">{mensagem}</p>
      <Link to="/" className="btn btn-primary">
        <i className="bi bi-house me-1" aria-hidden="true" />
        Ir para o início
      </Link>
    </div>
  )
}
