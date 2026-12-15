import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ListaTags } from "@/componentes/ListaTags";
import { buscarPost, formatarData, listarPosts, paraHtml, vizinhos } from "@/lib/posts";
import { SITE } from "@/lib/site";

// Uma página HTML por post, gerada no build
export function generateStaticParams() {
  return listarPosts().map((post) => ({ slug: post.slug }));
}

// Título, descrição e dados para redes sociais de CADA post
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = buscarPost(slug);
  if (!post) return {};

  return {
    title: post.titulo,
    description: post.resumo,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.titulo,
      description: post.resumo,
      publishedTime: post.data,
      authors: [SITE.autora],
      tags: post.tags,
    },
  };
}

// A página NÃO espera o params: ela passa a promessa adiante, para dentro de um
// <Suspense>. Assim a "casca" da página fica pronta na hora ao navegar, e o
// Next.js 16 não acusa a navegação como lenta. Para os posts conhecidos
// (generateStaticParams), o HTML completo continua sendo gerado no build.
export default function PaginaPost({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<EsqueletoPost />}>
      <ConteudoPost params={params} />
    </Suspense>
  );
}

function EsqueletoPost() {
  return (
    <div className="animate-pulse space-y-4" aria-label="Carregando post">
      <div className="h-4 w-40 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-10 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="h-4 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />
    </div>
  );
}

async function ConteudoPost({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  const post = buscarPost(slug);
  if (!post) notFound();

  const { maisNovo, maisAntigo } = vizinhos(post.slug);

  // Dados estruturados (JSON-LD): ajudam o Google a entender que é um artigo
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.titulo,
    description: post.resumo,
    datePublished: post.data,
    author: { "@type": "Person", name: SITE.autora },
    url: `${SITE.url}/blog/${post.slug}`,
  };

  return (
    <article>
      <script
        type="application/ld+json"
        // o replace evita que um "</script>" no texto feche a tag antes da hora
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <p className="text-sm text-zinc-500">
        <time dateTime={post.data}>{formatarData(post.data)}</time> · {post.minutos} min de leitura
      </p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight">{post.titulo}</h1>
      <ListaTags tags={post.tags} />

      {/* HTML gerado do Markdown no servidor (conteúdo nosso, confiável) */}
      <div className="conteudo-post mt-8" dangerouslySetInnerHTML={{ __html: paraHtml(post.markdown) }} />

      <nav className="mt-12 grid gap-4 border-t border-zinc-200 pt-6 text-sm sm:grid-cols-2 dark:border-zinc-800">
        {maisAntigo ? (
          <Link href={`/blog/${maisAntigo.slug}`} className="hover:text-violet-600">
            ← {maisAntigo.titulo}
          </Link>
        ) : (
          <span />
        )}
        {maisNovo && (
          <Link href={`/blog/${maisNovo.slug}`} className="text-right hover:text-violet-600">
            {maisNovo.titulo} →
          </Link>
        )}
      </nav>
    </article>
  );
}
