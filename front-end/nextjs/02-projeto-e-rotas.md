# 2. Criando o projeto, rotas por pastas e arquivos especiais

## Criando um projeto

Pré-requisito: Node.js 20.9 ou mais novo (este material usa o 22).

```bash
npx create-next-app@latest meu-site
```

As respostas padrão já trazem: TypeScript, Tailwind CSS, ESLint, App Router, Turbopack, **Cache Components** e o alias `@/` para imports.

```bash
cd meu-site && npm run dev
```

| Script | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento em `http://localhost:3000` |
| `npm run build` | Gera a versão de produção **e valida** o projeto (tipos, prerenderização, cache) |
| `npm start` | Roda a versão de produção (depois do build) |
| `npm run lint` | ESLint (no Next.js 16 o antigo `next lint` foi removido; o script chama o `eslint` direto) |

> 💡 **Rode `npm run build` com frequência.** No Next.js 16 o build é o "fiscal" do projeto: ele acusa dados lidos no lugar errado, `generateStaticParams` vazio e configurações incompatíveis. Vários erros deste material só apareceram no build.

### Estrutura

```
meu-site/
├── app/                  rotas: cada pasta é um pedaço da URL
│   ├── layout.tsx        layout raiz (obrigatório: <html> e <body>)
│   ├── page.tsx          a página "/"
│   ├── globals.css       estilos globais (Tailwind)
│   └── favicon.ico
├── public/               arquivos servidos como estão (/logo.png)
├── next.config.ts        configuração (cacheComponents: true...)
├── proxy.ts              (opcional) roda antes das requisições
├── AGENTS.md             aviso para usar a documentação da versão instalada
└── tsconfig.json
```

---

## Rotas = pastas

```
app/
├── page.tsx                    →  /
├── sobre/page.tsx              →  /sobre
├── blog/
│   ├── page.tsx                →  /blog
│   └── [slug]/page.tsx         →  /blog/qualquer-coisa   (rota dinâmica)
├── tags/[tag]/page.tsx         →  /tags/react
├── api/links/route.ts          →  /api/links             (API, sem HTML)
└── (marketing)/precos/page.tsx →  /precos                (grupo: o "(...)" não entra na URL)
```

- Uma **pasta** é um segmento da URL; ela só vira página se tiver um `page.tsx`.
- **`[nome]`** cria um segmento dinâmico. `[...partes]` pega vários segmentos (`/docs/a/b/c`).
- **`(grupo)`** organiza pastas (ou dá layouts diferentes a grupos de páginas) sem mudar a URL.
- Pastas começando com `_` (`_componentes`) são privadas: nunca viram rota.
- Arquivos que não são especiais (componentes, utilitários) podem ficar dentro de `app/` ao lado da página que os usa, sem virar rota.

### Página e layout

```tsx
// app/layout.tsx: envolve TODAS as páginas
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>
        <header>...menu...</header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```

```tsx
// app/sobre/page.tsx
export default function Sobre() {
  return <h1>Sobre</h1>;
}
```

- O **layout não renderiza de novo** ao navegar: o menu fica, só o `{children}` troca. Estado dentro do layout é preservado.
- Layouts se **aninham**: `app/blog/layout.tsx` fica dentro do `app/layout.tsx` e envolve todas as páginas de `/blog`.
- `LayoutProps<"/">` e `PageProps<"/blog/[slug]">` são tipos **globais** gerados pelo Next.js a partir das suas pastas (sem import).

### Rotas dinâmicas

```tsx
// app/rotas/[slug]/page.tsx  (do app de exemplos)

// Gera estas páginas no BUILD
export function generateStaticParams() {
  return CURSOS.map((curso) => ({ slug: curso.slug }));
}

export default function PaginaCurso({ params }: PageProps<"/rotas/[slug]">) {
  return (
    <Suspense fallback={<p>Carregando curso…</p>}>
      <DetalheCurso params={params} />
    </Suspense>
  );
}

async function DetalheCurso({ params }: { params: PageProps<"/rotas/[slug]">["params"] }) {
  const { slug } = await params;          // params é uma PROMESSA
  const curso = buscarCurso(slug);
  if (!curso) notFound();                  // mostra o not-found.tsx
  return <h1>{curso.titulo}</h1>;
}
```

Três detalhes que pegam muita gente:

1. **`params` é uma promessa** (desde o Next.js 15). Sempre `await params`.
2. **Leia o `params` dentro de um `<Suspense>`**, como acima. Se a página faz `await params` logo no topo, o Next.js 16.4 mostra no modo de desenvolvimento um aviso ("Insight") de que a navegação não será instantânea. Com o `<Suspense>`, a "casca" da página aparece na hora; para os valores do `generateStaticParams` o HTML completo continua sendo gerado no build. Isso aconteceu no Projeto 1 e está explicado no [capítulo 4](04-dados-cache-streaming.md).
3. **Com Cache Components, o `generateStaticParams` precisa devolver pelo menos um item**, e a opção antiga `export const dynamicParams = false` **não é mais aceita**: o build falha com *"Route segment config dynamicParams is not compatible with nextConfig.cacheComponents. Please remove it."* (aconteceu ao montar o app de exemplos). Valores que não estão na lista são renderizados na hora; trate-os com `notFound()`.

---

## Navegando

```tsx
import Link from "next/link";

<Link href="/blog">Blog</Link>
<Link href={`/blog/${post.slug}`}>{post.titulo}</Link>
```

O `<Link>` troca de página sem recarregar e faz **prefetch**: quando o link aparece na tela, o Next.js já busca a "casca" da página de destino. Por código, num Client Component:

```tsx
"use client";
import { useRouter } from "next/navigation";
const router = useRouter();
router.push("/painel");
```

No servidor (página ou Server Action), use `redirect("/entrar")` de `next/navigation`.

---

## Arquivos especiais

| Arquivo | Para quê |
|---|---|
| `page.tsx` | A página da rota |
| `layout.tsx` | Envolve as páginas da pasta e das subpastas |
| `loading.tsx` | Tela de carregamento enquanto a página da pasta carrega (vira um `<Suspense>` automático) |
| `error.tsx` | Tela de erro da pasta (precisa ser Client Component; recebe `error` e `retry`) |
| `not-found.tsx` | Tela de 404 (para URLs inexistentes e para `notFound()`) |
| `global-error.tsx` | Erro no layout raiz (precisa ter `<html>` e `<body>`) |
| `route.ts` | API (Route Handler): responde GET, POST... sem HTML |
| `template.tsx` | Como o layout, mas recriado a cada navegação |
| `default.tsx` | Usado em rotas paralelas (`@slot`) |

Ordem em que eles envolvem a página:

```
<Layout>
  <ErrorBoundary fallback={<Error />}>        ← error.tsx
    <Suspense fallback={<Loading />}>          ← loading.tsx
      <ErrorBoundary fallback={<NotFound />}>  ← not-found.tsx
        <Page />
```

> ⚠️ O `error.tsx` recebe `{ error, retry }`. O `retry()` busca os dados de novo e tenta renderizar outra vez. Em tutoriais antigos aparece `reset`; ele ainda existe, mas só limpa o erro **sem** buscar de novo.

> ⚠️ **Em produção, a mensagem do erro fica escondida** no `error.tsx` (pode conter dados sensíveis). Aparece só um `digest`, um código para achar o erro nos logs do servidor.

App de exemplos: [exemplos/app/erro/](exemplos/app/erro/) tem uma página que quebra de propósito (com `loading.tsx` e `error.tsx`), e [exemplos/app/not-found.tsx](exemplos/app/not-found.tsx) é o 404.

---

## Exercícios

1. Que pastas e arquivos criam as URLs `/`, `/cursos`, `/cursos/react` e `/cursos/react/aulas/3`?
2. Por que o código abaixo dá erro de tipos no Next.js 16?
   ```tsx
   export default function Page({ params }: { params: { slug: string } }) {
     return <h1>{params.slug}</h1>;
   }
   ```
3. Qual a diferença entre `layout.tsx` e `template.tsx`?
4. Você quer que `/admin` e `/admin/usuarios` tenham um menu lateral que o resto do site não tem. Como organizar?
5. O que acontece se o `generateStaticParams` devolver `[]` num projeto com Cache Components?

<details>
<summary>Ver respostas</summary>

1. `app/page.tsx`, `app/cursos/page.tsx`, `app/cursos/[curso]/page.tsx` e `app/cursos/[curso]/aulas/[aula]/page.tsx`.
2. Porque `params` é uma **promessa**: o tipo correto é `PageProps<"/rota/[slug]">` (ou `{ params: Promise<{ slug: string }> }`) e é preciso `await params`, de preferência num componente dentro de `<Suspense>`.
3. O layout persiste entre navegações (não renderiza de novo, mantém estado). O template é recriado a cada navegação (útil para animações de entrada ou para zerar estado).
4. Criar `app/admin/layout.tsx` com o menu lateral. Ele envolve todas as páginas dentro de `app/admin/`.
5. O build falha: com Cache Components, `generateStaticParams` precisa devolver pelo menos um conjunto de parâmetros.

</details>

---

⬅️ Anterior: [1. O que é Next.js](01-o-que-e-nextjs.md) · ➡️ Próximo: [3. Server e Client Components](03-server-e-client-components.md)
