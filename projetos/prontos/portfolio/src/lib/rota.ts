import { useEffect, useState } from "react"

/**
 * Roteamento por hash, em vinte linhas e sem dependência: `#/topico/python`,
 * `#/leitura/analytics-valor-p`. Hash porque o site é estático — assim
 * qualquer endereço funciona sem configurar redirecionamento no servidor.
 */

export type Rota =
  | { nome: "inicio" }
  | { nome: "topico"; id: string }
  | { nome: "leitura"; apelido: string }
  | { nome: "projetos" }

function lerRota(): Rota {
  const caminho = window.location.hash.replace(/^#\/?/, "").split("?")[0]
  const partes = caminho.split("/").filter(Boolean).map(decodeURIComponent)

  if (partes[0] === "topico" && partes[1]) return { nome: "topico", id: partes[1] }
  if (partes[0] === "leitura" && partes[1]) return { nome: "leitura", apelido: partes[1] }
  if (partes[0] === "projetos") return { nome: "projetos" }

  return { nome: "inicio" }
}

export function useRota(): Rota {
  const [rota, setRota] = useState<Rota>(lerRota)

  useEffect(() => {
    function aoTrocar() {
      setRota(lerRota())
    }

    window.addEventListener("hashchange", aoTrocar)
    return () => window.removeEventListener("hashchange", aoTrocar)
  }, [])

  return rota
}

export function irPara(destino: string) {
  window.location.hash = destino
}

/** Endereços usados nos links, num lugar só. */
export const enderecos = {
  inicio: "#/",
  projetos: "#/projetos",
  topico: (id: string) => "#/topico/" + id,
  leitura: (apelido: string) => "#/leitura/" + apelido,
}
