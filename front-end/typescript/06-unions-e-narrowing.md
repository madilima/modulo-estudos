# 6. Unions e narrowing

**Resposta direta:** uma **union** (`A | B`) diz que o valor pode ser de um tipo ou de outro. **Narrowing** é o TypeScript acompanhar os seus `if`, `switch` e `return` para saber qual dos tipos está valendo em cada trecho. É o recurso que mais diferencia TypeScript de "Java com outra sintaxe".

Exemplo do capítulo: [`exemplos/ex04-unions-narrowing.ts`](exemplos/ex04-unions-narrowing.ts).

## Estreitando com `typeof`

```ts
function tamanho(valor: string | string[]): number {
  if (typeof valor === "string") {
    return valor.length; // aqui valor é string
  }
  return valor.length; // aqui só sobrou string[]
}
```

## As ferramentas de narrowing

| Checagem | Serve para | Exemplo |
|----------|-----------|---------|
| `typeof x === "..."` | primitivos | `typeof x === "number"` |
| `x === null`, `x !== undefined` | tirar o "vazio" | `if (usuario) ...` |
| `"campo" in x` | objetos com campos diferentes | `"latitude" in local` |
| `x instanceof Classe` | instâncias de classe | `erro instanceof Error` |
| `Array.isArray(x)` | arrays | |
| `x.tipo === "pix"` | unions discriminadas | veja abaixo |
| função `x is T` | qualquer regra sua | type guard |

⚠️ `typeof null === "object"`. Por isso o teste de objeto é sempre `typeof x === "object" && x !== null`.

## Union discriminada: o padrão mais útil

Cada variante tem um campo com um **valor literal diferente** (o discriminante). Checando esse campo, o TypeScript sabe quais outros campos existem:

```ts
type Pagamento =
  | { tipo: "pix"; chave: string }
  | { tipo: "cartao"; numeroFinal: string; parcelas: number }
  | { tipo: "boleto"; vencimento: string };

function descreverPagamento(pagamento: Pagamento): string {
  switch (pagamento.tipo) {
    case "pix":
      return `Pix para ${pagamento.chave}`;
    case "cartao":
      return `Cartão final ${pagamento.numeroFinal} em ${pagamento.parcelas}x`;
    case "boleto":
      return `Boleto com vencimento em ${pagamento.vencimento}`;
    default: {
      const impossivel: never = pagamento;
      return impossivel;
    }
  }
}
```

O `default` com `never` é a **checagem de exaustividade**: se amanhã alguém acrescentar `{ tipo: "dinheiro" }` ao tipo e esquecer de tratar, o código para de compilar:

```
❌ Type '{ tipo: "dinheiro"; }' is not assignable to type 'never'.
```

Onde isso aparece no mundo real: estados de tela (`carregando | sucesso | erro`), ações de um reducer no React, eventos, respostas de API, mensagens entre sistemas.

```ts
type Estado<T> =
  | { status: "carregando" }
  | { status: "sucesso"; dados: T }
  | { status: "erro"; mensagem: string };
```

Compare com a versão "tudo opcional", que permite estados impossíveis (`carregando` **e** com `erro` ao mesmo tempo):

```ts
// ❌ evite
interface EstadoRuim<T> {
  carregando: boolean;
  dados?: T;
  erro?: string;
}
```

## Type guard: a sua própria checagem

Uma função que devolve `valor is Tipo` ensina ao TypeScript uma regra nova:

```ts
interface Livro {
  titulo: string;
  paginas: number;
}

function ehLivro(valor: unknown): valor is Livro {
  return (
    typeof valor === "object" &&
    valor !== null &&
    "titulo" in valor &&
    typeof valor.titulo === "string" &&
    "paginas" in valor &&
    typeof valor.paginas === "number"
  );
}

const recebidos: unknown[] = [{ titulo: "Dom Casmurro", paginas: 256 }, { titulo: 42 }, "texto"];
const livros = recebidos.filter(ehLivro); // Livro[]
```

⚠️ O TypeScript **confia** no type guard. Se a sua checagem estiver errada, o tipo também estará.

## Saída do exemplo

```
10 3
Pix para maria@exemplo.com
Cartão final 4242 em 3x
Boleto com vencimento em 2026-12-20
livros válidos: [ { titulo: 'Dom Casmurro', paginas: 256 } ]
falhou | ops | erro desconhecido
```

## Exercícios

1. Modele `Forma` como union discriminada de círculo (`raio`), retângulo (`largura`, `altura`) e triângulo (`base`, `altura`). Escreva `area(forma)` com checagem de exaustividade.
2. Acrescente um quadrado ao tipo e veja o erro aparecer. Corrija.
3. Escreva o type guard `ehListaDeNumeros(valor: unknown): valor is number[]`.

<details>
<summary>Ver respostas</summary>

```ts
type Forma =
  | { tipo: "circulo"; raio: number }
  | { tipo: "retangulo"; largura: number; altura: number }
  | { tipo: "triangulo"; base: number; altura: number }
  | { tipo: "quadrado"; lado: number };

function area(forma: Forma): number {
  switch (forma.tipo) {
    case "circulo":
      return Math.PI * forma.raio ** 2;
    case "retangulo":
      return forma.largura * forma.altura;
    case "triangulo":
      return (forma.base * forma.altura) / 2;
    case "quadrado":
      return forma.lado ** 2;
    default: {
      const impossivel: never = forma;
      return impossivel;
    }
  }
}

function ehListaDeNumeros(valor: unknown): valor is number[] {
  return Array.isArray(valor) && valor.every((item) => typeof item === "number");
}
```
</details>
