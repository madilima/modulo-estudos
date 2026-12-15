import { useEffect, useState } from "react"
import { ArrowLeft, BookOpen, Check, FileCode2, NotebookPen } from "lucide-react"
import { ResumoDoModulo } from "../componentes/modulos"
import { Cartao, Etiqueta, Rotulo, TituloSecao } from "../componentes/base"
import { acharTopico, carregarTrechos, perfil } from "../lib/dados"
import { duracao, tempoRelativo } from "../lib/formato"
import { useProgresso } from "../lib/progresso"
import { enderecos } from "../lib/rota"
import type { Trecho } from "../tipos"

export function PaginaTopico({ id }: { id: string }) {
  const topico = acharTopico(id)
  const { lidos, alternar } = useProgresso()

  if (!topico) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-24 text-center">
        <p className="text-suave">Esse módulo não existe.</p>
        <a href={enderecos.inicio} className="mt-3 inline-block text-sm text-realce">
          voltar ao início
        </a>
      </div>
    )
  }

  const minutos = topico.materiais.reduce((soma, material) => soma + material.minutos, 0)

  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-10">
      <a
        href={enderecos.inicio}
        className="inline-flex items-center gap-1.5 text-sm text-suave transition-colors hover:text-realce"
      >
        <ArrowLeft className="size-3.5" /> início
      </a>

      <header className="mt-6 animar-entrada">
        <Rotulo>Módulo {topico.numero}</Rotulo>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{topico.titulo}</h1>
        <p className="mt-1 text-sm text-realce">{topico.subtitulo}</p>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-suave">{topico.descricao}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {topico.destaques.map((destaque) => (
            <Etiqueta key={destaque}>{destaque}</Etiqueta>
          ))}
        </div>

        <p className="mt-5 text-xs text-fraco">
          {topico.materiais.length} textos · {duracao(minutos)} de leitura ·{" "}
          {topico.pastas.map((pasta) => (
            <code key={pasta} className="font-mono">
              {pasta}{" "}
            </code>
          ))}
        </p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <TituloSecao rotulo="Leituras" titulo="Material de estudo" />

          <div className="flex flex-col gap-2">
            {topico.materiais.map((material) => {
              const lido = lidos.has(material.apelido)
              const notebook = material.formato === "notebook"

              return (
                <Cartao key={material.apelido} className="group flex items-center gap-3 p-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-borda text-fraco">
                    {notebook ? (
                      <NotebookPen className="size-4" />
                    ) : (
                      <BookOpen className="size-4" />
                    )}
                  </span>

                  <a href={enderecos.leitura(material.apelido)} className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-texto group-hover:text-realce">
                      {material.titulo}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-suave">
                      {material.resumo || material.caminho}
                    </span>
                    <span className="mt-1 block text-[11px] text-fraco">
                      {notebook ? "Notebook" : "Leitura"} · {material.minutos} min ·{" "}
                      {tempoRelativo(material.atualizadoEm)}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => alternar(material.apelido)}
                    aria-pressed={lido}
                    aria-label={lido ? "Desmarcar leitura" : "Marcar como lido"}
                    className={
                      "grid size-7 shrink-0 place-items-center rounded-full border transition-colors " +
                      (lido
                        ? "border-realce bg-realce text-fundo"
                        : "border-borda-forte text-transparent hover:border-realce hover:text-fraco")
                    }
                  >
                    <Check className="size-4" />
                  </button>
                </Cartao>
              )
            })}
          </div>

          {topico.projetos.length > 0 && (
            <div className="mt-12">
              <TituloSecao rotulo="Prática" titulo="Exemplos deste módulo" />

              <div className="grid gap-3 sm:grid-cols-2">
                {topico.projetos.map((projeto) => (
                  <Cartao key={projeto.caminho} className="p-4">
                    <h3 className="text-sm font-semibold">{projeto.nome}</h3>
                    <p className="mt-1 text-sm text-suave">{projeto.descricao}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {projeto.tecnologias.map((tecnologia) => (
                        <Etiqueta key={tecnologia}>{tecnologia}</Etiqueta>
                      ))}
                    </div>
                    <a
                      href={`https://github.com/madilima/${perfil.repositorio}/blob/main/${projeto.caminho}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-fraco transition-colors hover:text-realce"
                    >
                      <FileCode2 className="size-3.5" />
                      {projeto.caminho}
                    </a>
                  </Cartao>
                ))}
              </div>
            </div>
          )}

          {topico.qtdeTrechos > 0 && <Trechos id={topico.id} quantos={topico.qtdeTrechos} />}
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-20 lg:h-fit">
          <ResumoDoModulo topico={topico} />
        </aside>
      </div>
    </div>
  )
}

/** Os trechos de código chegam depois: são o pedaço mais pesado do site. */
function Trechos({ id, quantos }: { id: string; quantos: number }) {
  const [trechos, setTrechos] = useState<Trecho[] | null>(null)

  useEffect(() => {
    let atual = true
    setTrechos(null)

    carregarTrechos(id)
      .then((detalhe) => atual && setTrechos(detalhe.trechos))
      .catch(() => atual && setTrechos([]))

    return () => {
      atual = false
    }
  }, [id])

  return (
    <div className="mt-12">
      <TituloSecao rotulo="Código" titulo="Trechos recortados dos arquivos" />

      <div className="flex flex-col gap-4">
        {trechos === null
          ? [...Array(Math.min(quantos, 3))].map((_, indice) => (
              <div key={indice} className="h-40 animate-pulse rounded-[14px] bg-elevado/60" />
            ))
          : trechos.map((trecho) => (
              <Cartao key={trecho.titulo + trecho.referencia} className="overflow-hidden">
                <div className="border-b border-borda p-4">
                  <h3 className="text-sm font-semibold">{trecho.titulo}</h3>
                  {trecho.nota && <p className="mt-1 text-sm text-suave">{trecho.nota}</p>}
                  <p className="mt-2 font-mono text-[11px] text-fraco">
                    {trecho.arquivo} · {trecho.referencia}
                  </p>
                </div>

                <div
                  className="prosa p-3 [&_.bloco-codigo]:border-0"
                  dangerouslySetInnerHTML={{ __html: trecho.html }}
                />
              </Cartao>
            ))}
      </div>
    </div>
  )
}
