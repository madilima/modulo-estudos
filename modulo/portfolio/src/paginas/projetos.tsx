import { ArrowLeft, ArrowUpRight, ExternalLink, Github } from "lucide-react"
import { Cartao, Etiqueta, PontoLinguagem, Rotulo, TituloSecao } from "../componentes/base"
import { perfil, publicados, repositorios, topicos } from "../lib/dados"
import { enderecos } from "../lib/rota"

export function PaginaProjetos() {
  const exemplos = topicos.flatMap((topico) =>
    topico.projetos.map((projeto) => ({ ...projeto, topico }))
  )

  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-10">
      <a
        href={enderecos.inicio}
        className="inline-flex items-center gap-1.5 text-sm text-suave transition-colors hover:text-realce"
      >
        <ArrowLeft className="size-3.5" /> início
      </a>

      <header className="mt-6 animar-entrada">
        <Rotulo>Prática</Rotulo>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Projetos</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-suave">
          O que saiu do estudo e virou aplicação: front-ends no ar, exercícios que rodam e
          repositórios que continuam os mesmos assuntos em outras stacks.
        </p>
      </header>

      <section className="mt-12">
        <TituloSecao rotulo="No ar" titulo="Projetos publicados" />

        <div className="grid gap-3 sm:grid-cols-2">
          {publicados.map((projeto) => (
            <Cartao key={projeto.apelido} className="flex flex-col overflow-hidden">
              {projeto.print && (
                <img
                  src={projeto.print}
                  alt={`Print do projeto ${projeto.nome}`}
                  loading="lazy"
                  className="aspect-[16/9] w-full border-b border-borda object-cover"
                />
              )}

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold">{projeto.nome}</h3>
                  {projeto.tecnologias[0] && <PontoLinguagem linguagem={projeto.tecnologias[0]} />}
                </div>

                <p className="mt-1.5 text-sm text-suave">{projeto.descricao}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {projeto.tecnologias.map((tecnologia) => (
                    <Etiqueta key={tecnologia}>{tecnologia}</Etiqueta>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-borda pt-3">
                  {projeto.site && (
                    <a
                      href={projeto.site}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-suave transition-colors hover:text-realce"
                    >
                      <ExternalLink className="size-3.5" /> abrir site
                    </a>
                  )}
                  <a
                    href={projeto.repositorio}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 text-xs text-suave transition-colors hover:text-realce"
                  >
                    <Github className="size-3.5" /> código
                  </a>
                </div>
              </div>
            </Cartao>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <TituloSecao rotulo="Estudo aplicado" titulo="Exemplos dentro do repositório" />

        <div className="grid gap-3 sm:grid-cols-2">
          {exemplos.map((exemplo) => (
            <Cartao key={exemplo.caminho} className="p-4">
              <a
                href={enderecos.topico(exemplo.topico.id)}
                className="text-[11px] uppercase tracking-[0.14em] text-fraco transition-colors hover:text-realce"
              >
                {exemplo.topico.titulo}
              </a>
              <h3 className="mt-1.5 text-sm font-semibold">{exemplo.nome}</h3>
              <p className="mt-1 text-sm text-suave">{exemplo.descricao}</p>

              <a
                href={`https://github.com/madilima/${perfil.repositorio}/blob/main/${exemplo.caminho}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-fraco transition-colors hover:text-realce"
              >
                {exemplo.caminho}
                <ArrowUpRight className="size-3" />
              </a>
            </Cartao>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <TituloSecao rotulo="GitHub" titulo="Outros repositórios" />

        <div className="grid gap-3 sm:grid-cols-3">
          {repositorios.map((repositorio) => (
            <a
              key={repositorio.nome}
              href={`https://github.com/madilima/${repositorio.nome}`}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[14px] border border-borda bg-superficie/70 p-4 transition-colors hover:border-borda-forte"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs text-texto group-hover:text-realce">
                  {repositorio.nome}
                </span>
                <ArrowUpRight className="size-3.5 text-fraco transition-colors group-hover:text-realce" />
              </div>
              <p className="mt-1.5 text-xs text-suave">{repositorio.nota}</p>
              <div className="mt-3">
                <PontoLinguagem linguagem={repositorio.linguagem} />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
