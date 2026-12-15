import { Navigate } from 'react-router'
import { inicioDoPerfil, useAuth } from '../contexts/AuthContext.jsx'

// Só deixa entrar quem tem o perfil certo. Sem login -> volta para a tela inicial.
export default function RotaProtegida({ perfil, children }) {
  const { usuario } = useAuth()

  if (!usuario) return <Navigate to="/" replace />
  if (usuario.perfil !== perfil) return <Navigate to={inicioDoPerfil(usuario)} replace />
  return children
}
