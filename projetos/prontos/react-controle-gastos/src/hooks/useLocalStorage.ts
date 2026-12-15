// Hook personalizado: um useState que se salva no localStorage
import { useEffect, useState } from 'react'

export function useLocalStorage<T>(chave: string, valorInicial: T) {
  // Inicialização "preguiçosa": a função só roda na PRIMEIRA renderização
  const [valor, setValor] = useState<T>(() => {
    try {
      const salvo = localStorage.getItem(chave)
      return salvo !== null ? (JSON.parse(salvo) as T) : valorInicial
    } catch {
      return valorInicial // JSON inválido ou localStorage bloqueado
    }
  })

  // Sincroniza com o "mundo externo" sempre que o valor mudar
  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor))
    } catch {
      // armazenamento cheio ou bloqueado (ex.: aba anônima): ignora
    }
  }, [chave, valor])

  return [valor, setValor] as const
}
