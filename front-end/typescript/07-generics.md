# 7. Generics

**Resposta direta:** generic é um **tipo como parâmetro**. Em vez de escrever `primeiroNumero`, `primeiroTexto` e `primeiroUsuario`, você escreve `primeiro<T>(itens: T[]): T | undefined` uma vez, e quem chama recebe o tipo certo de volta. Você já usa generics o tempo todo: `Array<string>`, `Promise<Usuario>`, `Record<string, number>`.

Exemplo do capítulo: [`exemplos/ex05-generics.ts`](exemplos/ex05-generics.ts).

## Por que não `any`?

```ts
function primeiroAny(itens: any[]): any {
  return itens[0];
}
const x = primeiroAny([10, 20]); // any: perdeu a informação de que era número

function primeiro<T>(itens: T[]): T | undefined {
  return itens[0];
}
const y = primeiro([10, 20]); // number | undefined
```

`T` é deduzido da chamada; raramente você precisa escrever `primeiro<number>(...)`.

## Restrições com `extends`

"`T` pode ser qualquer coisa **que tenha** `id`":

```ts
function porId<T extends { id: number }>(itens: T[], id: number): T | undefined {
  return itens.find((item) => item.id === id);
}

porId(tarefas, 2)?.titulo; // o retorno é Tarefa, então .titulo existe
porId(["a", "b"], 1); // ❌ string não tem id
```

## `keyof`: chaves como tipo

`keyof T` é a union das chaves de `T`. `T[K]` é o tipo do valor naquela chave:

```ts
function pegar<T, K extends keyof T>(objeto: T, chave: K): T[K] {
  return objeto[chave];
}

pegar(tarefa, "status"); // tipo: "a-fazer" | "feita"
pegar(tarefa, "cor"); // ❌ Argument of type '"cor"' is not assignable to parameter of type 'keyof Tarefa'.
```

## Uma função genérica útil de verdade

```ts
function agruparPor<T, K extends PropertyKey>(itens: T[], chaveDe: (item: T) => K): Record<K, T[]> {
  const grupos = {} as Record<K, T[]>;
  for (const item of itens) {
    const chave = chaveDe(item);
    (grupos[chave] ??= []).push(item);
  }
  return grupos;
}

const porStatus = agruparPor(tarefas, (tarefa) => tarefa.status);
// Record<"a-fazer" | "feita", Tarefa[]>
```

`PropertyKey` é `string | number | symbol`: tudo o que pode ser chave de objeto.

💡 O JavaScript já tem `Object.groupBy(itens, fn)` (Node 21+, navegadores de 2024 em diante), com o mesmo tipo de assinatura.

## Tipos genéricos

```ts
type Resultado<T, E = string> = { ok: true; valor: T } | { ok: false; erro: E };

function dividir(a: number, b: number): Resultado<number> {
  if (b === 0) return { ok: false, erro: "divisão por zero" };
  return { ok: true, valor: a / b };
}

const r = dividir(10, 4);
if (r.ok) console.log(r.valor); // narrowing pela union discriminada
else console.log(r.erro);
```

`E = string` é um **padrão** para o parâmetro de tipo: `Resultado<number>` vale `Resultado<number, string>`.

## Classes genéricas

```ts
class Pilha<T> {
  private itens: T[] = [];
  empilhar(item: T): void {
    this.itens.push(item);
  }
  desempilhar(): T | undefined {
    return this.itens.pop();
  }
  get tamanho(): number {
    return this.itens.length;
  }
}

const pilha = new Pilha<string>();
pilha.empilhar(42); // ❌ Argument of type 'number' is not assignable to parameter of type 'string'.
```

## Generics que você vai usar sem escrever

| Tipo | Para quê |
|------|----------|
| `Promise<T>` | retorno de função `async` |
| `Array<T>` / `T[]` | listas |
| `Record<K, V>` | dicionários |
| `Map<K, V>`, `Set<T>` | coleções do JavaScript |
| `Partial<T>`, `Pick<T, K>`, `Omit<T, K>` | utility types (capítulo 9) |
| `useState<T>()`, `signal<T>()`, `HttpClient.get<T>()` | React e Angular |

## Saída do exemplo

```
10 undefined
Fazer o projeto
feita
{ feita: 2, 'a-fazer': 1 }
10/4 = 2.5
erro: divisão por zero
b 1
```

## Erros comuns

- ❌ Generic que aparece uma vez só: `function log<T>(x: T): void`. Se `T` não liga entrada e saída, use `unknown`.
- ❌ Restrição demais: `<T extends string>` quando `string` resolve.
- ⚠️ `{} as Record<K, T[]>` é uma **asserção**: você promete que o objeto vazio vai ser preenchido. Use só em código pequeno e bem testado.

## Exercícios

1. Escreva `ultimo<T>(itens: T[]): T | undefined`.
2. Escreva `semDuplicados<T>(itens: T[]): T[]` (dica: `Set`).
3. Escreva `ordenarPor<T>(itens: T[], chave: keyof T): T[]` que não altera o array original.

<details>
<summary>Ver respostas</summary>

```ts
function ultimo<T>(itens: T[]): T | undefined {
  return itens[itens.length - 1]; // ou itens.at(-1)
}

function semDuplicados<T>(itens: T[]): T[] {
  return [...new Set(itens)];
}

function ordenarPor<T>(itens: T[], chave: keyof T): T[] {
  return [...itens].sort((a, b) => (a[chave] < b[chave] ? -1 : a[chave] > b[chave] ? 1 : 0));
}
```
</details>
