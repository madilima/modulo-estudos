// Route Handler em /feed.xml: o feed RSS do blog.
// Não usa nada da requisição, então é gerado uma vez no build (estático).
import { listarPosts } from "@/lib/posts";
import { SITE } from "@/lib/site";

// Escapa caracteres especiais do XML
const xml = (texto: string) =>
  texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const itens = listarPosts()
    .map(
      (post) => `
    <item>
      <title>${xml(post.titulo)}</title>
      <link>${SITE.url}/blog/${post.slug}</link>
      <guid>${SITE.url}/blog/${post.slug}</guid>
      <pubDate>${new Date(`${post.data}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${xml(post.resumo)}</description>
    </item>`,
    )
    .join("");

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xml(SITE.nome)}</title>
    <link>${SITE.url}</link>
    <description>${xml(SITE.descricao)}</description>
    <language>pt-BR</language>${itens}
  </channel>
</rss>`;

  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
