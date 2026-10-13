import { useCallback, useEffect, useState } from "react"

/**
 * O lado "caderno" do site: cada texto pode ser marcado como lido, e o
 * módulo mostra quanto já foi percorrido. Fica no navegador de quem lê
 * (localStorage) — não existe conta, nem servidor, nem sincronização.
 */

const CHAVE = "formacao:lidos"
const EVENTO = "formacao:progresso"

function ler(): Set<string> {
  try {
    const bruto = localStorage.getItem(CHAVE)
    return new Set<string>(bruto ? (JSON.parse(bruto) as string[]) : [])
  } catch {
    return new Set()
  }
}

function gravar(lidos: Set<string>) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify([...lidos]))
  } catch {
    // Navegação privada ou armazenamento cheio: o site segue funcionando,
    // só não lembra do progresso.
  }

  window.dispatchEvent(new Event(EVENTO))
}

export function useProgresso() {
  const [lidos, setLidos] = useState<Set<string>>(ler)

  useEffect(() => {
    function atualizar() {
      setLidos(ler())
    }

    // `storage` cobre outra aba; o evento próprio cobre esta mesma aba.
    window.addEventListener(EVENTO, atualizar)
    window.addEventListener("storage", atualizar)

    return () => {
      window.removeEventListener(EVENTO, atualizar)
      window.removeEventListener("storage", atualizar)
    }
  }, [])

  const alternar = useCallback((apelido: string) => {
    const atuais = ler()
    if (atuais.has(apelido)) atuais.delete(apelido)
    else atuais.add(apelido)
    gravar(atuais)
  }, [])

  const marcar = useCallback((apelido: string, lido: boolean) => {
    const atuais = ler()
    if (lido) atuais.add(apelido)
    else atuais.delete(apelido)
    gravar(atuais)
  }, [])

  const limpar = useCallback(() => gravar(new Set()), [])

  return { lidos, alternar, marcar, limpar }
}
