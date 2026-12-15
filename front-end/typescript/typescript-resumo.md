# Resumo: Métodos de Array e Utility Types (JavaScript/TypeScript)

---

# Parte 1: `map`, `filter` e `reduce`

Os três são métodos de array que recebem uma função (callback) e **não alteram o array original**: sempre retornam algo novo.

## `map`: transforma cada item

Retorna um **novo array do mesmo tamanho**, com cada elemento transformado.

```ts
const nums = [1, 2, 3];
const dobro = nums.map(n => n * 2);
// [2, 4, 6]
```

Use quando quiser "converter" cada item em outra coisa.

## `filter`: seleciona itens

Retorna um **novo array só com os itens em que a função retorna `true`**. Pode ficar menor.

```ts
const nums = [1, 2, 3, 4];
const pares = nums.filter(n => n % 2 === 0);
// [2, 4]
```

Use quando quiser "remover" o que não interessa.

## `reduce`: acumula tudo em um único valor

Percorre o array carregando um **acumulador** e retorna **um único resultado** (número, objeto, string, outro array...).

```ts
const nums = [1, 2, 3, 4];
const soma = nums.reduce((acc, n) => acc + n, 0);
// 10
```

- `acc` é o valor acumulado até agora
- `n` é o item atual
- `0` é o valor inicial do acumulador (sempre passe um, evita bugs com array vazio)

## Exemplo combinando os três

```ts
type Produto = { nome: string; preco: number; emEstoque: boolean };

const produtos: Produto[] = [
  { nome: "Mouse", preco: 50, emEstoque: true },
  { nome: "Teclado", preco: 120, emEstoque: false },
  { nome: "Monitor", preco: 900, emEstoque: true },
];

const totalEmEstoque = produtos
  .filter(p => p.emEstoque)                // só os disponíveis
  .map(p => p.preco)                       // [50, 900]
  .reduce((acc, preco) => acc + preco, 0); // 950
```

### Resumo

| Método   | Retorna                         |
|----------|---------------------------------|
| `map`    | Mesmo tamanho, itens transformados |
| `filter` | Mesmos itens, só os que passam  |
| `reduce` | Um único valor                  |

---

# Parte 2: Utility Types do TypeScript

**Utility types** são "funções de tipo": recebem um tipo e devolvem outro tipo transformado. Elas só existem em tempo de compilação (somem no JavaScript final) e são globais, sem precisar de import.

Tipo base usado nos exemplos:

```ts
interface Usuario {
  id: number;
  nome: string;
  email: string;
  idade?: number;
}
```

## Para objetos

### `Partial<T>`: tudo opcional

```ts
type UsuarioUpdate = Partial<Usuario>;
// { id?: number; nome?: string; email?: string; idade?: number }

function atualizar(id: number, dados: Partial<Usuario>) { /* ... */ }
atualizar(1, { nome: "Ana" }); // ok, só manda o que mudou
```

Use em updates/patches.

### `Required<T>`: tudo obrigatório (oposto do Partial)

```ts
type UsuarioCompleto = Required<Usuario>;
// idade deixa de ser opcional
```

### `Readonly<T>`: nada pode ser reatribuído

```ts
const u: Readonly<Usuario> = { id: 1, nome: "Ana", email: "a@a.com" };
u.nome = "Bia"; // ❌ erro
```

Útil para config, estado imutável, retorno de `Object.freeze`.

### `Record<K, V>`: objeto com chaves K e valores V

```ts
type Papel = "admin" | "editor" | "leitor";

const permissoes: Record<Papel, string[]> = {
  admin: ["tudo"],
  editor: ["editar"],
  leitor: ["ver"],
}; // esquecer uma chave dá erro
```

Use para "dicionários"/mapas tipados.

### `Pick<T, Chaves>`: pega só algumas propriedades

```ts
type UsuarioResumo = Pick<Usuario, "id" | "nome">;
// { id: number; nome: string }
```

### `Omit<T, Chaves>`: tira algumas propriedades (oposto do Pick)

```ts
type NovoUsuario = Omit<Usuario, "id">;
// tudo menos id; ótimo para o payload de criação
```

## Para unions

### `Exclude<Union, Remover>`: tira membros da union

```ts
type Status = "ativo" | "inativo" | "banido";
type StatusOk = Exclude<Status, "banido">; // "ativo" | "inativo"
```

### `Extract<Union, Manter>`: mantém só os que batem (oposto do Exclude)

```ts
type SoBanido = Extract<Status, "banido" | "pendente">; // "banido"
```

### `NonNullable<T>`: remove `null` e `undefined`

```ts
type Talvez = string | null | undefined;
type Certo = NonNullable<Talvez>; // string
```

> **Dica:** `Pick`/`Omit` trabalham com **propriedades de objeto**; `Extract`/`Exclude` trabalham com **membros de union**.

## Para funções

### `ReturnType<F>`: tipo do retorno

```ts
function criarUsuario() {
  return { id: 1, nome: "Ana", ativo: true };
}

type Criado = ReturnType<typeof criarUsuario>;
// { id: number; nome: string; ativo: boolean }
```

Muito útil quando o tipo não foi declarado em lugar nenhum (ex.: retorno de libs).

### `Parameters<F>`: tupla com os tipos dos parâmetros

```ts
function enviar(para: string, assunto: string, urgente: boolean) {}

type Args = Parameters<typeof enviar>;
// [para: string, assunto: string, urgente: boolean]

type Primeiro = Parameters<typeof enviar>[0]; // string
```

### `Awaited<T>`: "desembrulha" Promise (como o `await`)

```ts
async function buscar() {
  return { id: 1 };
}

type Resultado = Awaited<ReturnType<typeof buscar>>; // { id: number }
```

Combinação clássica: `Awaited<ReturnType<...>>` para pegar o tipo resolvido de uma função async.

## Menos usados (vale saber que existem)

- **`ConstructorParameters<C>` / `InstanceType<C>`**: o mesmo que `Parameters`/`ReturnType`, mas para classes (args do construtor / tipo da instância).
- **`NoInfer<T>`** (TS 5.4+): impede que o TS use aquele parâmetro para inferir o genérico. Ex.: o valor padrão precisa ser um dos itens da lista, não ampliar a lista.
- **`ThisParameterType`, `OmitThisParameter`, `ThisType`**: lidam com o tipo de `this` em funções. Raro no dia a dia.
- **`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`**: transformam tipos string literais, ex.: `Capitalize<"nome">` → `"Nome"`.

## Resumo

| Utility type                              | O que faz                               |
|-------------------------------------------|-----------------------------------------|
| `Partial` / `Required` / `Readonly`       | Mudam os modificadores de todas as props |
| `Pick` / `Omit`                           | Escolhem/removem props de objeto        |
| `Record`                                  | Monta objeto chave → valor              |
| `Exclude` / `Extract` / `NonNullable`     | Filtram unions                          |
| `ReturnType` / `Parameters` / `Awaited`   | Extraem tipos de funções                |

---

**Fonte:** [TypeScript: Documentation - Utility Types](https://www.typescriptlang.org/docs/handbook/utility-types.html)
