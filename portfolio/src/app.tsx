import { useEffect } from "react"
import { Cabecalho } from "./componentes/cabecalho"
import { Fundo } from "./componentes/fundo"
import { Rodape } from "./componentes/rodape"
import { soltarOneko } from "./lib/oneko"
import { useRota } from "./lib/rota"
import { Inicio } from "./paginas/inicio"
import { PaginaLeitura } from "./paginas/leitura"
import { PaginaProjetos } from "./paginas/projetos"
import { PaginaTopico } from "./paginas/topico"

export function App() {
  const rota = useRota()

  // O gato mora fora do React (ele escreve direto no body), então entra e sai
  // uma vez só, junto com a aplicação.
  useEffect(() => soltarOneko(), [])

  // Trocar de página volta ao topo — menos na leitura, que já cuida disso.
  useEffect(() => {
    if (rota.nome !== "leitura") window.scrollTo({ top: 0 })
  }, [rota])

  return (
    <>
      <Fundo />
      <Cabecalho rota={rota} />

      <main>
        {rota.nome === "inicio" && <Inicio />}
        {rota.nome === "topico" && <PaginaTopico id={rota.id} />}
        {rota.nome === "leitura" && <PaginaLeitura apelido={rota.apelido} />}
        {rota.nome === "projetos" && <PaginaProjetos />}
      </main>

      <Rodape />
    </>
  )
}
