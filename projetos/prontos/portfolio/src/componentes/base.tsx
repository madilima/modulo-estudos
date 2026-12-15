import type { ReactNode } from "react"
import { corDaLinguagem } from "../lib/formato"

/** Peças pequenas repetidas em todo o site. */

export function Etiqueta({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-borda bg-elevado px-2.5 py-0.5 text-[11px] tracking-wide text-suave">
      {children}
    </span>
  )
}

export function Rotulo({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-fraco">{children}</p>
  )
}

export function PontoLinguagem({ linguagem }: { linguagem: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-suave">
      <span
        aria-hidden
        className="size-2.5 rounded-full"
        style={{ background: corDaLinguagem(linguagem) }}
      />
      {linguagem}
    </span>
  )
}

export function Cartao({
  children,
  className = "",
  destaque = false,
}: {
  children: ReactNode
  className?: string
  destaque?: boolean
}) {
  return (
    <div
      className={
        "rounded-[14px] border bg-superficie/70 backdrop-blur-[2px] transition-colors duration-200 " +
        (destaque ? "border-realce/40 " : "border-borda hover:border-borda-forte ") +
        className
      }
    >
      {children}
    </div>
  )
}

/** Barra de progresso do caderno (quantos textos do módulo já foram lidos). */
export function Barra({ valor }: { valor: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-elevado">
      <div
        className="h-full rounded-full bg-realce transition-[width] duration-500 ease-out"
        style={{ width: `${Math.round(valor * 100)}%` }}
      />
    </div>
  )
}

export function TituloSecao({
  rotulo,
  titulo,
  acao,
}: {
  rotulo: string
  titulo: string
  acao?: ReactNode
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <Rotulo>{rotulo}</Rotulo>
        <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-texto">{titulo}</h2>
      </div>
      {acao}
    </div>
  )
}
