---
titulo: Cache Components no Next.js 16
data: 2026-10-10
resumo: Estático, em cache ou a cada requisição? Como o Next.js 16 decide e como você controla isso com "use cache" e Suspense.
tags: nextjs
---

Com Cache Components (o padrão em projetos novos do Next.js 16), cada pedaço da página cai em uma de três categorias:

| Pedaço | Como marcar | Quando é gerado |
|---|---|---|
| Estático | nada | no build |
| Em cache | `"use cache"` + `cacheLife` | no build, e revalidado depois |
| A cada requisição | dentro de `<Suspense>` | quando a pessoa acessa |

```tsx
async function Produtos() {
  "use cache"
  cacheLife("hours")
  cacheTag("produtos")
  return listarProdutos()
}
```

O resultado é o **Partial Prerendering**: o HTML estático chega na hora, e só os pedaços dinâmicos chegam depois, por streaming.

## O Next.js te obriga a decidir

Se um componente busca dados sem `"use cache"` e fora de um `<Suspense>`, o build avisa. Parece chato no começo, mas evita o problema clássico de uma página inteira ficar lenta por causa de um único dado.

## Atualizando depois de uma mudança

Num Server Action, depois de salvar:

```ts
updateTag("produtos") // quem salvou já vê a mudança
```

Este blog é todo estático: os posts são lidos de arquivos Markdown no build.
