# 5. Objetos: `interface` e `type`

**Resposta direta:** descreva a forma de um objeto com `interface` ou `type`. Para objetos, os dois servem; a diferença prática é pequena. Escolha um padrão no projeto e siga. Um costume comum: `interface` para formas de objetos, `type` para unions, tuplas e tipos derivados.

Exemplo do capítulo: [`exemplos/ex03-objetos.ts`](exemplos/ex03-objetos.ts).

## Declarando

```ts
interface Endereco {
  cidade: string;
  uf: string;
}

interface Pessoa {
  readonly id: number; // não pode ser reatribuído
  nome: string;
  email?: string; // opcional
  endereco: Endereco; // objeto dentro de objeto
}

type Ponto = { x: number; y: number }; // mesma ideia com type
```

## Estendendo

```ts
interface Aluna extends Pessoa {
  curso: string;
  semestre: number;
}

type Funcionaria = Pessoa & { cargo: string; salario: number }; // interseção
```

## `interface` × `type`

| | `interface` | `type` |
|--|-------------|--------|
| Forma de objeto | ✅ | ✅ |
| Union (`A \| B`) | ❌ | ✅ |
| Tupla, primitivo, função | ❌ (função até dá) | ✅ |
| Estender | `extends` | `&` |
| Declarar duas vezes e juntar (*declaration merging*) | ✅ | ❌ erro |
| Mensagens de erro | mostra o nome | às vezes expande o tipo inteiro |

## `readonly`

```ts
maria.id = 2; // ❌ Cannot assign to 'id' because it is a read-only property.

const cores: readonly string[] = ["lilás", "rosa"];
cores.push("azul"); // ❌ Property 'push' does not exist on type 'readonly string[]'.
```

⚠️ `readonly` só existe na compilação e é **raso**: `readonly endereco: Endereco` impede trocar o endereço, mas não impede `pessoa.endereco.cidade = "X"`.

## `as const`

Transforma um objeto ou array literal em **tudo readonly e literal**:

```ts
const config = { tema: "escuro", fonte: 16 } as const;
// tipo: { readonly tema: "escuro"; readonly fonte: 16 }
```

Muito usado para listas de opções e para derivar tipos a partir de valores (capítulo 9).

## Chaves dinâmicas: `Record` e index signature

```ts
const estoque: Record<string, number> = { caneta: 10, caderno: 3 };
estoque["borracha"] = 7;

// O mesmo, escrito como index signature:
interface Estoque {
  [produto: string]: number;
}
```

`Record<"a" | "b", number>` com chaves fixas obriga a ter **todas** elas, ótimo para tabelas completas:

```ts
type Prioridade = "baixa" | "media" | "alta";
const peso: Record<Prioridade, number> = { alta: 0, media: 1, baixa: 2 }; // faltou uma? erro
```

## Tipagem estrutural e a checagem de campo a mais

O TypeScript aceita qualquer objeto que **tenha** os campos pedidos:

```ts
const visitante = { id: 99, nome: "Visitante", endereco: { cidade: "Canoas", uf: "RS" }, extra: true };
descrever(visitante); // ✅ tem tudo o que Pessoa pede; "extra" é ignorado
```

Mas quando você escreve o objeto **literal** direto na atribuição, campo a mais vira erro, porque quase sempre é digitação errada:

```ts
const errado: Endereco = { cidade: "X", uf: "RS", cep: "000" };
// ❌ Object literal may only specify known properties, and 'cep' does not exist in type 'Endereco'.
```

## Saída do exemplo

```
Visitante (Canoas/RS) — sem e-mail
Maria (São Leopoldo/RS) — sem e-mail
Ana (Porto Alegre/RS) — ana@exemplo.com
semestre: 5
estoque: { caneta: 10, caderno: 3, borracha: 7 }
lilás, rosa escuro
```

## Exercícios

1. Modele um `Produto` com `id` somente leitura, `nome`, `preco`, `descricao` opcional e `categorias` (lista de textos).
2. Crie `ProdutoDigital`, que estende `Produto` com `urlDownload` e `tamanhoMb`.
3. Escreva `totalPorCategoria(produtos: Produto[]): Record<string, number>` que soma os preços de cada categoria.

<details>
<summary>Ver respostas</summary>

```ts
interface Produto {
  readonly id: number;
  nome: string;
  preco: number;
  descricao?: string;
  categorias: string[];
}

interface ProdutoDigital extends Produto {
  urlDownload: string;
  tamanhoMb: number;
}

function totalPorCategoria(produtos: Produto[]): Record<string, number> {
  const totais: Record<string, number> = {};
  for (const produto of produtos) {
    for (const categoria of produto.categorias) {
      totais[categoria] = (totais[categoria] ?? 0) + produto.preco;
    }
  }
  return totais;
}
```
</details>
