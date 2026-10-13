import { indice, perfil, totais } from "../lib/dados"
import { enderecos } from "../lib/rota"

export function Rodape() {
  return (
    <footer className="border-t border-borda">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 text-xs text-fraco sm:flex-row sm:items-center">
        <p>
          {perfil.nomeCompleto} · {totais.textos} textos gerados a partir do repositório{" "}
          <a
            href={`https://github.com/madilima/${perfil.repositorio}`}
            target="_blank"
            rel="noreferrer"
            className="font-mono transition-colors hover:text-realce"
          >
            {perfil.repositorio}
          </a>{" "}
          em {indice.geradoEm}.
        </p>

        <nav className="flex gap-4 sm:ml-auto">
          <a href={enderecos.inicio} className="transition-colors hover:text-realce">
            início
          </a>
          <a href={enderecos.projetos} className="transition-colors hover:text-realce">
            projetos
          </a>
          <a
            href={perfil.portfolio}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-realce"
          >
            madu.dev
          </a>
        </nav>
      </div>
    </footer>
  )
}
