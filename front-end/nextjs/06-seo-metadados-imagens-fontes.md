# 6. SEO, metadados, imagens, fontes e estilos

Um dos maiores motivos para usar Next.js é aparecer bem no Google e nas redes sociais. O [Projeto 1 (blog)](../../projetos/prontos/nextjs-blog/README.md) usa tudo deste capítulo.

## Metadados: `<title>`, descrição e redes sociais

### Estáticos: `export const metadata`

```tsx
// app/layout.tsx: herdado por todas as páginas
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),   // transforma caminhos relativos em URLs completas
  title: { default: "Caderno Dev", template: "%s · Caderno Dev" },
  description: "Anotações de estudo sobre React, Next.js, COBOL e boas práticas.",
  openGraph: { siteName: "Caderno Dev", locale: "pt_BR", type: "website" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};
```

```tsx
// app/sobre/page.tsx
export const metadata: Metadata = { title: "Sobre" };   // vira "Sobre · Caderno Dev"
```

### Dinâmicos: `generateMetadata`

```tsx
// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = buscarPost(slug);
  if (!post) return {};
  return {
    title: post.titulo,
    description: post.resumo,
    alternates: { canonical: `/blog/${post.slug}` },   // a URL "oficial" da página
    openGraph: { type: "article", publishedTime: post.data, tags: post.tags },
  };
}
```

| Campo | Para quê |
|---|---|
| `title`, `description` | O que aparece no Google |
| `openGraph` | Título, descrição e imagem ao compartilhar no WhatsApp, LinkedIn, Facebook |
| `twitter` | O mesmo para o X/Twitter |
| `alternates.canonical` | Evita conteúdo duplicado (a mesma página em várias URLs) |
| `robots` | `{ index: false }` em páginas que não devem aparecer no Google (login, painel) |
| `metadataBase` | Base para transformar `/imagem.png` em `https://seusite.com/imagem.png` |

---

## Arquivos de SEO

| Arquivo | Gera | No blog |
|---|---|---|
| `app/sitemap.ts` | `/sitemap.xml`: lista de páginas para os buscadores | Páginas fixas + uma por post + uma por tag |
| `app/robots.ts` | `/robots.txt`: o que pode ser visitado e onde está o sitemap | Libera tudo e aponta o sitemap |
| `opengraph-image.tsx` | A imagem de compartilhamento | Uma por post, gerada no build |
| `icon.png`, `favicon.ico` | Ícones | `app/favicon.ico` |
| `manifest.ts` | Manifesto de PWA | — |

```ts
// app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  return listarPosts().map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastModified: post.data,
    changeFrequency: "monthly",
    priority: 0.8,
  }));
}
```

### Imagem de compartilhamento gerada com JSX

```tsx
// app/blog/[slug]/opengraph-image.tsx
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Imagem({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = buscarPost(slug);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column",
                    justifyContent: "space-between", padding: 72, color: "white",
                    background: "linear-gradient(135deg, #4c1d95, #7c3aed)" }}>
        <div style={{ fontSize: 32 }}>{SITE.nome}</div>
        <div style={{ fontSize: 68, fontWeight: 700 }}>{post?.titulo}</div>
      </div>
    ),
    size,
  );
}
```

Duas pegadinhas encontradas ao montar o blog:

1. O `ImageResponse` entende só um **subconjunto** de CSS (basicamente flexbox e estilos inline). Uma `<div>` com mais de um "pedaço" de texto, como `📓 {SITE.nome}`, **quebrou o build**: *"Expected `<div>` to have explicit display: flex ... if it has more than one child node"*. Solução: juntar numa string só (`{\`... ${SITE.nome}\`}`) ou usar `display: "flex"`.
2. A fonte padrão não tem **emoji**: o 📓 saiu como um quadrado. Para usar emoji ou uma fonte da marca, carregue a fonte e passe em `fonts` (veja a documentação do `ImageResponse`).

### Dados estruturados (JSON-LD)

Ajudam o Google a entender que a página é um artigo, um produto, uma receita... e podem gerar resultados com mais destaque:

```tsx
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.titulo,
  datePublished: post.data,
  author: { "@type": "Person", name: SITE.autora },
};

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
/>
```

O `replace` impede que um `</script>` dentro dos dados feche a tag antes da hora (uma forma de injeção de código).

---

## Imagens: `next/image`

```tsx
import Image from "next/image";

<Image src="/foto.jpg" alt="Descrição da foto" width={800} height={600} />
<Image src={produto.imagem} alt={produto.nome} width={300} height={300} />
```

O que ele faz sozinho:
- gera versões menores e em formatos modernos (WebP/AVIF) conforme a tela;
- **lazy loading** (só carrega quando a imagem vai aparecer);
- reserva o espaço (`width`/`height`), evitando que o texto "pule" (*layout shift*).

Imagens de **outros domínios** precisam ser liberadas no `next.config.ts`:

```ts
const nextConfig: NextConfig = {
  images: { remotePatterns: [new URL("https://cdn.dummyjson.com/**")] },
};
```

Use `preload` na imagem principal da página, a primeira que aparece. (No Next.js 16, o antigo `priority` ficou **obsoleto**, embora a página de boas-vindas do `create-next-app` ainda o use.)

---

## Fontes: `next/font`

```tsx
import { Geist } from "next/font/google";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

<html className={geist.variable}>
```

A fonte é baixada **no build** e servida pelo próprio site: sem pedir ao Google a cada visita (melhor para privacidade e velocidade) e sem o texto "piscar" quando a fonte carrega. Para fontes próprias, use `next/font/local`.

---

## Estilos

O `create-next-app` já configura o **Tailwind CSS v4**. No Next.js 16.4, ele é ligado por um *loader* do Turbopack no `next.config.ts`, e o CSS global começa com:

```css
@import "tailwindcss";
```

Também funcionam: CSS global (importado no `layout.tsx`), **CSS Modules** (`Componente.module.css`) e Sass. Bibliotecas de CSS-in-JS que dependem de JavaScript no navegador têm limitações com Server Components.

> 💡 HTML que vem pronto de outra fonte (como o Markdown do blog) não tem classes do Tailwind. O blog estiliza esse conteúdo com uma classe `.conteudo-post` no CSS global. Outra opção é o plugin `@tailwindcss/typography` (classe `prose`).

---

## Checklist de SEO

- [ ] `title` e `description` únicos em cada página
- [ ] `metadataBase` com o domínio real (variável `NEXT_PUBLIC_SITE_URL` no deploy)
- [ ] Imagem de Open Graph (fixa ou gerada)
- [ ] `sitemap.ts` e `robots.ts`
- [ ] URL canônica em páginas que podem ter várias URLs
- [ ] `robots: { index: false }` em login, painel e páginas de erro
- [ ] HTML semântico (`<h1>` único, `<article>`, `<nav>`, `<time>`)
- [ ] `alt` em todas as imagens
- [ ] Páginas de conteúdo estáticas ou em cache (rápidas)

---

## Exercícios

1. Qual a diferença entre `export const metadata` e `generateMetadata`?
2. Para que serve o `metadataBase`?
3. Como impedir que a página `/painel` apareça no Google?
4. Por que o JSON-LD usa `.replace(/</g, "\\u003c")`?
5. Que vantagens o `next/image` traz em relação a um `<img>` comum?

<details>
<summary>Ver respostas</summary>

1. `metadata` é um objeto fixo; `generateMetadata` é uma função que pode buscar dados (ex.: o título do post a partir do `slug`).
2. Para transformar caminhos relativos (como `/blog/x/opengraph-image`) em URLs absolutas, exigidas pelas redes sociais e pelo sitemap.
3. `export const metadata = { robots: { index: false } }` na página (e, se for o caso, deixá-la fora do sitemap).
4. Para que um texto com `</script>` dentro dos dados não feche a tag `<script>` antes da hora, o que permitiria injetar código na página.
5. Gera tamanhos e formatos otimizados, carrega sob demanda (lazy loading) e reserva o espaço da imagem, evitando que a página "pule" enquanto carrega.

</details>

---

⬅️ Anterior: [5. Server Actions, Route Handlers e proxy](05-actions-route-handlers-proxy.md) · ➡️ Próximo: [7. Autenticação, variáveis de ambiente e deploy](07-autenticacao-env-deploy.md)
