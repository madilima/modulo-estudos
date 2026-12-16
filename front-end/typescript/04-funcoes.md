# 4. Funções

**Resposta direta:** anote o tipo de **cada parâmetro**. O retorno o TypeScript deduz, mas anotar em funções exportadas ajuda: se a implementação mudar sem querer, o erro aparece na função e não em quem a chama.

Exemplo do capítulo: [`exemplos/ex02-funcoes.ts`](exemplos/ex02-funcoes.ts).

## Parâmetros e retorno

```ts
function somar(a: number, b: number): number {
  return a + b;
}

const multiplicar = (a: number, b: number) => a * b; // retorno deduzido: number

somar(2); // ❌ Expected 2 arguments, but got 1.
```

## Opcional, padrão e rest

```ts
function saudar(nome: string, saudacao = "Olá", pontuacao?: string): string {
  return `${saudacao}, ${nome}${pontuacao ?? "!"}`;
}

saudar("Maria"); // "Olá, Maria!"
saudar("Maria", "Bom dia", "."); // "Bom dia, Maria."

function media(...valores: number[]): number {
  if (valores.length === 0) return 0;
  return valores.reduce((total, valor) => total + valor, 0) / valores.length;
}
media(7, 8, 10); // 8.33...
```

| Sintaxe | Significa | Tipo dentro da função |
|---------|-----------|-----------------------|
| `x?: string` | pode não ser passado | `string \| undefined` |
| `x = "Olá"` | se não vier, vale `"Olá"` | `string` (tipo deduzido do padrão) |
| `...x: number[]` | quantos vierem | `number[]` |

⚠️ Parâmetros opcionais e com padrão vêm **depois** dos obrigatórios.

## Parâmetro objeto (o jeito mais legível)

Com mais de dois ou três parâmetros, receba um objeto. A chamada fica autoexplicativa e a ordem deixa de importar:

```ts
function criarUsuario({ nome, idade = 18 }: { nome: string; idade?: number }) {
  return { nome, idade, criadoEm: "2026-12-16" };
}

criarUsuario({ nome: "Ana" }); // { nome: 'Ana', idade: 18, criadoEm: '2026-12-16' }
```

## Tipo de função e callbacks

```ts
type Transformacao = (texto: string) => string;

function aplicarEmTodos(textos: string[], transformar: Transformacao): string[] {
  return textos.map(transformar);
}

aplicarEmTodos(["ts", "go"], (texto) => texto.toUpperCase()); // [ 'TS', 'GO' ]
```

Repare: no callback `(texto) => ...` não foi preciso anotar `texto`. O TypeScript sabe pelo contexto (*contextual typing*).

## `void` e `never`

```ts
function registrar(mensagem: string): void {
  console.log(`[log] ${mensagem}`); // não devolve nada útil
}

function falhar(mensagem: string): never {
  throw new Error(mensagem); // nunca termina normalmente
}
```

`never` aparece também no capítulo 6, para garantir que todos os casos de um `switch` foram tratados.

## Sobrecarga

Quando a função aceita formas diferentes de entrada, você pode declarar cada assinatura. Só a última tem corpo e ela não é visível para quem chama:

```ts
function formatar(valor: number): string;
function formatar(valor: Date): string;
function formatar(valor: number | Date): string {
  if (typeof valor === "number") {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  return valor.toLocaleDateString("pt-BR", { timeZone: "UTC" });
}
```

💡 Muitas vezes uma union (`number | Date`) na assinatura já resolve. Use sobrecarga quando o **tipo do retorno** depende do tipo da entrada.

## Erros em `catch` são `unknown`

```ts
try {
  falhar("algo deu errado");
} catch (erro) {
  erro.message; // ❌ 'erro' is of type 'unknown'.
  if (erro instanceof Error) console.log("capturado:", erro.message); // ✅
}
```

Em JavaScript, dá para fazer `throw "texto"` ou `throw 42`. Por isso o TypeScript não promete que o erro é um `Error`.

## Saída do exemplo

```
5
Olá, Maria!
Bom dia, Maria.
8.33
[ 'TS', 'GO' ]
[log] pronto
R$ 1.234,50
16/12/2026
{ nome: 'Ana', idade: 18, criadoEm: '2026-12-16' }
capturado: algo deu errado
```

## Exercícios

1. Escreva `maior(...numeros: number[])` que devolve o maior número ou `undefined` se a lista estiver vazia. Qual é o tipo do retorno?
2. Escreva `repetir(texto: string, vezes = 2, separador?: string)`.
3. Crie o tipo `Validador = (valor: string) => string | null` (devolve a mensagem de erro ou `null`) e uma função `validarTudo(valor, validadores: Validador[])` que devolve a lista de erros.

<details>
<summary>Ver respostas</summary>

```ts
function maior(...numeros: number[]): number | undefined {
  return numeros.length === 0 ? undefined : Math.max(...numeros);
}

function repetir(texto: string, vezes = 2, separador?: string): string {
  return Array(vezes).fill(texto).join(separador ?? "");
}

type Validador = (valor: string) => string | null;

function validarTudo(valor: string, validadores: Validador[]): string[] {
  return validadores.map((validar) => validar(valor)).filter((erro): erro is string => erro !== null);
}

const obrigatorio: Validador = (v) => (v.trim() === "" ? "obrigatório" : null);
const minimo3: Validador = (v) => (v.length < 3 ? "mínimo de 3 letras" : null);
validarTudo("a", [obrigatorio, minimo3]); // [ 'mínimo de 3 letras' ]
```
</details>
