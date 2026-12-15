import { useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, Check, Clock, ExternalLink } from "lucide-react"
import { acharTopico, carregarTexto, materiais, perfil } from "../lib/dados"
import { dataCurta } from "../lib/formato"
import { useProgresso } from "../lib/progresso"
import { enderecos } from "../lib/rota"
import type { Texto } from "../tipos"

export function PaginaLeitura({ apelido }: { apelido: string }) {
  const [texto, setTexto] = useState<Texto | null>(null)
  const [erro, setErro] = useState(false)
  const { lidos, marcar } = useProgresso()

  useEffect(() => {
    let atual = true

    setTexto(null)
    setErro(false)
    window.scrollTo({ top: 0 })

    carregarTexto(apelido)
      .then((carregado) => atual && setTexto(carregado))
      .catch(() => atual && setErro(true))

    return () => {
      atual = false
    }
  }, [apelido])

  if (erro) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <p className="text-suave">Não encontrei esse texto.</p>
        <a href={enderecos.inicio} className="mt-3 inline-block text-sm text-realce">
          voltar ao início
        </a>
      </div>
    )
  }

  if (!texto) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24">
        <div className="h-4 w-32 animate-pulse rounded bg-elevado" />
        <div className="mt-6 h-9 w-2/3 animate-pulse rounded bg-elevado" />
        <div className="mt-8 flex flex-col gap-2.5">
          {[...Array(8)].map((_, indice) => (
            <div key={indice} className="h-3.5 animate-pulse rounded bg-elevado/70" />
          ))}
        </div>
      </div>
    )
  }

  const topico = acharTopico(texto.topico)
  const lido = lidos.has(texto.apelido)

  const irmaos = materiais.filter((material) => material.topico.id === texto.topico)
  const posicao = irmaos.findIndex((material) => material.apelido === texto.apelido)
  const anterior = posicao > 0 ? irmaos[posicao - 1] : null
  const proximo = posicao >= 0 && posicao < irmaos.length - 1 ? irmaos[posicao + 1] : null

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-8">
      <div className="flex flex-wrap items-center gap-2 text-sm text-suave">
        <a
          href={topico ? enderecos.topico(topico.id) : enderecos.inicio}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-realce"
        >
          <ArrowLeft className="size-3.5" />
          {topico ? topico.titulo : "início"}
        </a>
        <span className="text-fraco">·</span>
        <span className="text-fraco">
          {posicao + 1} de {irmaos.length}
        </span>
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article className="min-w-0">
          <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-fraco">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {texto.minutos} min · {texto.palavras.toLocaleString("pt-BR")} palavras
            </span>
            <span>atualizado em {dataCurta(texto.atualizadoEm)}</span>
            <a
              href={`https://github.com/madilima/${perfil.repositorio}/blob/main/${texto.caminho}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-realce"
            >
              {texto.caminho}
              <ExternalLink className="size-3" />
            </a>
          </div>

          <div className="prosa animar-entrada" dangerouslySetInnerHTML={{ __html: texto.html }} />

          <div className="mt-12 flex flex-col gap-3 border-t border-borda pt-6 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => marcar(texto.apelido, !lido)}
              className={
                "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm transition-colors " +
                (lido
                  ? "bg-realce text-fundo"
                  : "border border-borda-forte text-suave hover:border-realce hover:text-realce")
              }
            >
              <Check className="size-4" />
              {lido ? "Leitura concluída" : "Marcar como lido"}
            </button>

            <div className="flex flex-1 flex-wrap gap-2 sm:justify-end">
              {anterior && (
                <a
                  href={enderecos.leitura(anterior.apelido)}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-borda px-3.5 py-2 text-sm text-suave transition-colors hover:border-borda-forte hover:text-texto"
                >
                  <ArrowLeft className="size-3.5 shrink-0" />
                  <span className="truncate">{anterior.titulo}</span>
                </a>
              )}
              {proximo && (
                <a
                  href={enderecos.leitura(proximo.apelido)}
                  className="inline-flex max-w-full items-center gap-2 rounded-full border border-borda px-3.5 py-2 text-sm text-suave transition-colors hover:border-borda-forte hover:text-texto"
                >
                  <span className="truncate">{proximo.titulo}</span>
                  <ArrowRight className="size-3.5 shrink-0" />
                </a>
              )}
            </div>
          </div>
        </article>

        <Sumario itens={texto.sumario} />
      </div>
    </div>
  )
}

/** Sumário lateral: acompanha a rolagem e destaca a seção que está na tela. */
function Sumario({ itens }: { itens: Texto["sumario"] }) {
  const [ativo, setAtivo] = useState<string | null>(null)

  useEffect(() => {
    if (itens.length === 0) return

    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas
          .filter((entrada) => entrada.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]

        if (visivel) setAtivo(visivel.target.id)
      },
      { rootMargin: "-80px 0px -70% 0px" }
    )

    itens.forEach((item) => {
      const alvo = document.getElementById(item.id)
      if (alvo) observador.observe(alvo)
    })

    return () => observador.disconnect()
  }, [itens])

  if (itens.length === 0) return null

  return (
    <nav aria-label="Sumário" className="hidden lg:sticky lg:top-20 lg:block lg:h-fit">
      <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-fraco">Nesta página</p>

      <ul className="max-h-[70vh] overflow-y-auto border-l border-borda">
        {itens.map((item) => (
          <li key={item.id}>
            <a
              href={"#" + item.id}
              onClick={(evento) => {
                // O roteamento usa hash: rolar por JS evita trocar de rota.
                evento.preventDefault()
                document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" })
                setAtivo(item.id)
              }}
              className={
                "-ml-px block border-l py-1.5 text-[13px] leading-snug transition-colors " +
                (item.nivel === 3 ? "pl-6 " : "pl-3 ") +
                (ativo === item.id
                  ? "border-realce text-realce"
                  : "border-transparent text-suave hover:text-texto")
              }
            >
              {item.texto}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
