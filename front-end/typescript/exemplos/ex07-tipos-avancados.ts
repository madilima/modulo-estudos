// Capítulo 9 — tipos que fazem tipos: keyof, typeof, indexed access, mapped,
// conditional, template literal e satisfies.

const rotas = {
  inicio: "/",
  trilha: "/trilha/:id",
  leitura: "/leitura/:apelido",
} as const;

type NomeDaRota = keyof typeof rotas; // "inicio" | "trilha" | "leitura"
type Caminho = (typeof rotas)[NomeDaRota]; // "/" | "/trilha/:id" | "/leitura/:apelido"

// Template literal type: extrai os parâmetros ":algo" de um caminho
type Parametros<C extends string> = C extends `${string}:${infer Nome}/${infer Resto}`
  ? Nome | Parametros<`/${Resto}`>
  : C extends `${string}:${infer Nome}`
    ? Nome
    : never;

function montarUrl<N extends NomeDaRota>(
  nome: N,
  ...[parametros]: Parametros<(typeof rotas)[N]> extends never
    ? []
    : [Record<Parametros<(typeof rotas)[N]>, string>]
): string {
  let caminho: string = rotas[nome];
  for (const [chave, valor] of Object.entries(parametros ?? {})) {
    caminho = caminho.replace(`:${chave}`, encodeURIComponent(String(valor)));
  }
  return caminho;
}

// Mapped type: percorre as chaves de um tipo e gera outro
interface Formulario {
  nome: string;
  email: string;
  idade: number;
}
type Erros<T> = { [K in keyof T]?: string };
type SomenteLeitura<T> = { readonly [K in keyof T]: T[K] };
type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };

// Conditional type
type Desembrulhar<T> = T extends Promise<infer Interno> ? Interno : T;
type A = Desembrulhar<Promise<number>>; // number
type B = Desembrulhar<string>; // string

// satisfies: confere o tipo sem "alargar" o valor
type Cor = "lilas" | "rosa" | "menta";
const paleta = {
  lilas: "#c8a2c8",
  rosa: [242, 220, 238],
  menta: "#98ff98",
} satisfies Record<Cor, string | number[]>;
// Com ": Record<...>" paleta.lilas seria string | number[]; com satisfies continua string:
const lilasEmMaiusculas = paleta.lilas.toUpperCase();

function validar(dados: Formulario): Erros<Formulario> {
  const erros: Erros<Formulario> = {};
  if (dados.nome.trim() === "") erros.nome = "obrigatório";
  if (!dados.email.includes("@")) erros.email = "e-mail inválido";
  if (dados.idade < 0) erros.idade = "idade inválida";
  return erros;
}

const getters: Getters<Pick<Formulario, "nome">> = { getNome: () => "Maria" };
const fixo: SomenteLeitura<Formulario> = { nome: "Ana", email: "a@b.c", idade: 30 };
const a: A = 42;
const b: B = "texto";

console.log(montarUrl("inicio"));
console.log(montarUrl("trilha", { id: "typescript" }));
console.log(montarUrl("leitura", { apelido: "generics e mais" }));
// montarUrl("trilha"); // ❌ Expected 2 arguments, but got 1.
console.log(validar({ nome: " ", email: "maria", idade: 20 }));
console.log(getters.getNome(), fixo.nome, a, b, lilasEmMaiusculas, paleta.rosa.length);
