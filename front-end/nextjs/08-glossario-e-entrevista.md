# 8. Glossário, perguntas de entrevista e próximos passos

## Glossário

| Termo | Significado |
|---|---|
| **App Router** | O sistema de rotas atual, na pasta `app/` (com Server Components) |
| **App Shell** | A casca reutilizável de uma rota dinâmica, mostrada na hora enquanto o resto carrega |
| **Cache Components** | Modelo do Next.js 16 em que cada dado é estático, em cache (`"use cache"`) ou por requisição (`<Suspense>`) |
| **cacheLife / cacheTag** | Tempo de vida e etiqueta de um dado em cache |
| **Client Component** | Componente com `"use client"`: roda no navegador (estado, eventos) |
| **connection()** | "Espere a requisição": força o código seguinte a rodar a cada acesso |
| **CSR / SSR / SSG / ISR** | Renderização no cliente / no servidor a cada acesso / no build / no build com atualização |
| **Hidratação** | O React "ligar" os eventos a um HTML que veio pronto do servidor |
| **Layout** | Interface compartilhada entre páginas, que persiste na navegação |
| **metadataBase** | Domínio usado para montar URLs absolutas nos metadados |
| **Open Graph** | Metadados para a prévia de links em redes sociais |
| **Pages Router** | O sistema de rotas antigo, na pasta `pages/` |
| **PPR** (Partial Prerendering) | Página com casca estática e partes dinâmicas enviadas por streaming |
| **Prefetch** | Buscar antecipadamente a rota de um `<Link>` visível |
| **proxy.ts** | Código que roda antes das requisições (era o `middleware.ts`) |
| **Route Handler** | Arquivo `route.ts` que responde HTTP (API) |
| **RSC Payload** | Formato compacto com o resultado dos Server Components |
| **Segmento dinâmico** | Pasta `[nome]` que vira um parâmetro da URL |
| **Server Action** | Função do servidor chamada por formulários/botões (`"use server"`) |
| **Server Component** | Componente que roda só no servidor (padrão no App Router) |
| **server-only** | Import que faz o build falhar se o arquivo for parar no cliente |
| **Streaming** | Enviar o HTML em partes, conforme cada pedaço fica pronto |
| **Turbopack** | O bundler padrão do Next.js 16 (substituto do Webpack) |
| **updateTag / revalidateTag / refresh** | Expirar o cache na hora / regenerar em segundo plano / recarregar a tela atual |

---

## Perguntas comuns em entrevista

<details>
<summary><b>1. Qual a diferença entre Server Components e Client Components?</b></summary>

Server Components rodam só no servidor: podem ser `async`, acessar banco e segredos, e não mandam JavaScript para o navegador. Client Components (com `"use client"`) também são pré-renderizados no servidor, mas são hidratados no navegador e podem usar estado, efeitos, eventos e APIs do navegador. No App Router, tudo é Server Component por padrão.
</details>

<details>
<summary><b>2. Explique SSR, SSG, ISR e CSR.</b></summary>

CSR: o navegador monta a página com JavaScript. SSR: o servidor gera o HTML a cada acesso. SSG: o HTML é gerado uma vez no build. ISR: gerado no build e regenerado depois de um tempo ou quando o dado muda. No Next.js 16 com Cache Components, isso é feito por pedaço da página (PPR).
</details>

<details>
<summary><b>3. O que é Partial Prerendering?</b></summary>

A página é dividida: a casca estática (incluindo dados em cache e os fallbacks dos `<Suspense>`) é gerada no build e servida na hora; as partes que dependem da requisição são renderizadas no acesso e enviadas por streaming na mesma resposta.
</details>

<details>
<summary><b>4. Como funciona o cache no Next.js 16?</b></summary>

Com Cache Components, nada é cacheado por padrão. Você marca funções ou componentes com `"use cache"`, define a duração com `cacheLife` e etiquetas com `cacheTag`. Depois de uma mudança, invalida com `updateTag` (na hora, em Server Actions), `revalidateTag` (em segundo plano) ou `revalidatePath`. Dados por requisição ficam dentro de `<Suspense>`.
</details>

<details>
<summary><b>5. O que são Server Actions e quais cuidados exigem?</b></summary>

Funções `async` com `"use server"` que rodam no servidor e podem ser chamadas por formulários e botões. Como viram endpoints POST, é preciso validar os dados (ex.: com Zod) e verificar autenticação/autorização dentro de cada uma. Também é preciso atualizar a tela depois (revalidar ou `refresh()`).
</details>

<details>
<summary><b>6. Quando usar Route Handler em vez de Server Action?</b></summary>

Quando o cliente não é o seu próprio app: APIs públicas, apps de celular, webhooks, respostas que não são HTML (JSON, XML, redirecionamentos, arquivos) e métodos além do POST.
</details>

<details>
<summary><b>7. Para que serve o proxy.ts? Pode ser usado como proteção de login?</b></summary>

Roda antes das requisições: redirecionamentos, reescritas, cabeçalhos e checagens rápidas. Pode fazer uma checagem otimista (existe cookie?), mas não deve ser a única proteção: a verificação real precisa estar perto dos dados (páginas, actions, route handlers).
</details>

<details>
<summary><b>8. Por que `params` é uma Promise?</b></summary>

Para o Next.js poder começar a renderizar (e pré-renderizar a casca) antes de saber os valores da requisição. Por isso, é recomendado ler o `params` dentro de um `<Suspense>`, mantendo o resto da página estático.
</details>

<details>
<summary><b>9. Como fazer SEO numa página dinâmica, como um post de blog?</b></summary>

`generateStaticParams` para gerar as páginas no build, `generateMetadata` para título/descrição/Open Graph de cada post, `opengraph-image.tsx` para a imagem de compartilhamento, `sitemap.ts`, `robots.ts`, URL canônica e JSON-LD.
</details>

<details>
<summary><b>10. Qual a diferença entre `NEXT_PUBLIC_X` e `X` numa variável de ambiente?</b></summary>

Sem prefixo, ela só existe no servidor. Com `NEXT_PUBLIC_`, o valor é embutido no JavaScript do navegador, e qualquer pessoa pode ver. Segredos nunca levam o prefixo.
</details>

<details>
<summary><b>11. O que acontece com `Date.now()` ou `Math.random()` num componente com Cache Components?</b></summary>

O Next.js acusa um valor instável durante a pré-renderização. É preciso decidir: `await connection()` antes (valor novo a cada requisição, dentro de `<Suspense>`) ou `"use cache"` (valor compartilhado e revalidado).
</details>

<details>
<summary><b>12. Para que servem `loading.tsx` e `error.tsx`?</b></summary>

`loading.tsx` envolve a página da pasta num `<Suspense>`, mostrando um carregando na navegação. `error.tsx` é um error boundary (Client Component) que mostra uma tela de erro com `retry()` sem derrubar o layout.
</details>

<details>
<summary><b>13. Por que um `notFound()` dentro de `<Suspense>` pode devolver status 200?</b></summary>

Porque com streaming a resposta (e o status 200) já começou a ser enviada quando o componente chama `notFound()`. O Next.js mostra a página de 404 e acrescenta `noindex`. Para um 404 de verdade, a checagem precisa acontecer antes do streaming.
</details>

<details>
<summary><b>14. Como você publicaria uma app Next.js com banco de dados?</b></summary>

Numa plataforma que rode Node (Vercel, Railway, Render, VPS, Docker com `output: "standalone"`), com o banco num serviço gerenciado (Postgres, MySQL, Turso) e as variáveis de ambiente configuradas na plataforma. Bancos em arquivo local só funcionam com disco persistente.
</details>

---

## Roteiro de estudos

| Etapa | O que fazer | Material |
|---|---|---|
| 0 | Base de React | [Material de React](../react/README.md) |
| 1 | O que é, rotas, layouts | Cap. [1](01-o-que-e-nextjs.md), [2](02-projeto-e-rotas.md) + `exemplos/app/rotas` |
| 2 | Server x Client | Cap. [3](03-server-e-client-components.md) + `exemplos/app/servidor-cliente` |
| 3 | Dados, cache e streaming | Cap. [4](04-dados-cache-streaming.md) + `exemplos/app/dados` |
| 4 | **Projeto 1** + desafios | [Blog](../../projetos/prontos/nextjs-blog/README.md) + Cap. [6](06-seo-metadados-imagens-fontes.md) |
| 5 | Actions, API e proxy | Cap. [5](05-actions-route-handlers-proxy.md) + `exemplos/app/acoes` |
| 6 | **Projeto 2** + desafios | [Encurtador](../../projetos/prontos/nextjs-encurtador/README.md) + Cap. [7](07-autenticacao-env-deploy.md) |
| 7 | Publicar | Blog na Vercel; encurtador num servidor com disco ou com banco gerenciado |

### Ideias de próximos projetos

1. **Loja com Next.js:** refazer o [Projeto 2 de React](../../projetos/prontos/react-loja/README.md) com páginas de produto estáticas (SEO) e checkout em Server Action.
2. **Agenda de horários** (salão, consultório): calendário, reservas com Server Actions, e-mails de confirmação.
3. **Portfólio com CMS:** posts e projetos vindos de um CMS (Sanity, Contentful), com `revalidateTag` disparado por webhook.
4. **Painel financeiro** com login de verdade (Auth.js), Postgres e gráficos, usando o [Controle de Gastos](../../projetos/prontos/react-controle-gastos/README.md) como ponto de partida.

---

⬅️ Anterior: [7. Autenticação, variáveis de ambiente e deploy](07-autenticacao-env-deploy.md) · 🏠 [Índice](README.md)
