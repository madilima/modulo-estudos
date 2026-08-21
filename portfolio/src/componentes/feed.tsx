import { useMemo, useState } from "react"
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  ExternalLink,
  Github,
  NotebookPen,
  Rocket,
  Sparkles,
} from "lucide-react"
import { montarFeed, publicados, repositorios } from "../lib/dados"
import type { ItemFeed } from "../lib/dados"
import { tempoRelativo } from "../lib/formato"
import { useProgresso } from "../lib/progresso"
import { enderecos } from "../lib/rota"
import { Cartao, Etiqueta, PontoLinguagem } from "./base"

type Filtro = "tudo" | "resumo" | "exemplo"

const FILTROS: { id: Filtro; texto: string }[] = [
  { id: "tudo", texto: "Tudo" },
  { id: "resumo", texto: "Resumos" },
  { id: "exemplo", texto: "Código" },
]

const PAGINA = 12

/**
 * O feed: a mesma ideia do feed do GitHub, mas contando o que aconteceu neste
 * repositório — cada resumo escrito e cada exemplo de código, do mais recente
 * para o mais antigo, com a descrição do assunto em cada cartão.
 */
export function Feed() {
  const [filtro, setFiltro] = useState<Filtro>("tudo")
  const [quantos, setQuantos] = useState(PAGINA)
  const { lidos } = useProgresso()

  const todos = useMemo(montarFeed, [])

  const itens = useMemo(
    () => (filtro === "tudo" ? todos : todos.filter((item) => item.tipo === filtro)),
    [todos, filtro]
  )

  const visiveis = itens.slice(0, quantos)

  return (
    <section id="feed" aria-label="Feed do repositório" className="scroll-mt-20">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold tracking-tight">Feed</h2>

        <div
          className="flex items-center gap-0.5 rounded-full border border-borda bg-superficie/70 p-0.5"
          role="group"
          aria-label="Filtrar o feed"
        >
          {FILTROS.map((opcao) => (
            <button
              key={opcao.id}
              type="button"
              onClick={() => {
                setFiltro(opcao.id)
                setQuantos(PAGINA)
              }}
              aria-pressed={filtro === opcao.id}
              className={
                "rounded-full px-3 py-1 text-xs transition-colors " +
                (filtro === opcao.id
                  ? "bg-elevado text-texto"
                  : "text-suave hover:text-texto")
              }
            >
              {opcao.texto}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {visiveis.map((item, indice) => (
          <div key={chave(item)} className="contents">
            <ItemDoFeed item={item} lido={item.tipo === "resumo" && lidos.has(item.material.apelido)} />

            {/* Blocos fixados no meio do feed, como o "trending" do GitHub. */}
            {indice === 2 && filtro !== "exemplo" && <BlocoPublicados />}
            {indice === 8 && filtro === "tudo" && <BlocoRepositorios />}
          </div>
        ))}
      </div>

      {quantos < itens.length && (
        <button
          type="button"
          onClick={() => setQuantos((atual) => atual + PAGINA)}
          className="mt-4 w-full rounded-xl border border-borda bg-superficie/60 py-2.5 text-sm text-suave transition-colors hover:border-borda-forte hover:text-texto"
        >
          Carregar mais ({itens.length - quantos} restantes)
        </button>
      )}
    </section>
  )
}

function chave(item: ItemFeed) {
  return item.tipo === "resumo" ? "r:" + item.material.apelido : "e:" + item.projeto.caminho
}

function ItemDoFeed({ item, lido }: { item: ItemFeed; lido: boolean }) {
  if (item.tipo === "exemplo") {
    return (
      <article className="animar-entrada">
        <p className="mb-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 pl-0.5 text-sm text-suave">
          <Code2 className="size-4 text-fraco" />
          <span className="font-medium text-texto">Exemplo</span>
          em
          <a
            href={enderecos.topico(item.topico.id)}
            className="font-medium text-texto hover:text-realce"
          >
            {item.topico.titulo}
          </a>
          <span className="text-fraco">· {tempoRelativo(item.data)}</span>
        </p>

        <Cartao className="p-4">
          <h3 className="text-sm font-semibold text-texto">{item.projeto.nome}</h3>
          <p className="mt-1 text-sm text-suave">{item.projeto.descricao}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {item.projeto.tecnologias.map((tecnologia) => (
              <Etiqueta key={tecnologia}>{tecnologia}</Etiqueta>
            ))}
            <code className="ml-auto truncate font-mono text-[11px] text-fraco">
              {item.projeto.caminho}
            </code>
          </div>
        </Cartao>
      </article>
    )
  }

  const { material, topico } = item
  const notebook = material.formato === "notebook"

  return (
    <article className="animar-entrada">
      <p className="mb-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 pl-0.5 text-sm text-suave">
        {notebook ? (
          <NotebookPen className="size-4 text-fraco" />
        ) : (
          <BookOpen className="size-4 text-fraco" />
        )}
        <span className="font-medium text-texto">{notebook ? "Notebook" : "Resumo"}</span>
        em
        <a href={enderecos.topico(topico.id)} className="font-medium text-texto hover:text-realce">
          {topico.titulo}
        </a>
        <span className="text-fraco">· {tempoRelativo(material.atualizadoEm)}</span>
      </p>

      <Cartao className="group p-4">
        <div className="flex items-start justify-between gap-3">
          <a
            href={enderecos.leitura(material.apelido)}
            className="text-sm font-semibold text-texto transition-colors group-hover:text-realce"
          >
            {material.titulo}
          </a>

          {lido && (
            <span className="flex shrink-0 items-center gap-1 text-[11px] text-realce">
              <Check className="size-3.5" /> lido
            </span>
          )}
        </div>

        {material.resumo && <p className="mt-1 line-clamp-3 text-sm text-suave">{material.resumo}</p>}

        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fraco">
          <span>{material.minutos} min de leitura</span>
          <span aria-hidden>·</span>
          <span>{material.secoes} seções</span>
          <span aria-hidden>·</span>
          <code className="truncate font-mono text-[11px]">{material.caminho}</code>
        </div>
      </Cartao>
    </article>
  )
}

/** Bloco fixado: o que já está no ar, com link para o site e para o código. */
function BlocoPublicados() {
  return (
    <Cartao className="animar-entrada p-4" destaque>
      <p className="mb-3 flex items-center gap-2 text-sm">
        <Rocket className="size-4 text-realce" />
        <span className="font-medium text-texto">Projetos no ar</span>
        <a
          href={enderecos.projetos}
          className="ml-auto text-xs text-suave transition-colors hover:text-realce"
        >
          ver todos
        </a>
      </p>

      <div className="flex flex-col divide-y divide-borda">
        {publicados.slice(0, 3).map((projeto) => (
          <div key={projeto.apelido} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-texto">{projeto.nome}</span>
                {projeto.tecnologias[0] && <PontoLinguagem linguagem={projeto.tecnologias[0]} />}
              </div>
              <p className="mt-0.5 line-clamp-2 text-sm text-suave">{projeto.descricao}</p>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-1">
              {projeto.site && (
                <a
                  href={projeto.site}
                  target="_blank"
                  rel="noreferrer"
                  className="grid size-7 place-items-center rounded-lg border border-borda text-suave transition-colors hover:border-realce/50 hover:text-realce"
                  aria-label={`Abrir ${projeto.nome}`}
                >
                  <ExternalLink className="size-3.5" />
                </a>
              )}
              <a
                href={projeto.repositorio}
                target="_blank"
                rel="noreferrer"
                className="grid size-7 place-items-center rounded-lg border border-borda text-suave transition-colors hover:border-realce/50 hover:text-realce"
                aria-label={`Código de ${projeto.nome}`}
              >
                <Github className="size-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </Cartao>
  )
}

/** Bloco fixado: repositórios menores que continuam os mesmos assuntos. */
function BlocoRepositorios() {
  return (
    <Cartao className="animar-entrada p-4">
      <p className="mb-3 flex items-center gap-2 text-sm">
        <Sparkles className="size-4 text-suave" />
        <span className="font-medium text-texto">Outros repositórios</span>
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        {repositorios.slice(0, 4).map((repositorio) => (
          <a
            key={repositorio.nome}
            href={`https://github.com/madilima/${repositorio.nome}`}
            target="_blank"
            rel="noreferrer"
            className="group rounded-xl border border-borda p-3 transition-colors hover:border-borda-forte"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-texto group-hover:text-realce">
                {repositorio.nome}
              </span>
              <ArrowUpRight className="size-3.5 text-fraco transition-colors group-hover:text-realce" />
            </div>
            <p className="mt-1 line-clamp-2 text-xs text-suave">{repositorio.nota}</p>
            <div className="mt-2">
              <PontoLinguagem linguagem={repositorio.linguagem} />
            </div>
          </a>
        ))}
      </div>
    </Cartao>
  )
}
