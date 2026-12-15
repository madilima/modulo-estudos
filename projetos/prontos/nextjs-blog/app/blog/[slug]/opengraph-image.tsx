// Imagem que aparece quando o link do post é compartilhado (WhatsApp, LinkedIn...).
// É gerada no build, uma por post, a partir de JSX.
import { ImageResponse } from "next/og";
import { buscarPost, formatarData, listarPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

export const alt = "Capa do post";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return listarPosts().map((post) => ({ slug: post.slug }));
}

export default async function Imagem({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = buscarPost(slug);

  // ImageResponse só entende um subconjunto de CSS (flexbox, estilos inline)
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #4c1d95, #7c3aed)",
          color: "white",
        }}
      >
        {/* Sem emoji: a fonte padrão do ImageResponse não tem os desenhos de emoji.
            E um texto só por div: div com vários "pedaços" de texto precisa de display flex */}
        <div style={{ fontSize: 32, opacity: 0.8 }}>{SITE.nome}</div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>{post?.titulo ?? SITE.nome}</div>
        <div style={{ fontSize: 28, opacity: 0.8 }}>
          {post ? `${formatarData(post.data)} · ${post.tags.map((t) => `#${t}`).join(" ")}` : SITE.descricao}
        </div>
      </div>
    ),
    size,
  );
}
