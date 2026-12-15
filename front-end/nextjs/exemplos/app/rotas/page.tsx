// app/rotas/page.tsx  →  URL /rotas
import type { Metadata } from "next";
import Link from "next/link";
import { CURSOS } from "@/lib/cursos";

export const metadata: Metadata = { title: "Rotas" };

export default function PaginaRotas() {
  return (
    <>
      <h1 className="text-2xl font-bold">Rotas por pastas</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Cada pasta dentro de <code>app/</code> é um pedaço da URL, e o arquivo <code>page.tsx</code> torna o
        caminho acessível. A pasta <code>[slug]</code> é uma rota <strong>dinâmica</strong>.
      </p>
      <ul className="mt-4 list-disc pl-6">
        {CURSOS.map((curso) => (
          <li key={curso.slug}>
            {/* <Link> navega sem recarregar a página e pré-carrega o destino */}
            <Link href={`/rotas/${curso.slug}`} className="text-indigo-600 underline dark:text-indigo-400">
              {curso.titulo}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/rotas/fortran" className="text-indigo-600 underline dark:text-indigo-400">
            Um curso que não existe (404)
          </Link>
        </li>
      </ul>
    </>
  );
}
