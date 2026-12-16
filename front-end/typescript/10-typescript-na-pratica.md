# 10. TypeScript na prática

**Resposta direta:** num projeto real, o TypeScript garante o lado **de dentro**. Tudo o que chega **de fora** (resposta de API, `JSON.parse`, formulário, arquivo, `localStorage`, variável de ambiente) entra como `unknown` e é validado na fronteira. Depois disso, o resto do código trabalha tranquilo com tipos confiáveis.

Exemplo do capítulo: [`exemplos/ex08-dados-de-fora.ts`](exemplos/ex08-dados-de-fora.ts). Projeto: [`projeto-tarefas/`](projeto-tarefas/README.md).

## 1. Dados de fora: valide na fronteira

```ts
const resposta = await fetch("/api/produtos/1");
const produto: Produto = await resposta.json(); // ⚠️ compila, mas é uma promessa vazia
```

`resposta.json()` devolve `Promise<any>`. A anotação `: Produto` não confere nada: se a API mandar `preco: "24,90"`, o seu código vai somar texto.

O jeito seguro:

```ts
type Validacao<T> = { ok: true; valor: T } | { ok: false; erros: string[] };

function validarProduto(entrada: unknown): Validacao<Produto> {
  const erros: string[] = [];
  if (typeof entrada !== "object" || entrada === null) return { ok: false, erros: ["não é um objeto"] };

  const dados = entrada as Record<string, unknown>;
  if (typeof dados.id !== "number" || !Number.isInteger(dados.id)) erros.push("id precisa ser inteiro");
  if (typeof dados.nome !== "string" || dados.nome.trim() === "") erros.push("nome é obrigatório");
  if (typeof dados.preco !== "number" || dados.preco < 0) erros.push("preço inválido");
  if (!Array.isArray(dados.tags) || !dados.tags.every((tag) => typeof tag === "string")) {
    erros.push("tags precisa ser uma lista de textos");
  }

  if (erros.length > 0) return { ok: false, erros };
  return { ok: true, valor: dados as unknown as Produto };
}
```

E o uso, com `async`/`await` e tratamento de erro:

```ts
async function carregarProduto(id: number): Promise<Produto | null> {
  try {
    const texto = await buscarJson(`/produtos/${id}`);
    const json: unknown = JSON.parse(texto);
    const resultado = validarProduto(json);
    if (!resultado.ok) {
      console.log(`produto ${id} inválido:`, resultado.erros.join("; "));
      return null;
    }
    return resultado.valor;
  } catch (erro) {
    console.log(`falha ao buscar ${id}:`, erro instanceof Error ? erro.message : erro);
    return null;
  }
}

const produtos = await Promise.all([1, 2, 3].map(carregarProduto));
const validos = produtos.filter((produto): produto is Produto => produto !== null);
```

Saída:

```
produto 2 inválido: id precisa ser inteiro; nome é obrigatório; preço inválido; tags precisa ser uma lista de textos
falha ao buscar 3: 404 em /produtos/3
válidos: [ 'Caderno R$ 24.9' ]
```

💡 No mercado, essa validação costuma ser feita com uma biblioteca de *schema*, que gera o tipo e o validador de uma vez só. A mais usada é a **Zod**:

```ts
import { z } from "zod";

const ProdutoSchema = z.object({
  id: z.number().int(),
  nome: z.string().min(1),
  preco: z.number().nonnegative(),
  tags: z.array(z.string()),
});
type Produto = z.infer<typeof ProdutoSchema>; // o tipo sai do schema

const produto = ProdutoSchema.parse(await resposta.json()); // lança erro se não bater
```

Entenda o jeito manual primeiro (é o que a biblioteca faz por dentro); depois use a biblioteca.

## 2. TypeScript no navegador (DOM)

Os tipos do DOM já vêm com o TypeScript (`"lib": ["DOM"]`, que é o padrão quando não há `@types/node`).

```ts
const campo = document.querySelector("#email"); // Element | null
campo.value; // ❌ 'campo' is possibly 'null'. / Property 'value' does not exist on type 'Element'.

const email = document.querySelector<HTMLInputElement>("#email"); // HTMLInputElement | null
if (email) console.log(email.value); // ✅

const botao = document.querySelector("button"); // por tag: já sabe que é HTMLButtonElement | null

const formulario = document.querySelector<HTMLFormElement>("#cadastro");
formulario?.addEventListener("submit", (evento) => {
  // evento: SubmitEvent, deduzido pelo nome "submit"
  evento.preventDefault();
  const dados = new FormData(formulario);
  const nome = String(dados.get("nome") ?? "");
});
```

| Seletor | Tipo devolvido |
|---------|----------------|
| `querySelector("input")` | `HTMLInputElement \| null` |
| `querySelector("#id")` / `(".classe")` | `Element \| null` |
| `querySelector<HTMLInputElement>("#id")` | `HTMLInputElement \| null` |
| `getElementById("id")` | `HTMLElement \| null` |

## 3. TypeScript com frameworks

- **React**: componentes `.tsx`; tipe as props com `interface Props { ... }` e `function Cartao({ titulo }: Props)`. `useState<Usuario | null>(null)` quando o valor inicial não diz o tipo. Veja a [trilha de React](../react/).
- **Angular**: já nasce em TypeScript, com `strict` ligado. Signals são genéricos (`signal<Tarefa[]>([])`), e o `HttpClient.get<T>()` **não valida** a resposta: o mesmo cuidado do item 1. Veja a [trilha de Angular](../angular/).
- **Node/APIs**: valide `req.body`, `req.params` e `process.env` na entrada. Tudo isso chega como texto ou `unknown`.

## 4. Organizando um projeto

O [mini projeto](projeto-tarefas/README.md) segue uma organização que serve para quase tudo:

```
projeto-tarefas/
├── src/
│   ├── tipos.ts           os tipos e o erro de negócio, sem lógica
│   ├── tarefas.ts         as regras: puras, sem arquivo nem console (fáceis de testar)
│   ├── armazenamento.ts   a fronteira com o disco: lê, valida e grava JSON
│   └── cli.ts             a fronteira com o usuário: lê argumentos e imprime
├── test/
│   └── tarefas.test.ts    testes com o node:test, sem biblioteca externa
├── package.json
└── tsconfig.json
```

A regra de ouro: **as regras de negócio não sabem de onde vêm os dados**. A classe `ListaDeTarefas` recebe tarefas e devolve tarefas. Quem lê arquivo é o armazenamento; quem fala com o terminal é a CLI. Assim, testar é passar dados em memória, e trocar o JSON por um banco não mexe nas regras.

Outro detalhe do projeto: a data atual é **injetada** (`new ListaDeTarefas(tarefas, () => new Date(...))`). Nos testes, o relógio é fixo e o resultado não muda conforme o dia.

## 5. Testes com tipos

```ts
import assert from "node:assert/strict";
import { describe, it } from "node:test";

describe("ListaDeTarefas", () => {
  it("recusa título vazio", () => {
    const lista = new ListaDeTarefas([], agora);
    assert.throws(() => lista.adicionar({ titulo: "   " }), ErroDeTarefa);
  });
});
```

O `node:test` vem com o Node e basta para começar. Em projetos com Vite, o comum é o **Vitest**; em projetos mais antigos, o **Jest**. A escrita dos testes é quase a mesma nos três.

## Checklist para começar um projeto TS

- [ ] `strict: true` (e, se der, `noUncheckedIndexedAccess`).
- [ ] Nenhum `any` sem comentário explicando o motivo.
- [ ] Dados de fora entram como `unknown` e passam por validação.
- [ ] Tipos de domínio em um arquivo próprio; regras separadas de entrada e saída.
- [ ] `tsc --noEmit` roda no `npm test` ou no CI.
