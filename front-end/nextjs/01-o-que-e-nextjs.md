# 1. O que é Next.js, onde e por que é usado

## O que é

**Next.js** é um **framework** de React, criado pela **Vercel**, para construir sites e aplicações completas. Ele pega o React (que só cuida da interface) e acrescenta o que falta para um produto de verdade:

| O que o Next.js acrescenta | Sem ele, você teria que... |
|---|---|
| **Rotas por pastas** (`app/blog/page.tsx` vira `/blog`) | Configurar o React Router à mão |
| **Renderização no servidor** (HTML pronto) | Aceitar um HTML vazio que o JavaScript preenche depois |
| **Busca de dados no servidor** (banco, APIs, segredos) | Criar e hospedar uma API separada |
| **Server Actions** (formulário chama uma função do servidor) | Escrever rotas de API para cada formulário |
| **Cache e geração estática** | Montar CDN, cache e build de páginas sozinha |
| **SEO** (metadados, sitemap, imagens de compartilhamento) | Muito trabalho manual |
| **Otimização** de imagens, fontes e JavaScript | Configurar ferramentas de build |

**Resposta direta:** React é a biblioteca da interface; Next.js é o "carro inteiro" em volta dela: servidor, rotas, dados, cache e deploy. É hoje a forma mais comum de usar React em produção, e a própria documentação do React recomenda começar projetos novos com um framework como ele.

---

## O problema que ele resolve

Um app React feito só com Vite é uma **SPA**: o servidor manda um HTML praticamente vazio, e o JavaScript monta a tela no navegador.

```html
<!-- O que o Google e o navegador recebem de uma SPA -->
<body>
  <div id="root"></div>
  <script src="/assets/index-a1b2c3.js"></script>
</body>
```

Problemas:
- **SEO:** buscadores e redes sociais podem não ver o conteúdo.
- **Primeira tela lenta:** a pessoa espera baixar e executar o JavaScript para ver qualquer coisa.
- **Segredos expostos:** tudo que está no app vai para o navegador; chaves de API precisam de um servidor à parte.

No Next.js, o servidor manda o **HTML pronto**, com o conteúdo. O JavaScript chega depois, só para as partes interativas.

---

## As formas de renderizar

| Sigla | Nome | Quando a página é gerada | Exemplo |
|---|---|---|---|
| **CSR** | Client-Side Rendering | No navegador, pelo JavaScript | SPA com Vite (o React "puro") |
| **SSR** | Server-Side Rendering | No servidor, **a cada acesso** | Painel com dados da pessoa logada |
| **SSG** | Static Site Generation | No **build**, uma vez | Post de blog, página "Sobre" |
| **ISR** | Incremental Static Regeneration | No build, e **atualizada de tempos em tempos** | Catálogo de produtos |
| **PPR** | Partial Prerendering | Partes estáticas no build + partes dinâmicas a cada acesso, **na mesma página** | Página de produto com carrinho e recomendações |

No Next.js 16, o modo padrão de projetos novos (**Cache Components**) faz **PPR**: cada pedaço da página é estático, em cache ou dinâmico, e o Next.js monta uma "casca" estática que chega na hora, enquanto o resto chega por **streaming**. Isso é o assunto do [capítulo 4](04-dados-cache-streaming.md).

O build mostra o que virou cada rota. Saída real do [Projeto 2](../../projetos/prontos/nextjs-encurtador/README.md):

```
Route (app)
┌ ◐ /                     ← casca estática + números dinâmicos
├ ƒ /[codigo]             ← dinâmico: redireciona e conta o clique
├ ƒ /api/links
├ ○ /entrar               ← 100% estático
├ ○ /nao-encontrado
└ ◐ /painel

○  (Static)             prerendered as static content
◐  (Partial Prerender)  prerendered as static HTML with dynamic server-streamed content
ƒ  (Dynamic)            server-rendered on demand
```

---

## Um pouco de história

| Ano | Marco |
|---|---|
| 2016 | Lançado pela Vercel (na época, ZEIT) |
| 2020 | Geração estática e ISR (Next.js 9.x/10) |
| 2023 | **App Router** estável (Next.js 13.4): pasta `app/`, Server Components, layouts |
| 2024 | Next.js 15: `params` e `cookies()` viram assíncronos, React 19 |
| 2025 | **Next.js 16**: Turbopack como padrão, **Cache Components** (`"use cache"`), `proxy.ts` no lugar do `middleware.ts` |
| 2026 | Next.js 16.x (16.4 neste material): Partial Prefetching e validação de navegação instantânea |

> ⚠️ **Cuidado com tutoriais antigos.** O Next.js muda bastante entre versões. Existem dois "roteadores": o antigo **Pages Router** (pasta `pages/`, `getServerSideProps`) e o atual **App Router** (pasta `app/`). Este material usa só o App Router. Se o tutorial fala em `getStaticProps`, `middleware.ts` ou `export const revalidate = 60`, ele é de outra época.

> 💡 **Documentação dentro do projeto:** o Next.js 16 instala a documentação da sua versão em `node_modules/next/dist/docs/`. O `create-next-app` cria até um `AGENTS.md` avisando que "este não é o Next.js que você conhece" e mandando ler esses arquivos, que estão sempre na versão certa.

---

## Onde é usado

Empresas como **Nike**, **Notion**, **TikTok**, **Twitch**, **Hulu**, **The Washington Post** e a própria **Vercel** aparecem na vitrine oficial de sites feitos com Next.js. No Brasil, aparece muito em vagas de front-end e full-stack, em e-commerces, portais de conteúdo e SaaS.

| Caso de uso | Por que Next.js | Neste material |
|---|---|---|
| **Blogs, portais, documentação** | Páginas estáticas, SEO, imagens de compartilhamento | [Projeto 1 — Blog](../../projetos/prontos/nextjs-blog/README.md) |
| **E-commerce** | Página de produto rápida e indexável + carrinho dinâmico | Desafio do [Projeto 2 de React](../../projetos/prontos/react-loja/README.md) |
| **SaaS e painéis** | Login, dados por usuário, Server Actions | [Projeto 2 — Encurtador](../../projetos/prontos/nextjs-encurtador/README.md) |
| **Sites institucionais e landing pages** | Estático, rápido, fácil de publicar | — |
| **Backend para o frontend (BFF)** | Route Handlers escondem chaves e juntam APIs | Projeto 2 (`/api/links`) |

### Quando NÃO usar Next.js

- Um app que roda **só** atrás de login e não precisa de SEO (um painel interno simples): uma SPA com Vite resolve e é mais simples de hospedar.
- Um site 100% estático e simples: Astro ou até HTML puro podem ser mais leves.
- Quando o backend já existe em outra linguagem e o front só consome a API: dá para usar Next.js, mas Vite também atende.

---

## Next.js x React com Vite

| | **React + Vite** (material de [React](../react/README.md)) | **Next.js** |
|---|---|---|
| Onde roda | Só no navegador | Servidor **e** navegador |
| HTML inicial | Vazio | Pronto, com conteúdo |
| Rotas | React Router (configurado à mão) | Pastas dentro de `app/` |
| Dados | `fetch` no navegador, loaders | Direto no servidor (banco, arquivos, APIs) |
| Formulários | `onSubmit` + chamada à API | Server Actions |
| Segredos | Não pode ter | Ficam no servidor |
| Hospedagem | Qualquer servidor de arquivos estáticos | Precisa de Node.js (ou plataforma como Vercel), ou exportação estática |
| Complexidade | Menor | Maior (servidor, cache, fronteira server/client) |

---

## Revisão

1. Qual a diferença entre React e Next.js?
2. Por que uma SPA tem problemas de SEO?
3. Explique SSR, SSG e ISR com um exemplo de cada.
4. O que é Partial Prerendering?
5. Como saber se um tutorial de Next.js está desatualizado?

<details>
<summary>Ver respostas</summary>

1. React é uma biblioteca de interface que roda no navegador. Next.js é um framework em volta do React que acrescenta servidor, rotas por pastas, busca de dados no servidor, cache, SEO e otimizações.
2. Porque o HTML enviado pelo servidor vem praticamente vazio; o conteúdo só aparece depois que o JavaScript roda, e nem todo robô de busca ou rede social executa JavaScript.
3. SSR: um painel com dados da pessoa logada, gerado a cada acesso. SSG: um post de blog gerado uma vez no build. ISR: um catálogo gerado no build e atualizado de tempos em tempos (ou quando o produto muda).
4. A mesma página tem partes estáticas (geradas no build e servidas na hora) e partes dinâmicas (geradas a cada acesso e enviadas por streaming). No Next.js 16 é o comportamento padrão com Cache Components.
5. Se usa a pasta `pages/`, `getServerSideProps`/`getStaticProps`, `middleware.ts`, `params` sem `await`, ou configurações como `export const revalidate`/`dynamic`, é de antes do Next.js 16 com Cache Components.

</details>

---

➡️ Próximo: [2. Criando o projeto e as rotas](02-projeto-e-rotas.md)
