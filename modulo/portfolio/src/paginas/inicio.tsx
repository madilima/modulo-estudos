import type { ReactNode } from "react"
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react"
import { Feed } from "../componentes/feed"
import { Modulos } from "../componentes/modulos"
import { Cartao, Rotulo } from "../componentes/base"
import { indice, perfil, topicos, totais } from "../lib/dados"
import { duracao, numero } from "../lib/formato"
import { useProgresso } from "../lib/progresso"
import { enderecos } from "../lib/rota"

export function Inicio() {
  return (
    <>
      <Abertura />

      <div className="mx-auto grid max-w-5xl gap-10 px-5 pb-24 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Feed />

        <aside className="flex flex-col gap-8 lg:sticky lg:top-20 lg:h-fit">
          <div>
            <div className="mb-4 flex items-baseline justify-between">
              <h2 className="text-lg font-semibold tracking-tight">Caderno</h2>
              <ProgressoGeral />
            </div>
            <Modulos />
          </div>

          <Contato />
        </aside>
      </div>
    </>
  )
}

function Abertura() {
  return (
    <section className="mx-auto max-w-5xl px-5 pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="animar-entrada">
        <Rotulo>Caderno de estudos &amp; portfólio</Rotulo>

        <h1 className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.15] tracking-tight sm:text-5xl">
          {perfil.nomeCompleto.split(" ").slice(0, 2).join(" ")}
          <span className="text-fraco"> — </span>
          <span className="text-realce">{perfil.papel.toLowerCase()}</span>
        </h1>

        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-suave">{perfil.bio}</p>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              document.getElementById("feed")?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="rounded-full bg-realce px-4 py-2 text-sm font-medium text-fundo transition-opacity hover:opacity-90"
          >
            Ver o feed
          </button>
          <a
            href={enderecos.projetos}
            className="rounded-full border border-borda px-4 py-2 text-sm text-suave transition-colors hover:border-borda-forte hover:text-texto"
          >
            Projetos
          </a>
          <a
            href={perfil.portfolio}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm text-suave transition-colors hover:text-realce"
          >
            madu.dev
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-borda bg-borda sm:grid-cols-4">
        <Numero titulo="Textos escritos" valor={numero(totais.textos)} />
        <Numero titulo="Módulos" valor={String(totais.topicos)} />
        <Numero titulo="Projetos e exemplos" valor={String(totais.projetos)} />
        <Numero titulo="Leitura acumulada" valor={duracao(totais.minutos)} />
      </dl>
    </section>
  )
}

function Numero({ titulo, valor }: { titulo: string; valor: string }) {
  return (
    <div className="bg-superficie/80 px-4 py-4">
      <dt className="text-[11px] uppercase tracking-[0.14em] text-fraco">{titulo}</dt>
      <dd className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-texto">{valor}</dd>
    </div>
  )
}

function ProgressoGeral() {
  const { lidos } = useProgresso()
  const total = totais.textos
  const feitos = topicos.reduce(
    (soma, topico) => soma + topico.materiais.filter((m) => lidos.has(m.apelido)).length,
    0
  )

  return (
    <span className="text-xs tabular-nums text-fraco">
      {feitos}/{total} lidos
    </span>
  )
}

function Contato() {
  return (
    <Cartao className="p-4">
      <Rotulo>Contato</Rotulo>

      <p className="mt-2 text-sm text-suave">
        O repositório inteiro está aberto — resumos, exercícios e projetos.
      </p>

      <div className="mt-3 flex flex-col gap-1.5">
        <Link href={perfil.github} icone={<Github className="size-3.5" />} texto="github.com/madilima" />
        <Link
          href={perfil.linkedin}
          icone={<Linkedin className="size-3.5" />}
          texto="linkedin.com/in/madi-pereira"
        />
        <Link
          href={`mailto:${perfil.email}`}
          icone={<Mail className="size-3.5" />}
          texto={perfil.email}
        />
      </div>

      <p className="mt-4 border-t border-borda pt-3 text-[11px] text-fraco">
        Conteúdo gerado a partir dos arquivos do repositório em {indice.geradoEm}.
      </p>
    </Cartao>
  )
}

function Link({ href, icone, texto }: { href: string; icone: ReactNode; texto: string }) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="group flex items-center gap-2 text-sm text-suave transition-colors hover:text-realce"
    >
      <span className="text-fraco transition-colors group-hover:text-realce">{icone}</span>
      {texto}
    </a>
  )
}
