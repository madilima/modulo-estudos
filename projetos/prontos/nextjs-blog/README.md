# Mini Projeto 1: Blog em Markdown (Caderno Dev)

Um blog completo e **100% estático**: os posts são arquivos Markdown na pasta `conteudo/posts/`, transformados em páginas HTML no build. Tem página de cada post, tags, busca, feed RSS, sitemap, robots.txt e uma **imagem de compartilhamento gerada para cada post**.

É o tipo de site em que o Next.js brilha: rápido, barato de hospedar e bem posicionado no Google.

## O que você pratica

| Conceito | Onde | Capítulo |
|---|---|---|
| Rotas por pastas e rotas dinâmicas (`[slug]`, `[tag]`) | `app/` | [2](../../../front-end/nextjs/02-projeto-e-rotas.md) |
| `generateStaticParams` (uma página por post e por tag, no build) | `app/blog/[slug]/page.tsx`, `app/tags/[tag]/page.tsx` | [2](../../../front-end/nextjs/02-projeto-e-rotas.md) |
| `params` lido dentro de `<Suspense>` (navegação instantânea) | `app/blog/[slug]/page.tsx` | [4](../../../front-end/nextjs/04-dados-cache-streaming.md) |
| Server Component lendo arquivos (`fs`) + camada de dados com `server-only` | `lib/posts.ts` | [3](../../../front-end/nextjs/03-server-e-client-components.md) |
| Client Component recebendo dados por props (busca) | `app/blog/busca-posts.tsx` | [3](../../../front-end/nextjs/03-server-e-client-components.md) |
| Metadados fixos e `generateMetadata` (título, descrição, Open Graph, canonical) | `app/layout.tsx`, páginas | [6](../../../front-end/nextjs/06-seo-metadados-imagens-fontes.md) |
| Imagem de compartilhamento com `ImageResponse` | `app/blog/[slug]/opengraph-image.tsx` | [6](../../../front-end/nextjs/06-seo-metadados-imagens-fontes.md) |
| `sitemap.ts` e `robots.ts` | `app/` | [6](../../../front-end/nextjs/06-seo-metadados-imagens-fontes.md) |
| Dados estruturados (JSON-LD `BlogPosting`) | `app/blog/[slug]/page.tsx` | [6](../../../front-end/nextjs/06-seo-metadados-imagens-fontes.md) |
| Route Handler estático (feed RSS) | `app/feed.xml/route.ts` | [5](../../../front-end/nextjs/05-actions-route-handlers-proxy.md) |
| `next/font`, Tailwind, estilos para HTML vindo do Markdown | `app/layout.tsx`, `app/globals.css` | [6](../../../front-end/nextjs/06-seo-metadados-imagens-fontes.md) |
| Testes com Vitest (funções puras e leitura dos posts) | `lib/posts.test.ts` | [7](../../../front-end/nextjs/07-autenticacao-env-deploy.md) |

## Como rodar

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

```bash
npm run build
```

Para publicar com o domínio certo nos metadados, no sitemap e no RSS, defina a variável `NEXT_PUBLIC_SITE_URL` (ex.: `https://meublog.vercel.app`). Sem ela, o padrão é `http://localhost:3000`.

### Resultado do build

```
Route (app)
┌ ○ /
├ ○ /blog
├   /blog/[slug]
│ ├ ○ /blog/commits-pequenos
│ ├ ○ /blog/cache-components-no-next-16
│ └ ...
├   /blog/[slug]/opengraph-image
│ ├ ● /blog/commits-pequenos/opengraph-image
│ └ ...
├ ○ /feed.xml
├ ○ /robots.txt
├ ○ /sitemap.xml
├ ○ /sobre
├ ○ /tags
└   /tags/[tag]
  ├ ○ /tags/boas-praticas
  └ ...

✓ Generating static pages (31/31)
```

Tudo estático: pode ser servido de uma CDN, sem servidor rodando código a cada visita.

---

## Escrevendo um post

Crie um arquivo em `conteudo/posts/` (o nome do arquivo vira a URL):

````markdown
---
titulo: Meu novo post
data: 2026-10-20
resumo: Uma frase que aparece na lista e no Google.
tags: react, boas-praticas
---

Texto em **Markdown**, com `código`, listas, tabelas e blocos:

```ts
const total = itens.reduce((s, i) => s + i.preco, 0)
```
````

- `rascunho: true` esconde o post do site (há um exemplo: `rascunho-testes-no-next.md`).
- O tempo de leitura é calculado sozinho (200 palavras por minuto).
- As tags são normalizadas: `Boas Práticas` vira `boas-praticas`.

---

## Estrutura

```
projeto-1-blog/
├── conteudo/posts/*.md          os posts
├── lib/
│   ├── frontmatter.ts           lê o cabeçalho do Markdown (funções puras)
│   ├── posts.ts                 camada de dados: listar, buscar, tags, vizinhos, Markdown → HTML
│   ├── site.ts                  nome, descrição, autora, URL
│   └── posts.test.ts            testes
├── componentes/                 CartaoPost, ListaTags
└── app/
    ├── layout.tsx               metadados padrão, cabeçalho, rodapé
    ├── page.tsx                 início: posts recentes e tags
    ├── blog/page.tsx            todos os posts + <BuscaPosts> (Client Component)
    ├── blog/[slug]/page.tsx     o post (metadados, JSON-LD, anterior/próximo)
    ├── blog/[slug]/opengraph-image.tsx
    ├── tags/page.tsx, tags/[tag]/page.tsx
    ├── sobre/page.tsx
    ├── sitemap.ts, robots.ts
    ├── feed.xml/route.ts        RSS
    └── not-found.tsx
```

---

## Problemas encontrados ao montar (e como foram resolvidos)

1. **Imagem de compartilhamento quebrava o build.** No `ImageResponse`, uma `<div>` com mais de um "pedaço" de texto (`📓 {SITE.nome}`) exige `display: flex`. Solução: uma string só.
2. **Emoji virava um quadrado na imagem.** A fonte padrão do `ImageResponse` não tem emoji; o emoji foi retirado da imagem.
3. **Aviso "Insight" de navegação lenta** nas páginas de post e de tag, porque o `await params` estava no topo da página. Solução: ler o `params` num componente dentro de `<Suspense>` ([capítulo 4](../../../front-end/nextjs/04-dados-cache-streaming.md)).
4. **Rascunho responde 200, não 404.** Ao abrir a URL de um rascunho, o `notFound()` roda depois que a casca já foi enviada (streaming). O Next.js mostra a página de 404 e acrescenta `<meta name="robots" content="noindex">` (o Google não indexa), mas o status fica 200. É o comportamento documentado.
5. **Conflito ao instalar o Vitest 5** com os tipos do Node 20 do template. Solução: `npm install -D @types/node@22 vitest@5`.

> ⚠️ O HTML dos posts é gerado do Markdown e inserido com `dangerouslySetInnerHTML`. É seguro aqui porque **nós** escrevemos os posts. Se o Markdown viesse de usuários (comentários, por exemplo), seria obrigatório "sanitizar" o HTML (ex.: DOMPurify) para evitar XSS.

---

## Desafios para evoluir

1. **Destaque de sintaxe** nos blocos de código, no build (ex.: com a biblioteca Shiki).
2. **Paginação** da lista de posts (`/blog/pagina/2`), também estática.
3. **Índice do post** (sumário com os `##`) na lateral, com links para as seções.
4. **Posts relacionados** (mesmas tags) no fim de cada post.
5. **MDX:** componentes React dentro dos posts (o Next.js tem suporte oficial, `@next/mdx`).
6. **Publicar na Vercel** com `NEXT_PUBLIC_SITE_URL` e conferir a prévia do link no WhatsApp ou no LinkedIn.
7. **Usar as anotações deste repositório:** apontar o `lib/posts.ts` para as pastas de estudo deste repositório e transformar seu material de estudo num site.
