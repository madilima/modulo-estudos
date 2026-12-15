# 3. Server Components e Client Components

## Todo componente é do servidor, até que se diga o contrário

No App Router, **todo componente é um Server Component por padrão**. Ele roda **só no servidor**:

- pode ser `async` e usar `await` direto (banco, arquivos, `fetch`);
- pode ler variáveis de ambiente secretas;
- o código dele **nunca** vai para o navegador (só o HTML resultante).

```tsx
// app/servidor-cliente/page.tsx (do app de exemplos)
import os from "node:os";

const infoDoServidor = {
  sistema: `${os.type()} ${os.arch()}`,
  node: process.version,
};

export default function Pagina() {
  return <p>Sistema: {infoDoServidor.sistema} · Node {infoDoServidor.node}</p>;
}
```

Quando precisa de **interatividade**, você cria um **Client Component** com a diretiva `"use client"` no topo do arquivo:

```tsx
"use client";
import { useState } from "react";

export function Contador({ inicial }: { inicial: number }) {
  const [valor, setValor] = useState(inicial);
  return <button onClick={() => setValor(valor + 1)}>{valor}</button>;
}
```

## Quando usar cada um

| Precisa de... | Server Component | Client Component |
|---|---|---|
| Buscar dados do banco, de arquivos ou de APIs com chave secreta | ✅ | ❌ |
| `async`/`await` direto no componente | ✅ | ❌ |
| `useState`, `useReducer`, `useEffect` | ❌ | ✅ |
| `onClick`, `onChange` e outros eventos | ❌ | ✅ |
| `window`, `localStorage`, `navigator.clipboard` | ❌ | ✅ |
| Hooks personalizados com estado | ❌ | ✅ |
| Mandar menos JavaScript para o navegador | ✅ | ❌ |

**Resposta direta:** deixe a interatividade nas **folhas** da árvore. A página, o layout e a busca de dados ficam no servidor; só o botão, a caixa de busca e o formulário viram Client Components.

Exemplos nos projetos:

| Arquivo | Tipo | Por quê |
|---|---|---|
| `projeto-1-blog/app/blog/page.tsx` | Server | Lê os arquivos Markdown do disco |
| `projeto-1-blog/app/blog/busca-posts.tsx` | **Client** | Filtra a lista enquanto a pessoa digita (`useState`) |
| `projeto-2-encurtador/app/painel/page.tsx` | Server | Lê o banco e o cookie de sessão |
| `projeto-2-encurtador/app/formulario-encurtar.tsx` | **Client** | `useActionState` e o botão "Copiar" (`navigator.clipboard`) |

---

## A fronteira `"use client"`

`"use client"` marca uma **fronteira**: aquele arquivo, **e tudo o que ele importa**, vai para o navegador. Não precisa repetir a diretiva em cada componente filho.

```
page.tsx (server)
 ├── Cabecalho (server)
 ├── BuscaPosts  ←── "use client": daqui para baixo, vai para o navegador
 │    └── CampoBusca (vira client porque foi importado por um client)
 └── Rodape (server)
```

### Passando dados do servidor para o cliente

Por **props**. Os valores precisam ser **serializáveis** (viram texto para viajar pela rede): textos, números, booleanos, arrays, objetos simples, `Date`, promessas... **Funções não podem**, a não ser que sejam **Server Actions**.

```tsx
// Server Component
export default function PaginaBlog() {
  const posts = listarResumos(); // só os resumos, não o texto inteiro
  return <BuscaPosts posts={posts} />;
}
```

> 💡 Mande para o cliente **só o que ele precisa**. O blog passa para a busca apenas título, resumo e tags, e não o texto inteiro de cada post: menos dados trafegando.

### Server Component dentro de Client Component

Um Client Component **não pode importar** um Server Component. Mas pode recebê-lo pronto, como `children`:

```tsx
// painel-expansivel.tsx
"use client";
export function PainelExpansivel({ titulo, children }: { titulo: string; children: ReactNode }) {
  const [aberto, setAberto] = useState(false);
  return (
    <section>
      <button onClick={() => setAberto(!aberto)}>{titulo}</button>
      {aberto && children}
    </section>
  );
}
```

```tsx
// page.tsx (Server Component)
<PainelExpansivel titulo="Abrir">
  <ConteudoDoServidor />   {/* renderizado no servidor e só "encaixado" */}
</PainelExpansivel>
```

Exemplo completo: [exemplos/app/servidor-cliente/](exemplos/app/servidor-cliente/)

---

## Protegendo código do servidor

Um arquivo que lê o banco ou usa segredos **não pode** ser importado por engano num Client Component. Coloque no topo:

```ts
import "server-only";
```

Se algum Client Component importar esse arquivo, o **build falha**. Os dois projetos usam isso em `lib/posts.ts`, `lib/db.ts`, `lib/links.ts` e `lib/sessao.ts`. (No Next.js não é preciso instalar o pacote; em testes com Vitest, ele é simulado com `vi.mock("server-only", ...)`.)

Variáveis de ambiente seguem a mesma lógica: só as com prefixo **`NEXT_PUBLIC_`** chegam ao navegador ([capítulo 7](07-autenticacao-env-deploy.md)).

---

## Como funciona por baixo

1. O servidor renderiza os Server Components num formato chamado **RSC Payload** (uma descrição compacta da árvore, com "buracos" onde entram os Client Components).
2. Com ele, gera o **HTML** da primeira visita.
3. No navegador, o HTML aparece na hora; depois o JavaScript dos Client Components carrega e os "liga" (**hidratação**: os botões passam a responder).
4. Nas navegações seguintes, só o RSC Payload trafega (e é pré-carregado pelo `<Link>`).

---

## Erros comuns

| Erro | Causa | Solução |
|---|---|---|
| *"You're importing a component that needs useState..."* | Hook num Server Component | Mova a parte interativa para um arquivo com `"use client"` |
| *"Functions cannot be passed directly to Client Components"* | Passou uma função comum como prop | Passe dados, ou use um Server Action |
| `window is not defined` | Código do navegador rodando no servidor (até Client Components são pré-renderizados no servidor) | Use `window` só em eventos e `useEffect` |
| Segredo apareceu no navegador | Arquivo com segredo importado por Client Component | `import "server-only"` e não use `NEXT_PUBLIC_` para segredos |
| Hydration mismatch | HTML do servidor diferente da primeira renderização no cliente (ex.: `new Date()` ou `Math.random()` no render) | Gere o valor num efeito, ou passe pronto do servidor |

---

## Exercícios

1. Uma página de produto mostra nome, descrição e preço (do banco) e tem um botão "Adicionar ao carrinho" e um seletor de quantidade. Divida em Server e Client Components.
2. Por que não dá para passar `onClick={() => ...}` de um Server Component para um Client Component?
3. O que acontece se um Client Component importar um arquivo com `import "server-only"`?
4. Um Client Component precisa mostrar dados que estão num Server Component pai. Como passar?

<details>
<summary>Ver respostas</summary>

1. A página (`page.tsx`) é Server Component: busca o produto e renderiza nome, descrição e preço. Um `BotaoComprar` com `"use client"` recebe por props o `id` e o estoque e cuida do seletor de quantidade e do clique.
2. Porque as props do servidor para o cliente precisam ser serializadas (viram texto) para viajar pela rede, e uma função comum não pode ser serializada. A exceção são os Server Actions, que viram uma referência a uma função do servidor.
3. O build falha, avisando que um módulo só de servidor foi importado no cliente.
4. Por props (com valores serializáveis), ou como `children` já renderizado no servidor.

</details>

---

⬅️ Anterior: [2. Projeto e rotas](02-projeto-e-rotas.md) · ➡️ Próximo: [4. Dados, cache e streaming](04-dados-cache-streaming.md)
