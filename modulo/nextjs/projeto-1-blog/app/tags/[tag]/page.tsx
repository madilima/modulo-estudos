import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CartaoPost } from "@/componentes/CartaoPost";
import { listarTags, postsDaTag } from "@/lib/posts";

export function generateStaticParams() {
  return listarTags().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps<"/tags/[tag]">): Promise<Metadata> {
  const { tag } = await params;
  return { title: `#${tag}`, description: `Posts sobre ${tag}.` };
}

export default function PaginaTag({ params }: PageProps<"/tags/[tag]">) {
  return (
    <Suspense fallback={<p className="animate-pulse text-zinc-500">Carregando posts…</p>}>
      <PostsDaTag params={params} />
    </Suspense>
  );
}

async function PostsDaTag({ params }: { params: PageProps<"/tags/[tag]">["params"] }) {
  const { tag } = await params;
  const posts = postsDaTag(tag);
  if (posts.length === 0) notFound();

  return (
    <>
      <h1 className="text-3xl font-bold">#{tag}</h1>
      <p className="mt-1 text-zinc-500">
        {posts.length} {posts.length === 1 ? "post" : "posts"}
      </p>
      {posts.map((post) => (
        <CartaoPost key={post.slug} post={post} />
      ))}
    </>
  );
}
