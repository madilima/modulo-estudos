---
titulo: Server Components sem mistério
data: 2026-10-08
resumo: O que roda no servidor, o que roda no navegador e como escolher onde colocar cada componente no Next.js.
tags: nextjs, react
---

No Next.js (App Router), **todo componente é um Server Component por padrão**. Ele roda no servidor, pode ler o banco de dados e arquivos, e o código dele nunca vai para o navegador.

```tsx
// app/posts/page.tsx: Server Component
export default async function Posts() {
  const posts = await db.post.findMany() // direto no banco, sem API no meio
  return <ul>{posts.map((p) => <li key={p.id}>{p.titulo}</li>)}</ul>
}
```

## Quando precisa ser Client Component

Quando o componente precisa de **interatividade**: `useState`, `onClick`, `useEffect`, `window`, `localStorage`. Aí você coloca `"use client"` no topo do arquivo.

```tsx
"use client"
export function BotaoCurtir() {
  const [curtido, setCurtido] = useState(false)
  return <button onClick={() => setCurtido(!curtido)}>{curtido ? "❤️" : "🤍"}</button>
}
```

## A regra de ouro

Deixe a interatividade nas **folhas** da árvore. A página e o layout ficam no servidor; só o botão, a busca e o formulário viram Client Components. Menos JavaScript no navegador, páginas mais rápidas.

Este blog é um exemplo: as páginas são geradas no servidor, e só a caixa de busca da lista de posts roda no navegador.
