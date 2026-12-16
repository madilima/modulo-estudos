# 11. Coisas úteis, glossário e entrevista

## Erros do compilador traduzidos

O número do erro (`TS2322`) ajuda a buscar na internet.

| Código e mensagem | O que quer dizer | Como resolver |
|-------------------|------------------|---------------|
| `TS2322` Type 'X' is not assignable to type 'Y'. | você colocou um valor do tipo errado | confira o valor ou o tipo declarado |
| `TS2345` Argument of type 'X' is not assignable to parameter of type 'Y'. | o mesmo, numa chamada de função | |
| `TS2339` Property 'x' does not exist on type 'Y'. | campo que o tipo não tem (ou digitação errada) | corrija o nome, ou faça narrowing antes |
| `TS18048` 'x' is possibly 'undefined'. | pode não ter valor | `if (x)`, `x?.`, `x ?? padrao` |
| `TS18047` 'x' is possibly 'null'. | o mesmo, com `null` (muito comum no DOM) | |
| `TS18046` 'x' is of type 'unknown'. | precisa provar o tipo antes de usar | `typeof`, `instanceof`, type guard |
| `TS7006` Parameter 'x' implicitly has an 'any' type. | parâmetro sem tipo | anote o parâmetro |
| `TS2554` Expected 2 arguments, but got 1. | número de argumentos errado | |
| `TS2741` Property 'x' is missing in type '...' but required in type 'Y'. | faltou um campo obrigatório | preencha, ou torne opcional com `?` |
| `TS2353` Object literal may only specify known properties... | campo a mais num objeto literal | quase sempre digitação errada |
| `TS2540` Cannot assign to 'x' because it is a read-only property. | mexeu em `readonly` | crie um objeto novo |
| `TS2366` Function lacks ending return statement... | algum caminho não devolve nada | trate todos os casos |
| `TS2307` Cannot find module 'x' or its corresponding type declarations. | pacote não instalado ou sem tipos | `npm i x` e, se preciso, `npm i -D @types/x` |
| `TS2835` Relative import paths need explicit file extensions... | ESM no Node sem a extensão | importe `"./arquivo.js"` |

## Pegadinhas

1. **Os tipos não existem rodando.** Não dá para fazer `if (x instanceof MinhaInterface)`. Interface e type somem.
2. **`as` não converte.** `"42" as unknown as number` continua sendo texto.
3. **`JSON.parse` e `res.json()` devolvem `any`.** Guarde em `unknown` e valide.
4. **`readonly` é raso** e só vale na compilação.
5. **`||` × `??`:** `quantidade || 10` troca `0` por 10; `quantidade ?? 10` só troca `null`/`undefined`.
6. **`typeof null === "object"`.** Teste `x !== null` junto.
7. **`Object.keys(obj)` devolve `string[]`**, não `(keyof T)[]`, porque o objeto pode ter mais chaves do que o tipo diz (tipagem estrutural).
8. **Array vazio sem tipo:** `const lista = []` com `strict` vira `any[]` evoluindo. Prefira `const lista: Tarefa[] = []`.
9. **`enum` numérico aceita qualquer número** em versões antigas e não aparece legível no JSON. Prefira union de literais.
10. **`!` no lugar de checar** esconde bugs: o `undefined` volta rodando.
11. **Import sem `.js`** no Node com ESM compila no editor de alguns projetos e quebra rodando.
12. **`strict: false` num projeto novo** desliga justamente as checagens que mais ajudam.

## Cola rápida

```ts
// Tipos
let a: string | null = null;
type Id = number | string;
type Tema = "claro" | "escuro";
const LISTA = ["a", "b"] as const;
type Item = (typeof LISTA)[number];

// Objetos
interface Usuario { readonly id: number; nome: string; email?: string }
type NovoUsuario = Omit<Usuario, "id">;
type Edicao = Partial<NovoUsuario>;
const porId: Record<number, Usuario> = {};

// Funções
const somar = (a: number, b: number): number => a + b;
function primeiro<T>(itens: T[]): T | undefined { return itens[0]; }
async function buscar(id: number): Promise<Usuario | null> { /* ... */ return null; }

// Narrowing
if (typeof x === "string") {}
if (x instanceof Error) {}
if ("campo" in obj) {}
function ehUsuario(v: unknown): v is Usuario { /* ... */ return true; }

// Exaustividade
default: { const nunca: never = valor; throw new Error(`não tratado: ${nunca}`); }
```

## Glossário

| Termo | Significado |
|-------|-------------|
| **Inferência** | o compilador deduz o tipo pelo valor |
| **Anotação** | o `: tipo` escrito por você |
| **Union** | `A \| B`: um ou outro |
| **Interseção** | `A & B`: os dois ao mesmo tempo |
| **Narrowing** | estreitar uma union com `if`, `switch`, `typeof`… |
| **Type guard** | função que devolve `x is T` |
| **Union discriminada** | union cujas variantes têm um campo literal diferente |
| **Literal type** | tipo que é um valor exato: `"pix"`, `42` |
| **Generic** | tipo como parâmetro: `Array<T>` |
| **Utility type** | tipo pronto que transforma outro: `Partial`, `Pick` |
| **Mapped type** | `{ [K in keyof T]: ... }` |
| **Conditional type** | `T extends U ? X : Y` |
| **Tipagem estrutural** | compatibilidade pela forma, não pelo nome |
| **Asserção** | `as` ou `!`: mandar o compilador acreditar |
| **`.d.ts`** | arquivo só de declarações de tipo |
| **`@types/x`** | pacote com os tipos de uma biblioteca JS |
| **Type erasure** | os tipos são apagados ao compilar |

## Perguntas de entrevista

<details>
<summary>1. Qual a diferença entre <code>any</code> e <code>unknown</code>?</summary>

Os dois aceitam qualquer valor. `any` desliga a checagem: você usa como quiser e o erro aparece rodando. `unknown` obriga a provar o tipo (com `typeof`, `instanceof`, type guard) antes de usar. Para dados de fora, `unknown`.
</details>

<details>
<summary>2. <code>interface</code> ou <code>type</code>?</summary>

Para formas de objeto, os dois funcionam. `type` também faz unions, tuplas e tipos derivados; `interface` aceita *declaration merging* e `extends`, e costuma dar mensagens de erro mais curtas. O importante é ser consistente no projeto.
</details>

<details>
<summary>3. O TypeScript valida os dados em tempo de execução?</summary>

Não. Os tipos são apagados na compilação. Dados de API, formulário e arquivos precisam ser validados com código (manual ou com uma biblioteca como Zod).
</details>

<details>
<summary>4. O que é narrowing? Dê exemplos.</summary>

É o compilador estreitar o tipo de uma variável dentro de um bloco, a partir de checagens: `typeof x === "string"`, `x !== null`, `"campo" in x`, `x instanceof Error`, comparar o discriminante de uma union, ou um type guard.
</details>

<details>
<summary>5. Para que serve <code>never</code>?</summary>

Representa o que nunca acontece: função que sempre lança erro, ou o "resto" depois de tratar todos os casos de uma union. Atribuir a variável a `never` no `default` de um `switch` garante exaustividade: um caso novo não tratado vira erro de compilação.
</details>

<details>
<summary>6. O que são generics e quando usar?</summary>

Parâmetros de tipo. Use quando uma função ou classe funciona com vários tipos e você quer manter a ligação entre entrada e saída (por exemplo, `primeiro<T>(itens: T[]): T | undefined`). Se o tipo aparece uma vez só, `unknown` resolve.
</details>

<details>
<summary>7. Diferença entre <code>private</code> e <code>#campo</code>?</summary>

`private` é conferido só pelo compilador; rodando, o campo é acessível. `#campo` é privado do próprio JavaScript, inacessível de fora até em tempo de execução.
</details>

<details>
<summary>8. O que faz <code>satisfies</code>?</summary>

Confere que um valor cumpre um tipo **sem trocar** o tipo deduzido dele. Assim, você ganha a checagem (faltou chave, sobrou chave) e mantém os detalhes literais de cada campo.
</details>

<details>
<summary>9. Como tipar uma resposta de API?</summary>

Crie o tipo do domínio, receba o JSON como `unknown`, valide (type guard, função de validação ou schema Zod) e só depois trate como o tipo. Nunca confie em `res.json() as T` sem validar.
</details>

<details>
<summary>10. O que o <code>strict</code> liga?</summary>

Entre outras: `strictNullChecks` (`null`/`undefined` não cabem em qualquer tipo), `noImplicitAny`, `strictFunctionTypes`, `strictPropertyInitialization` e `useUnknownInCatchVariables` (erro do `catch` é `unknown`).
</details>

## Próximos passos

1. Faça o [mini projeto de tarefas](projeto-tarefas/README.md) e as melhorias sugeridas no README dele.
2. Refaça um projeto JavaScript seu em TypeScript, arquivo por arquivo.
3. Estude a [trilha de React](../react/) ou de [Angular](../angular/) já usando TypeScript.
4. Leia o *TypeScript Handbook* oficial (typescriptlang.org/docs) e pratique no *Playground* do site, que mostra o JavaScript gerado ao lado.
