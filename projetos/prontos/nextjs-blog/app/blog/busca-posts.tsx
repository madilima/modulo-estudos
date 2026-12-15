"use client";
// A única parte interativa da página: filtra a lista enquanto a pessoa digita.
// Os posts chegam por props, vindos do Server Component (page.tsx).
import Link from "next/link";
import { useState } from "react";
import type { ResumoPost } from "@/lib/posts";

const semAcento = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function BuscaPosts({ posts }: { posts: ResumoPost[] }) {
  const [busca, setBusca] = useState("");
  const termo = semAcento(busca.trim());

  // Valor derivado: nada de useEffect nem de outro useState
  const encontrados = termo
    ? posts.filter((post) => semAcento(`${post.titulo} ${post.resumo} ${post.tags.join(" ")}`).includes(termo))
    : posts;

  return (
    <>
      <input
        type="search"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        placeholder="Buscar por título, resumo ou tag…"
        aria-label="Buscar posts"
        className="mt-6 w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 dark:border-zinc-700 dark:bg-zinc-900"
      />
      <p className="mt-2 text-sm text-zinc-500" aria-live="polite">
        {encontrados.length} de {posts.length} posts
      </p>

      <ul className="mt-4 divide-y divide-zinc-200 dark:divide-zinc-800">
        {encontrados.map((post) => (
          <li key={post.slug} className="py-4">
            <Link href={`/blog/${post.slug}`} className="text-lg font-semibold hover:text-violet-600">
              {post.titulo}
            </Link>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{post.resumo}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
