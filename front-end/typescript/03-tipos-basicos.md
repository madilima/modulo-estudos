# 3. Tipos básicos

**Resposta direta:** os tipos primitivos são `string`, `number`, `boolean`, `bigint`, `symbol`, `null` e `undefined`. Na maior parte do tempo você **não escreve** o tipo: o TypeScript deduz (inferência). Escreva quando não houver valor inicial, nos parâmetros de função e nas fronteiras do sistema.

Exemplo do capítulo: [`exemplos/ex01-tipos-basicos.ts`](exemplos/ex01-tipos-basicos.ts).

## Inferência: deixe o TypeScript trabalhar

```ts
let nome = "Maria"; // string
const ano = 2026; // 2026 (literal!), porque const nunca muda
let ativo = true; // boolean

let pontuacao: number; // sem valor inicial: anote
pontuacao = 87.5;
```

❌ Anotação redundante só polui:

```ts
const nome: string = "Maria"; // o ": string" não acrescenta nada
```

## Primitivos

| Tipo | Exemplos | Observação |
|------|----------|------------|
| `string` | `"a"`, `'b'`, `` `c ${x}` `` | |
| `number` | `42`, `3.14`, `NaN`, `Infinity` | inteiro e decimal são o mesmo tipo |
| `boolean` | `true`, `false` | |
| `bigint` | `10n` | inteiros enormes |
| `null`, `undefined` | | tipos próprios com `strict` |
| `symbol` | `Symbol("id")` | raro no dia a dia |

⚠️ Use os nomes em **minúsculas**. `String`, `Number` e `Boolean` (maiúsculas) são os objetos "embrulho" do JavaScript e quase nunca são o que você quer.

## Arrays e tuplas

```ts
const linguagens: string[] = ["TypeScript", "Java", "Go"];
const notas: Array<number> = [8, 9.5, 7]; // mesma coisa, outra escrita

const coordenada: [number, number] = [-29.79, -51.15]; // tupla: tamanho e tipo por posição
const [latitude, longitude] = coordenada;

type Linha = [nome: string, idade: number]; // tupla com rótulos (só documentação)
```

Com `noUncheckedIndexedAccess` ligado, ler um índice devolve `T | undefined`, porque o índice pode não existir:

```ts
const primeira = linguagens[0]; // string | undefined
primeira.toLowerCase(); // ❌ 'primeira' is possibly 'undefined'.
primeira?.toLowerCase(); // ✅
```

## `any` × `unknown`

| | `any` | `unknown` |
|--|-------|-----------|
| Aceita qualquer valor | sim | sim |
| Deixa usar sem checar | **sim** (desliga o TypeScript) | **não** |
| Quando usar | quase nunca; migração de JS | dados de fora: `JSON.parse`, `catch`, APIs |

```ts
const veioDeFora: unknown = JSON.parse('{"idade": 21}');

veioDeFora.idade; // ❌ 'veioDeFora' is of type 'unknown'.

if (typeof veioDeFora === "object" && veioDeFora !== null && "idade" in veioDeFora) {
  console.log("idade recebida:", veioDeFora.idade); // ✅ depois de checar
}
```

💡 Regra prática: quando não sabe o tipo, use `unknown` e prove o que é. `any` espalha: tudo o que encosta nele vira `any` também.

## `null` e `undefined`

Com `strict`, um `string` **não** pode ser `undefined`. Se pode faltar, diga:

```ts
let apelido: string | undefined;
console.log(apelido ?? "(sem apelido)"); // ?? usa o da direita se for null/undefined
apelido = "Madu";
console.log(apelido.toUpperCase()); // ✅ o TypeScript sabe que agora tem valor
```

Ferramentas para lidar com "pode não ter":

| Operador | Exemplo | Faz |
|----------|---------|-----|
| `?.` | `usuario?.endereco?.cidade` | para e devolve `undefined` se algo no caminho não existir |
| `??` | `nome ?? "Anônimo"` | valor padrão só para `null`/`undefined` (diferente de `\|\|`, que troca também `0` e `""`) |
| `!` | `elemento!.focus()` | "confie em mim, não é nulo". ⚠️ Se você errar, quebra rodando. |

## Tipos literais e unions

Um tipo pode ser um **valor exato**. Juntando com `|` (união), você cria um conjunto fechado de opções:

```ts
type Tema = "claro" | "escuro";
let tema: Tema = "escuro";
tema = "azul"; // ❌ Type '"azul"' is not assignable to type 'Tema'.
```

Isso substitui muita constante mágica e muito `enum` (capítulo 8).

## Saída do exemplo

```
idade recebida: 21
apelido: (sem apelido)
apelido em maiúsculas: MADU
primeira linguagem: typescript
{
  nome: 'Maria',
  ano: 2026,
  ativo: true,
  pontuacao: 87.5,
  notas: [ 8, 9.5, 7 ],
  latitude: -29.79,
  longitude: -51.15,
  tema: 'escuro'
}
typeof em tempo de execução: string number object
```

Repare na última linha: rodando, a tupla é um `object` (um array comum). Os tipos do TypeScript não existem em tempo de execução.

## Exercícios

1. Declare uma variável `const cidades` com três cidades e passe o mouse: qual tipo aparece? E se trocar para `let`?
2. Crie `type Dia = "seg" | "ter" | "qua" | "qui" | "sex"` e uma função que recebe um `Dia`. Tente chamar com `"sab"`.
3. Faça `JSON.parse` de `'{"preco": 10}'` guardando em `unknown` e some 5 ao preço, provando antes que ele é número.

<details>
<summary>Ver respostas</summary>

1. Com `const`, aparece `string[]`. Com `let`, também `string[]`: o array em si é mutável. Para literais, use `as const`, que dá `readonly ["...", "...", "..."]`.
2. `❌ Argument of type '"sab"' is not assignable to parameter of type 'Dia'.`
3.
```ts
const dados: unknown = JSON.parse('{"preco": 10}');
if (typeof dados === "object" && dados !== null && "preco" in dados && typeof dados.preco === "number") {
  console.log(dados.preco + 5); // 15
}
```
</details>
