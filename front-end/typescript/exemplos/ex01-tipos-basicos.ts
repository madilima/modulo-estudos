// Capítulo 3 — tipos básicos, inferência e o que o TypeScript faz (e não faz).

// Inferência: o tipo vem do valor. Anotar aqui seria redundante.
let nome = "Maria";
const ano = 2026; // const: o tipo é o literal 2026, não "number"
let ativo = true;

// Anotação: necessária quando não há valor inicial.
let pontuacao: number;
pontuacao = 87.5;

// Arrays e tuplas
const linguagens: string[] = ["TypeScript", "Java", "Go"];
const notas: Array<number> = [8, 9.5, 7];
const coordenada: [number, number] = [-29.79, -51.15]; // tupla: tamanho e posição fixos
const [latitude, longitude] = coordenada;

// any desliga a checagem; unknown obriga a checar antes de usar.
const veioDeFora: unknown = JSON.parse('{"idade": 21}');
if (typeof veioDeFora === "object" && veioDeFora !== null && "idade" in veioDeFora) {
  console.log("idade recebida:", veioDeFora.idade);
}

// null e undefined são tipos próprios com strict ligado.
let apelido: string | undefined;
console.log("apelido:", apelido ?? "(sem apelido)");
apelido = "Madu";
console.log("apelido em maiúsculas:", apelido.toUpperCase());

// Tipos literais e unions de literais
type Tema = "claro" | "escuro";
let tema: Tema = "escuro";
// tema = "azul"; // ❌ Type '"azul"' is not assignable to type 'Tema'.

// noUncheckedIndexedAccess: ler um índice pode dar undefined.
const primeira = linguagens[0]; // string | undefined
console.log("primeira linguagem:", primeira?.toLowerCase());

console.log({ nome, ano, ativo, pontuacao, notas, latitude, longitude, tema });
console.log("typeof em tempo de execução:", typeof nome, typeof ano, typeof coordenada);
