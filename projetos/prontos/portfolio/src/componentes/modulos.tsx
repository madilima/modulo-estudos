import { useState } from "react"
import { BookOpen, Check, ChevronDown, NotebookPen } from "lucide-react"
import { topicos } from "../lib/dados"
import { useProgresso } from "../lib/progresso"
import { enderecos } from "../lib/rota"
import type { Material, Topico } from "../tipos"
import { Barra } from "./base"

/**
 * O lado caderno: os módulos com o quanto de cada um já foi lido. O progresso
 * é do navegador de quem lê — marcar como lido é só um jeito de não perder o
 * fio em 233 textos.
 */
export function Modulos({ limite = 6 }: { limite?: number }) {
  const { lidos, alternar } = useProgresso()
  const [aberto, setAberto] = useState<string | null>(topicos[0]?.id ?? null)

  return (
    <section aria-label="Módulos de estudo" className="flex flex-col gap-2">
      {topicos.map((topico) => {
        const concluidos = topico.materiais.filter((material) => lidos.has(material.apelido)).length
        const total = topico.materiais.length
        const razao = total ? concluidos / total : 0
        const expandido = aberto === topico.id

        return (
          <div
            key={topico.id}
            className={
              "overflow-hidden rounded-[14px] border bg-superficie/70 transition-colors " +
              (expandido ? "border-borda-forte" : "border-borda")
            }
          >
            <button
              type="button"
              onClick={() => setAberto(expandido ? null : topico.id)}
              aria-expanded={expandido}
              className="w-full px-4 py-3 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-fraco">{topico.numero}</span>
                <span className="text-sm font-medium text-texto">{topico.titulo}</span>
                <span className="ml-auto text-xs tabular-nums text-suave">
                  {Math.round(razao * 100)}%
                </span>
                <ChevronDown
                  className={
                    "size-4 text-fraco transition-transform duration-200 " +
                    (expandido ? "rotate-180" : "")
                  }
                />
              </div>

              <div className="mt-2.5">
                <Barra valor={razao} />
              </div>

              <p className="mt-1.5 text-[11px] text-fraco">
                {concluidos} de {total} leituras · {topico.subtitulo.toLowerCase()}
              </p>
            </button>

            {expandido && (
              <div className="border-t border-borda px-2 py-2">
                {topico.materiais.slice(0, limite).map((material) => (
                  <LinhaDoModulo
                    key={material.apelido}
                    material={material}
                    lido={lidos.has(material.apelido)}
                    aoAlternar={() => alternar(material.apelido)}
                  />
                ))}

                {total > limite && (
                  <a
                    href={enderecos.topico(topico.id)}
                    className="mt-1 block rounded-lg px-2.5 py-2 text-center text-xs text-suave transition-colors hover:bg-elevado hover:text-realce"
                  >
                    ver os {total} textos do módulo
                  </a>
                )}
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}

function LinhaDoModulo({
  material,
  lido,
  aoAlternar,
}: {
  material: Material
  lido: boolean
  aoAlternar: () => void
}) {
  const notebook = material.formato === "notebook"

  return (
    <div className="group flex items-center gap-2 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-elevado">
      <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-borda text-fraco">
        {notebook ? <NotebookPen className="size-3.5" /> : <BookOpen className="size-3.5" />}
      </span>

      <a href={enderecos.leitura(material.apelido)} className="min-w-0 flex-1">
        <span className="block truncate text-[13px] text-texto group-hover:text-realce">
          {material.titulo}
        </span>
        <span className="block text-[11px] text-fraco">
          {notebook ? "Notebook" : "Leitura"} · {material.minutos} min
        </span>
      </a>

      <button
        type="button"
        onClick={aoAlternar}
        aria-pressed={lido}
        aria-label={lido ? `Desmarcar ${material.titulo}` : `Marcar ${material.titulo} como lido`}
        className={
          "grid size-6 shrink-0 place-items-center rounded-full border transition-colors " +
          (lido
            ? "border-realce bg-realce text-fundo"
            : "border-borda-forte text-transparent hover:border-realce hover:text-fraco")
        }
      >
        <Check className="size-3.5" />
      </button>
    </div>
  )
}

/** Cabeçalho compacto de um módulo, usado na página do tópico. */
export function ResumoDoModulo({ topico }: { topico: Topico }) {
  const { lidos } = useProgresso()
  const concluidos = topico.materiais.filter((material) => lidos.has(material.apelido)).length
  const total = topico.materiais.length

  return (
    <div className="rounded-[14px] border border-borda bg-superficie/70 p-4">
      <div className="flex items-center justify-between text-xs text-suave">
        <span>Progresso do módulo</span>
        <span className="tabular-nums text-realce">
          {total ? Math.round((concluidos / total) * 100) : 0}%
        </span>
      </div>

      <div className="mt-2.5">
        <Barra valor={total ? concluidos / total : 0} />
      </div>

      <p className="mt-2 text-[11px] text-fraco">
        {concluidos} de {total} leituras concluídas
      </p>
    </div>
  )
}
