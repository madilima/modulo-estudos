import { useEffect, useState } from 'react'

const CHAVE = 'unimatricula:tema'

function temaInicial() {
  try {
    const salvo = localStorage.getItem(CHAVE)
    if (salvo) return salvo
  } catch {
    // localStorage pode estar bloqueado (aba anônima, por exemplo)
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** Tema claro/escuro do Bootstrap 5.3 (atributo data-bs-theme no <html>). */
export function useTema() {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    const aplicar = (valor) => document.documentElement.setAttribute('data-bs-theme', valor)
    aplicar(tema)
    try {
      localStorage.setItem(CHAVE, tema)
    } catch {
      // sem problema: o tema só não fica salvo
    }

    // Impressão sempre no tema claro (texto escuro no papel branco)
    const antesDeImprimir = () => aplicar('light')
    const depoisDeImprimir = () => aplicar(tema)
    window.addEventListener('beforeprint', antesDeImprimir)
    window.addEventListener('afterprint', depoisDeImprimir)
    return () => {
      window.removeEventListener('beforeprint', antesDeImprimir)
      window.removeEventListener('afterprint', depoisDeImprimir)
    }
  }, [tema])

  const alternarTema = () => setTema((atual) => (atual === 'dark' ? 'light' : 'dark'))
  return { tema, alternarTema }
}
