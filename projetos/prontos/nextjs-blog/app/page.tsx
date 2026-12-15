import Link from "next/link";
import { CartaoPost } from "@/componentes/CartaoPost";
import { listarResumos, listarTags } from "@/lib/posts";
import { SITE } from "@/lib/site";

export default function Inicio() {
  const recentes = listarResumos().slice(0, 3);
  const tags = listarTags();

  return (
    <>
      <section className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight">Olá! 👋</h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{SITE.descricao}</p>
      </section>

      <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">Posts recentes</h2>
      {recentes.map((post) => (
        <CartaoPost key={post.slug} post={post} />
      ))}
      <Link href="/blog" className="mt-2 inline-block font-medium text-violet-600">
        Ver todos os posts →
      </Link>

      <h2 className="mt-12 text-sm font-semibold uppercase tracking-wide text-zinc-500">Assuntos</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {tags.map(({ tag, quantidade }) => (
          <li key={tag}>
            <Link href={`/tags/${tag}`} className="rounded-lg border border-zinc-200 px-3 py-1 text-sm hover:border-violet-400 dark:border-zinc-800">
              #{tag} <span className="text-zinc-400">{quantidade}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
