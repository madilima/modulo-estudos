# 4. Dados, cache e streaming (Cache Components)

Este é o capítulo que mais mudou no Next.js 16. Projetos novos vêm com `cacheComponents: true` no `next.config.ts`, e com isso o Next.js passa a **exigir** que você diga, para cada dado, se ele é **estático**, **em cache** ou **de cada requisição**.

> Se você ler sobre `fetch(url, { next: { revalidate: 60 } })`, `export const dynamic = 'force-dynamic'` ou `unstable_cache`, isso é o **modelo anterior** (sem Cache Components). Este material usa o modelo atual.

## Buscando dados no servidor

Num Server Component, buscar dados é só usar `await`:

```tsx
export default async function Pagina() {
  const resposta = await fetch("https://dummyjson.com/quotes?limit=3");
  const dados = await resposta.json();
  // ...ou direto no banco:
  const links = listarLinks();
  return <ul>{/* ... */}</ul>;
}
```

Sem API no meio, sem `useEffect`, sem estado de "carregando". A pergunta passa a ser **quando** esse código roda.

---

## As três categorias

| Categoria | Como escrever | Quando roda | Exemplo |
|---|---|---|---|
| **Estático** | Código normal, sem dados que mudem | No **build** | Títulos, textos, leitura de arquivos com `fs.readFileSync` |
| **Em cache** | `"use cache"` + `cacheLife(...)` | No build, e **revalidado** depois | Lista de produtos, posts de um CMS, citações |
| **De cada requisição** | Dentro de `<Suspense>` (com `connection()`, `cookies()`, `headers()` ou dados sem cache) | A **cada acesso** | Horário atual, dados da pessoa logada, número de cliques |

Exemplo com as três na mesma página ([exemplos/app/dados/page.tsx](exemplos/app/dados/page.tsx)):

```tsx
// 2) Em cache: o resultado é guardado e reaproveitado
async function buscarCitacoes() {
  "use cache";
  cacheLife("hours");        // velho depois de 1 hora (revalida em segundo plano)
  cacheTag("citacoes");      // permite invalidar depois
  const resposta = await fetch("https://dummyjson.com/quotes?limit=3");
  return (await resposta.json()).quotes;
}

// 3) De cada requisição
async function HorarioDaRequisicao() {
  await connection();        // "espere a requisição chegar": não roda no build
  return <p>{new Date().toLocaleTimeString("pt-BR", { timeZone: "America/Sao_Paulo" })}</p>;
}

export default function PaginaDados() {
  return (
    <>
      <h1>Dados, cache e streaming</h1>          {/* 1) estático */}
      <Citacoes />                                {/* 2) entra no HTML do build */}
      <Suspense fallback={<p>Calculando…</p>}>   {/* 3) chega por streaming */}
        <HorarioDaRequisicao />
      </Suspense>
    </>
  );
}
```

O resultado é o **Partial Prerendering (PPR)**: o build gera uma "casca" (*static shell*) com o conteúdo estático, o conteúdo em cache **e** os `fallback`s dos `<Suspense>`. Essa casca é servida na hora (pode vir de uma CDN), e os pedaços dinâmicos chegam logo depois, pela mesma resposta (**streaming**).

O build mostra o que aconteceu com cada rota (saída real do app de exemplos):

```
Route (app)            Revalidate  Expire
┌ ○ /
├ ○ /acoes                    30d      1y     ← "use cache" com cacheLife("max")
├ ƒ /api/eco
├ ƒ /api/hora
├ ◐ /dados                     1h      1d     ← cache de 1 hora + partes dinâmicas
├ ○ /erro
├ ◐ /erro/quebrado
├ ○ /rotas
├   /rotas/[slug]
│ ├ ◐ /rotas/[slug]
│ ├ ○ /rotas/react                            ← geradas pelo generateStaticParams
│ ├ ○ /rotas/nextjs
│ └ ○ /rotas/cobol
└ ○ /servidor-cliente
```

---

## O Next.js obriga você a decidir

Se um componente faz algo "dinâmico" **fora** de um `<Suspense>` e **sem** `"use cache"`, o modo de desenvolvimento mostra um aviso, e o build pode falhar. As mensagens mais comuns e o que fazer:

| Situação | Mensagem (resumida) | Soluções |
|---|---|---|
| `fetch` sem cache, `cookies()`, `headers()` ou `searchParams` fora de `<Suspense>` | *blocking route* | Envolver em `<Suspense>`; ou usar `"use cache"` se puder ser compartilhado |
| `Date.now()`, `new Date()`, `Math.random()`, `crypto.randomUUID()` | *encountered the unstable value Date.now() while prerendering* | `await connection()` antes (valor por requisição); ou `"use cache"` (valor compartilhado) |
| `params` lido com `await` no topo da página | *encountered URL data during prerendering or a navigation* | Ler o `params` num componente dentro de `<Suspense>` |

Os dois últimos aconteceram de verdade nos projetos deste material:

**1) `Date.now()` na checagem do login** ([Projeto 2](../../projetos/prontos/nextjs-encurtador/README.md)). A função que valida o token compara a validade com `Date.now()`. Como o Next.js 16.4 pré-renderiza a "casca" do painel junto com o cookie da sessão (para a navegação ser instantânea), ele acusou o valor instável. A correção foi um `connection()`:

```ts
export async function estaLogada(): Promise<boolean> {
  const token = (await cookies()).get(NOME_COOKIE)?.value;
  await connection(); // a validade depende da hora atual: decidir a cada requisição
  return tokenValido(token, segredo());
}
```

**2) `await params` no topo da página do post** ([Projeto 1](../../projetos/prontos/nextjs-blog/README.md)). Correção: a página passa a promessa adiante, para um componente dentro de `<Suspense>`:

```tsx
export default function PaginaPost({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<EsqueletoPost />}>
      <ConteudoPost params={params} />
    </Suspense>
  );
}

async function ConteudoPost({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const { slug } = await params;
  // ...
}
```

Para os slugs do `generateStaticParams`, o HTML completo continua sendo gerado no build: o `<Suspense>` só garante que, numa navegação para um slug desconhecido, a casca apareça na hora.

### ⚠️ A pegadinha das leituras síncronas

Ler arquivos com `fs.readFileSync` ou consultar um banco **síncrono** (como o `node:sqlite` ou o `better-sqlite3`) é tratado como **previsível**: o Next.js executa no build e **congela o resultado** no HTML.

- No **blog**, isso é exatamente o que queremos: os posts são lidos dos arquivos no build e as páginas saem estáticas.
- No **encurtador**, seria um bug: o número de cliques ficaria parado no valor do build. Por isso toda leitura que precisa estar atualizada faz `await connection()` antes:

```tsx
async function Numeros() {
  await connection();               // sem isto, o número ficaria congelado no build
  const { links, cliques } = estatisticas();
  return <p>{links} links criados · {cliques} cliques</p>;
}
```

---

## `"use cache"` em detalhes

```tsx
import { cacheLife, cacheTag } from "next/cache";

export async function listarRecados() {
  "use cache";
  cacheLife("max");       // só muda quando alguém escrever
  cacheTag("recados");    // etiqueta para invalidar depois
  return [...recados].reverse();
}
```

- Pode ficar numa **função de dados** (como acima), num **componente** ou no topo de um **arquivo** (vale para tudo o que ele exporta).
- Os **argumentos** da função fazem parte da chave do cache: `buscarProduto(1)` e `buscarProduto(2)` são entradas diferentes.
- Dentro de `"use cache"` **não** dá para chamar `cookies()` ou `headers()`. Leia o valor fora e passe como argumento (ou use `"use cache: private"`).
- Recomenda-se sempre um `cacheLife`. Perfis prontos:

| Perfil | Considerado velho em | Revalida a cada | Expira em |
|---|---|---|---|
| `"seconds"` | 30 s | 1 s | 1 min |
| `"minutes"` | 5 min | 1 min | 1 h |
| `"hours"` | 5 min | 1 h | 1 dia |
| `"days"` | 5 min | 1 dia | 1 semana |
| `"weeks"` | 5 min | 1 semana | 30 dias |
| `"max"` | 5 min | 30 dias | 1 ano |

Caches muito curtos (`"seconds"`) não entram na casca estática: viram partes dinâmicas.

### Invalidando o cache depois de uma mudança

| Função | Onde pode ser chamada | Efeito | Use quando |
|---|---|---|---|
| `updateTag("recados")` | Só em Server Actions | Expira **na hora**: quem fez a mudança já vê o resultado | A pessoa salvou e espera ver a mudança (livro de visitas) |
| `revalidateTag("posts", "max")` | Server Actions e Route Handlers | Serve o velho enquanto gera o novo em segundo plano | Um CMS avisou por *webhook* que um post mudou |
| `revalidatePath("/blog")` | Server Actions e Route Handlers | Invalida tudo de um caminho | Quando você não sabe as tags envolvidas |
| `refresh()` | Server Actions | Não mexe em cache: só manda o navegador buscar a página de novo | Os dados **não** estão em cache, mas a tela aberta precisa se atualizar (encurtador) |

> ⚠️ **Lição do Projeto 2:** depois de criar um link, o contador da página inicial **não** mudava. Os dados não tinham cache (eram lidos a cada requisição), mas um Server Action **não renderiza a página de novo sozinho**. Faltava chamar `refresh()` no fim da action.

---

## Streaming: `loading.tsx` e `<Suspense>`

| | `loading.tsx` | `<Suspense fallback>` |
|---|---|---|
| Abrangência | A página inteira da pasta | Só o pedaço envolvido |
| Como | Criar o arquivo ao lado do `page.tsx` | Envolver o componente no JSX |
| Recomendado para | Telas que dependem toda de um dado | Mostrar o máximo possível na hora e deixar só o lento esperando |

```tsx
<Suspense fallback={<p className="animate-pulse">Carregando produto…</p>}>
  <ProdutoLento />   {/* fetch de 2 segundos: o resto da página não espera */}
</Suspense>
```

> ⚠️ **Status HTTP e streaming:** quando a resposta já começou a ser enviada (a casca saiu), o status **200** já foi junto. Se depois um componente dentro do `<Suspense>` chamar `notFound()` ou `redirect()`, o Next.js mostra a página de 404 (ou redireciona pelo navegador) e acrescenta `<meta name="robots" content="noindex">`, mas o status continua 200. Aconteceu no blog ao abrir um post que é rascunho. Se o status 404 de verdade for importante, faça a checagem **antes** do streaming (no `proxy.ts`, por exemplo).

### Buscas em paralelo

```tsx
// ❌ em sequência: a segunda só começa quando a primeira termina
const artista = await buscarArtista(id);
const albuns = await buscarAlbuns(id);

// ✅ em paralelo
const [artista, albuns] = await Promise.all([buscarArtista(id), buscarAlbuns(id)]);
```

Ou, melhor ainda, cada um no seu componente e no seu `<Suspense>`: o que chegar primeiro aparece primeiro.

---

## Dados no cliente

Às vezes os dados precisam ser buscados **no navegador** (atualização em tempo real, rolagem infinita). Opções:
- passar uma **promessa** do Server Component para o Client Component e ler com `use(promessa)` dentro de `<Suspense>`;
- bibliotecas como **SWR** ou **TanStack Query**;
- `fetch` num `useEffect` (como no [material de React](../react/05-efeitos-refs-dados.md)).

---

## Exercícios

1. Classifique em estático, em cache ou por requisição: (a) a lista de categorias de uma loja, (b) o carrinho da pessoa logada, (c) o texto da página "Sobre", (d) a cotação do dólar atualizada a cada 10 minutos.
2. Por que este componente dá aviso no Next.js 16? Como corrigir de dois jeitos?
   ```tsx
   export default function Rodape() {
     return <p>© {new Date().getFullYear()}</p>;
   }
   ```
3. Qual a diferença entre `updateTag` e `revalidateTag`?
4. Um painel lê o banco SQLite com uma função síncrona e mostra sempre os mesmos números, mesmo depois de novos cadastros. O que está acontecendo?
5. Depois de um Server Action que grava no banco, a lista (sem cache) na tela não atualiza. O que falta?

<details>
<summary>Ver respostas</summary>

1. (a) em cache (muda pouco; `"use cache"` com `cacheLife("days")` e uma tag); (b) por requisição (depende do cookie da pessoa; dentro de `<Suspense>`); (c) estático; (d) em cache com um perfil curto, por exemplo `cacheLife({ revalidate: 600 })`.
2. `new Date()` é um valor instável durante a pré-renderização. Correções:
   - transformar em componente `async` com `"use cache"` (o ano fica guardado e é revalidado; ótimo para um rodapé):
     ```tsx
     export default async function Rodape() {
       "use cache";
       cacheLife("days");
       return <p>© {new Date().getFullYear()}</p>;
     }
     ```
   - ou `await connection()` antes, num componente envolvido em `<Suspense>` (calculado a cada acesso).
3. `updateTag` expira o cache imediatamente e só pode ser chamado em Server Actions: quem fez a mudança já vê o resultado. `revalidateTag` (com um perfil como `"max"`) marca como velho e regenera em segundo plano, servindo o conteúdo antigo enquanto isso. Pode ser usado em Route Handlers, por exemplo num webhook.
4. Leituras síncronas são tratadas como previsíveis: foram executadas no build e o resultado ficou congelado. É preciso chamar `await connection()` (ou ler `cookies()`) antes, dentro de um `<Suspense>`.
5. Chamar `refresh()` no fim do Server Action (ou, se os dados estivessem em cache, `updateTag`/`revalidatePath`).

</details>

---

⬅️ Anterior: [3. Server e Client Components](03-server-e-client-components.md) · ➡️ Próximo: [5. Server Actions, Route Handlers e proxy](05-actions-route-handlers-proxy.md)
