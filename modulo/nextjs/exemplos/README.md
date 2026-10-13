# Exemplos de Next.js

App com um exemplo de cada capítulo do [material de Next.js](../README.md).

```bash
npm install
```

```bash
npm run dev
```

A página inicial lista os exemplos e a pasta do código de cada um.

| Rota | O que testar |
|---|---|
| `/rotas` | Clique nos cursos (gerados no build) e no "curso que não existe" (404) |
| `/servidor-cliente` | O contador e o painel são Client Components; o resto é do servidor |
| `/dados` | Recarregue: o horário muda, as citações (em cache) não, e o produto lento chega depois |
| `/acoes` | Envie um recado inválido (erros do Zod) e depois um válido (aparece na lista na hora) |
| `/api/hora` | JSON com a hora atual (novo a cada chamada) |
| `/erro/quebrado` | `loading.tsx` e depois o `error.tsx` com "Tentar de novo" |
| `/inicio` | O `proxy.ts` redireciona para `/` |

Para testar o `POST /api/eco` no terminal:

```bash
curl -X POST localhost:3000/api/eco -H "Content-Type: application/json" -d '{"nome":"Maria"}'
```

Rode `npm run build` para ver a tabela de rotas com os símbolos ○ (estático), ◐ (parcial) e ƒ (dinâmico), explicada no [capítulo 4](../04-dados-cache-streaming.md).

Os exemplos `/dados` usam a API pública [DummyJSON](https://dummyjson.com) e precisam de internet, inclusive no build.
