import { createContext, useContext, useEffect, useState } from 'react'

// Guarda quem está usando o sistema (secretaria ou um aluno).
// Protótipo acadêmico: o acesso é simulado, sem senha.
const AuthContext = createContext(null)
const CHAVE = 'unimatricula:usuario'

function lerUsuarioSalvo() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(lerUsuarioSalvo)

  // Mantém o usuário salvo para não precisar entrar de novo ao recarregar a página
  useEffect(() => {
    try {
      if (usuario) localStorage.setItem(CHAVE, JSON.stringify(usuario))
      else localStorage.removeItem(CHAVE)
    } catch {
      // sem localStorage o login dura só até recarregar
    }
  }, [usuario])

  const valor = {
    usuario,
    entrar: setUsuario,
    sair: () => setUsuario(null),
  }
  return <AuthContext value={valor}>{children}</AuthContext>
}

export function useAuth() {
  return useContext(AuthContext)
}

export function inicioDoPerfil(usuario) {
  return usuario?.perfil === 'secretaria' ? '/secretaria' : '/aluno'
}
