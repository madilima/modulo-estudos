// app/rotas/[slug]/page.tsx  →  URLs /rotas/react, /rotas/nextjs, /rotas/cobol...
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { buscarCurso, CURSOS } from "@/lib/cursos";

// Gera estas páginas no BUILD (HTML pronto, servido na hora).
// Com Cache Components, precisa devolver pelo menos um item.
export function generateStaticParams() {
  return CURSOS.map((curso) => ({ slug: curso.slug }));
}

// Título da aba diferente para cada curso (bom para SEO e para o usuário)
export async function generateMetadata({ params }: PageProps<"/rotas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const curso = buscarCurso(slug);
  return curso ? { title: curso.titulo, description: curso.resumo } : {};
}

// params é uma PROMESSA desde o Next.js 15.
// Em vez de esperar por ela aqui em cima, a página passa a promessa para um
// componente dentro de <Suspense>: a "casca" aparece na hora ao navegar.
export default function PaginaCurso({ params }: PageProps<"/rotas/[slug]">) {
  return (
    <Suspense fallback={<p className="animate-pulse text-zinc-500">Carregando curso…</p>}>
      <DetalheCurso params={params} />
    </Suspense>
  );
}

async function DetalheCurso({ params }: { params: PageProps<"/rotas/[slug]">["params"] }) {
  const { slug } = await params;
  const curso = buscarCurso(slug);
  if (!curso) notFound(); // mostra o not-found.tsx mais próximo

  return (
    <article>
      <Link href="/rotas" className="text-sm text-indigo-600 dark:text-indigo-400">
        ← Todos os cursos
      </Link>
      <h1 className="mt-2 text-3xl font-bold">{curso.titulo}</h1>
      <p className="mt-2">{curso.resumo}</p>
      <p className="mt-4 text-sm text-zinc-500">
        Carga horária: {curso.horas}h · parâmetro <code>slug</code> = <code>{slug}</code>
      </p>
    </article>
  );
}
