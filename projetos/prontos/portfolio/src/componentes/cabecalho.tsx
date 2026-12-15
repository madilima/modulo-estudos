import { useEffect, useState } from "react"
import { Github, Linkedin, Mail, Menu, X } from "lucide-react"
import { perfil, topicos } from "../lib/dados"
import { enderecos } from "../lib/rota"
import type { Rota } from "../lib/rota"

const LINKS = [
  { texto: "Início", destino: enderecos.inicio },
  { texto: "Projetos", destino: enderecos.projetos },
]

export function Cabecalho({ rota }: { rota: Rota }) {
  const [aberto, setAberto] = useState(false)
  const [rolou, setRolou] = useState(false)

  useEffect(() => {
    function aoRolar() {
      setRolou(window.scrollY > 8)
    }

    aoRolar()
    window.addEventListener("scroll", aoRolar, { passive: true })
    return () => window.removeEventListener("scroll", aoRolar)
  }, [])

  // Trocar de página fecha o menu do celular.
  useEffect(() => setAberto(false), [rota])

  return (
    <header
      className={
        "sticky top-0 z-50 border-b transition-colors duration-300 " +
        (rolou ? "border-borda bg-fundo/80 backdrop-blur-xl" : "border-transparent bg-transparent")
      }
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-4 px-5">
        <a
          href={enderecos.inicio}
          className="flex items-center gap-2.5 text-sm font-medium tracking-tight text-texto"
        >
          <span className="grid size-7 place-items-center rounded-lg border border-borda bg-elevado text-realce">
            ◆
          </span>
          {perfil.nome}
        </a>

        <nav className="ml-auto hidden items-center gap-1 md:flex" aria-label="Seções">
          {LINKS.map((link) => (
            <a
              key={link.destino}
              href={link.destino}
              className="rounded-lg px-3 py-1.5 text-sm text-suave transition-colors hover:bg-elevado hover:text-texto"
            >
              {link.texto}
            </a>
          ))}

          <span className="mx-2 h-5 w-px bg-borda" />

          <a
            href={perfil.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="grid size-8 place-items-center rounded-lg text-suave transition-colors hover:bg-elevado hover:text-texto"
          >
            <Github className="size-4" />
          </a>
          <a
            href={perfil.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="grid size-8 place-items-center rounded-lg text-suave transition-colors hover:bg-elevado hover:text-texto"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href={`mailto:${perfil.email}`}
            aria-label="E-mail"
            className="grid size-8 place-items-center rounded-lg text-suave transition-colors hover:bg-elevado hover:text-texto"
          >
            <Mail className="size-4" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setAberto((estava) => !estava)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
          className="ml-auto grid size-9 place-items-center rounded-lg border border-borda text-suave md:hidden"
        >
          {aberto ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {aberto && (
        <nav
          className="border-t border-borda bg-fundo/95 px-5 py-3 backdrop-blur-xl md:hidden"
          aria-label="Navegação"
        >
          {LINKS.map((link) => (
            <a
              key={link.destino}
              href={link.destino}
              className="block rounded-lg px-2 py-2 text-sm text-suave hover:text-texto"
            >
              {link.texto}
            </a>
          ))}

          <p className="mt-3 mb-1 px-2 text-[11px] uppercase tracking-[0.18em] text-fraco">
            Módulos
          </p>

          {topicos.map((topico) => (
            <a
              key={topico.id}
              href={enderecos.topico(topico.id)}
              className="block rounded-lg px-2 py-1.5 text-sm text-suave hover:text-texto"
            >
              {topico.titulo}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
