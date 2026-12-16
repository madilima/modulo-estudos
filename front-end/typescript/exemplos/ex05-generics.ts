// Capítulo 7 — generics: funções e tipos que funcionam com qualquer tipo, sem perder qual.

function primeiro<T>(itens: T[]): T | undefined {
  return itens[0];
}

// Restrição: T precisa ter id
function porId<T extends { id: number }>(itens: T[], id: number): T | undefined {
  return itens.find((item) => item.id === id);
}

// keyof: K só pode ser uma chave de T, e o retorno é o tipo daquela chave
function pegar<T, K extends keyof T>(objeto: T, chave: K): T[K] {
  return objeto[chave];
}

function agruparPor<T, K extends PropertyKey>(itens: T[], chaveDe: (item: T) => K): Record<K, T[]> {
  const grupos = {} as Record<K, T[]>;
  for (const item of itens) {
    const chave = chaveDe(item);
    (grupos[chave] ??= []).push(item);
  }
  return grupos;
}

// Tipo genérico: o resultado de uma operação que pode falhar
type Resultado<T, E = string> = { ok: true; valor: T } | { ok: false; erro: E };

function dividir(a: number, b: number): Resultado<number> {
  if (b === 0) return { ok: false, erro: "divisão por zero" };
  return { ok: true, valor: a / b };
}

// Classe genérica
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

interface Tarefa {
  id: number;
  titulo: string;
  status: "a-fazer" | "feita";
}

const tarefas: Tarefa[] = [
  { id: 1, titulo: "Estudar generics", status: "feita" },
  { id: 2, titulo: "Fazer o projeto", status: "a-fazer" },
  { id: 3, titulo: "Revisar narrowing", status: "feita" },
];

console.log(primeiro([10, 20, 30]), primeiro<string>([]));
console.log(porId(tarefas, 2)?.titulo);
console.log(pegar(tarefas[0]!, "status")); // tipo: "a-fazer" | "feita"
const porStatus = agruparPor(tarefas, (tarefa) => tarefa.status);
console.log(Object.fromEntries(Object.entries(porStatus).map(([s, lista]) => [s, lista.length])));

for (const [a, b] of [[10, 4], [1, 0]] as const) {
  const resultado = dividir(a, b);
  console.log(resultado.ok ? `${a}/${b} = ${resultado.valor}` : `erro: ${resultado.erro}`);
}

const pilha = new Pilha<string>();
pilha.empilhar("a");
pilha.empilhar("b");
console.log(pilha.desempilhar(), pilha.tamanho);
