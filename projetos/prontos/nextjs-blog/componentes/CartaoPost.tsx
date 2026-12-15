// Server Component reaproveitado nas listas de posts
import Link from "next/link";
import { formatarData, type ResumoPost } from "@/lib/posts";
import { ListaTags } from "./ListaTags";

export function CartaoPost({ post }: { post: ResumoPost }) {
  return (
    <article className="border-b border-zinc-200 py-6 last:border-0 dark:border-zinc-800">
      <p className="text-sm text-zinc-500">
        <time dateTime={post.data}>{formatarData(post.data)}</time> · {post.minutos} min de leitura
      </p>
      <h2 className="mt-1 text-xl font-semibold">
        <Link href={`/blog/${post.slug}`} className="hover:text-violet-600">
          {post.titulo}
        </Link>
      </h2>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">{post.resumo}</p>
      <ListaTags tags={post.tags} />
    </article>
  );
}
