# 9. Tipos avançados

**Resposta direta:** o TypeScript tem uma "linguagem de tipos" que transforma tipos em outros tipos: `keyof` (chaves), `typeof` (tipo de um valor), `T[K]` (tipo de um campo), *mapped types* (percorrer chaves), *conditional types* (`if` de tipo) e *template literal types* (texto). No dia a dia você vai **usar** isso pelos utility types prontos (`Partial`, `Pick`, `Omit`…) e escrever os seus de vez em quando.

Exemplo do capítulo: [`exemplos/ex07-tipos-avancados.ts`](exemplos/ex07-tipos-avancados.ts).

## Derivar tipos de valores: `typeof` e `keyof`

Escreva o dado uma vez e deixe o tipo acompanhar:

```ts
const rotas = {
  inicio: "/",
  trilha: "/trilha/:id",
  leitura: "/leitura/:apelido",
} as const;

type NomeDaRota = keyof typeof rotas; // "inicio" | "trilha" | "leitura"
type Caminho = (typeof rotas)[NomeDaRota]; // "/" | "/trilha/:id" | "/leitura/:apelido"
```

Acrescentou uma rota no objeto? Os tipos se atualizam sozinhos.

Outro padrão muito comum, de lista para union:

```ts
const PRIORIDADES = ["baixa", "media", "alta"] as const;
type Prioridade = (typeof PRIORIDADES)[number]; // "baixa" | "media" | "alta"
```

## Utility types (os prontos)

| Utility | Faz | Exemplo |
|---------|-----|---------|
| `Partial<T>` | tudo opcional | dados de um formulário de edição |
| `Required<T>` | tudo obrigatório | |
| `Readonly<T>` | tudo `readonly` | |
| `Pick<T, "a" \| "b">` | só esses campos | `Pick<Usuario, "id" \| "nome">` |
| `Omit<T, "a">` | todos menos esses | `Omit<Usuario, "senha">` |
| `Record<K, V>` | objeto com chaves `K` e valores `V` | |
| `Exclude<U, X>` / `Extract<U, X>` | tira / mantém membros de uma union | |
| `NonNullable<T>` | tira `null` e `undefined` | |
| `ReturnType<F>` / `Parameters<F>` | retorno / parâmetros de uma função | |
| `Awaited<T>` | o que há dentro da `Promise` | |

O [resumo de utility types](typescript-resumo.md#parte-2-utility-types-do-typescript) tem exemplos de cada um. Um caso típico de API:

```ts
interface Usuario {
  id: number;
  nome: string;
  email: string;
  senha: string;
}

type NovoUsuario = Omit<Usuario, "id">; // o id quem cria é o banco
type UsuarioPublico = Omit<Usuario, "senha">; // nunca devolva a senha
type AtualizacaoDeUsuario = Partial<Omit<Usuario, "id">>; // PATCH: manda só o que mudou
```

## Mapped types: como os utilitários são feitos

```ts
type Erros<T> = { [K in keyof T]?: string };
type SomenteLeitura<T> = { readonly [K in keyof T]: T[K] };

// Renomeando chaves com "as" e template literal:
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };
// Getters<{ nome: string }> = { getNome: () => string }
```

`Erros<Formulario>` é perfeito para validação: um campo de mensagem para cada campo do formulário, e o tipo acompanha se o formulário mudar.

## Conditional types e `infer`

"Se `T` for assim, então isso, senão aquilo":

```ts
type Desembrulhar<T> = T extends Promise<infer Interno> ? Interno : T;

type A = Desembrulhar<Promise<number>>; // number
type B = Desembrulhar<string>; // string
```

`infer` captura um pedaço do tipo para usar na resposta. O `Awaited` e o `ReturnType` são feitos assim.

## Template literal types

Tipos de texto montados com `${}`:

```ts
type Evento = "clique" | "foco";
type Manipulador = `on${Capitalize<Evento>}`; // "onClique" | "onFoco"
```

O exemplo do capítulo vai além e extrai os parâmetros de uma rota (`":id"`), para que `montarUrl("trilha")` sem o `id` seja erro de compilação:

```
/
/trilha/typescript
/leitura/generics%20e%20mais
```

⚠️ Tipos assim são ótimos em bibliotecas (é como roteadores e ORMs dão autocompletar incrível), mas ficam difíceis de ler. Em código de aplicação, prefira o simples.

## `satisfies`: conferir sem perder detalhe

```ts
type Cor = "lilas" | "rosa" | "menta";

const paleta = {
  lilas: "#c8a2c8",
  rosa: [242, 220, 238],
  menta: "#98ff98",
} satisfies Record<Cor, string | number[]>;

paleta.lilas.toUpperCase(); // ✅ continua sendo string
```

Com `const paleta: Record<Cor, string | number[]> = ...`, o TypeScript esqueceria que `lilas` é texto e você teria que checar antes de usar `toUpperCase`. `satisfies` confere que faltou ou sobrou cor, **sem alargar** o tipo de cada valor.

## Asserções: `as` e `!`

```ts
const entrada = document.querySelector("#email") as HTMLInputElement;
const tarefa = lista.find((t) => t.id === 1)!;
```

`as` e `!` não convertem nada: só **mandam o compilador acreditar**. Se estiver errado, o erro aparece rodando. Prefira checar com `if` (narrowing). Use asserção quando você tem uma informação que o compilador não tem e que não dá para provar com código.

## Saída do exemplo

```
/
/trilha/typescript
/leitura/generics%20e%20mais
{ nome: 'obrigatório', email: 'e-mail inválido' }
Maria Ana 42 texto #C8A2C8 3
```

## Exercícios

1. Dado `interface Pedido { id: number; cliente: string; itens: string[]; total: number; pago: boolean }`, crie `ResumoDoPedido` com só `id` e `total`, e `NovoPedido` sem `id` e sem `pago`.
2. Escreva `type Opcionais<T, K extends keyof T>`, que deixa só as chaves `K` opcionais.
3. A partir de `const METODOS = ["GET", "POST", "PUT", "DELETE"] as const`, derive o tipo `Metodo`.

<details>
<summary>Ver respostas</summary>

```ts
type ResumoDoPedido = Pick<Pedido, "id" | "total">;
type NovoPedido = Omit<Pedido, "id" | "pago">;

type Opcionais<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

const METODOS = ["GET", "POST", "PUT", "DELETE"] as const;
type Metodo = (typeof METODOS)[number];
```
</details>
