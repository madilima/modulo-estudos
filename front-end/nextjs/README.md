# Next.js: do básico ao intermediário

Material de estudo de Next.js com teoria, um app com exemplos, exercícios com gabarito e **dois mini projetos** completos e testados.

Versões usadas: **Next.js 16.4 (App Router, Turbopack, Cache Components), React 19.3, Tailwind CSS 4, Zod 4 e Vitest 5**. Todos os apps passaram no build de produção, no lint e nos testes, e foram conferidos no navegador.

> Pré-requisito: o [material de React](../react/README.md). Next.js é React com servidor.

> ⚠️ O Next.js 16 mudou muita coisa (cache, `proxy.ts`, `params` assíncrono). Este material foi escrito lendo a documentação **da versão instalada** (`node_modules/next/dist/docs/`), e cada pegadinha encontrada nos builds está registrada nos capítulos.

## Índice (ordem sugerida de estudo)

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é Next.js, CSR/SSR/SSG/ISR/PPR, história, onde é usado, quando não usar | [01-o-que-e-nextjs.md](01-o-que-e-nextjs.md) |
| 2 | Criando o projeto, rotas por pastas, layouts, rotas dinâmicas, arquivos especiais | [02-projeto-e-rotas.md](02-projeto-e-rotas.md) |
| 3 | Server Components x Client Components, a fronteira `"use client"`, `server-only` | [03-server-e-client-components.md](03-server-e-client-components.md) |
| 4 | **Dados, cache e streaming**: `"use cache"`, `cacheLife`, `connection()`, `<Suspense>`, revalidação | [04-dados-cache-streaming.md](04-dados-cache-streaming.md) |
| 5 | Server Actions com Zod, Route Handlers (API) e `proxy.ts` | [05-actions-route-handlers-proxy.md](05-actions-route-handlers-proxy.md) |
| 6 | SEO: metadados, sitemap, robots, imagem de compartilhamento, JSON-LD, imagens e fontes | [06-seo-metadados-imagens-fontes.md](06-seo-metadados-imagens-fontes.md) |
| 7 | Autenticação (cookie assinado), variáveis de ambiente, testes e deploy | [07-autenticacao-env-deploy.md](07-autenticacao-env-deploy.md) |
| 8 | Glossário, 14 perguntas de entrevista e próximos passos | [08-glossario-e-entrevista.md](08-glossario-e-entrevista.md) |
| 🛠️ | **Mini Projeto 1: Blog em Markdown (SEO)** | [projeto-1-blog/](../../projetos/prontos/nextjs-blog/README.md) |
| 🛠️ | **Mini Projeto 2: Encurtador de links (full-stack)** | [projeto-2-encurtador/](../../projetos/prontos/nextjs-encurtador/README.md) |

Legenda: **Resposta direta** = o resumo do que importa · ✅ certo / ❌ errado / ⚠️ cuidado / 💡 dica · gabaritos escondidos em "Ver respostas".

---

## Preparando o ambiente

Pré-requisito: **Node.js 20.9 ou mais novo** (este material usa o 22).

Cada pasta é um projeto independente:

```bash
cd modulo/nextjs/exemplos
```

```bash
npm install
```

```bash
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento (`http://localhost:3000`) |
| `npm run build` | Build de produção: **o melhor jeito de achar erros** no Next.js 16 |
| `npm start` | Roda o build de produção |
| `npm run lint` | ESLint |
| `npm test` | Testes (nos dois projetos) |

O Projeto 2 precisa de um arquivo `.env.local` (veja o README dele).

---

## O app de exemplos

| Rota | Capítulo | O que mostra | Código |
|---|---|---|---|
| `/rotas`, `/rotas/[slug]` | 2 | Rotas por pastas, `generateStaticParams`, `generateMetadata`, `notFound()` | `app/rotas/` |
| `/servidor-cliente` | 3 | Server Component lendo dados do servidor + Client Components (contador, painel) | `app/servidor-cliente/` |
| `/dados` | 4 | Estático + `"use cache"` + `connection()` + streaming de um dado lento | `app/dados/page.tsx` |
| `/acoes` | 5 | Livro de visitas: Server Action + Zod + `useActionState` + `updateTag` | `app/acoes/`, `lib/recados.ts` |
| `/api/hora`, `/api/eco` | 5 | Route Handlers GET e POST | `app/api/` |
| `/inicio` | 5 | `proxy.ts` redirecionando para `/` (e acrescentando um cabeçalho) | `proxy.ts` |
| `/erro`, `/erro/quebrado` | 2 | `loading.tsx`, `error.tsx` com `retry()`, `not-found.tsx` | `app/erro/`, `app/not-found.tsx` |

---

## Os dois mini projetos

| | Projeto 1: Blog | Projeto 2: Encurtador de links |
|---|---|---|
| O que faz | Blog com posts em Markdown, tags, busca, RSS, sitemap e imagens de compartilhamento | Encurta links, redireciona contando cliques, painel com login, API JSON |
| Tipo | Site de conteúdo, **100% estático** | App **full-stack** com banco de dados |
| Técnicas principais | `generateStaticParams`, `generateMetadata`, `opengraph-image`, `sitemap.ts`, JSON-LD, Route Handler de RSS, Client Component de busca | Server Actions + Zod, SQLite (`node:sqlite`), Route Handlers (redirect 307 e API), `proxy.ts`, cookie de sessão assinado, `connection()` e `refresh()` |
| Testes | 8 (frontmatter e leitura dos posts) | 14 (validação, token de sessão, banco em memória) |
| Rotas no build | 31 páginas estáticas | Casca estática + partes dinâmicas |

---

## Estrutura da pasta

```
nextjs/
├── README.md                    este índice
├── 01 ... 08-*.md               teoria
├── exemplos/                    app com os exemplos dos capítulos
├── projeto-1-blog/
└── projeto-2-encurtador/
```

Pastas geradas (`node_modules/`, `.next/`) e segredos (`.env.local`) ficam fora do Git pelos `.gitignore` de cada projeto. Os arquivos `AGENTS.md` são criados pelo próprio Next.js e lembram de consultar a documentação da versão instalada.
