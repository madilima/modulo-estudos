// Capítulo 4 — funções: parâmetros, retorno, opcionais, padrão, rest, sobrecarga e callbacks.

function somar(a: number, b: number): number {
  return a + b;
}

// Parâmetro opcional (?) e valor padrão (=)
function saudar(nome: string, saudacao = "Olá", pontuacao?: string): string {
  return `${saudacao}, ${nome}${pontuacao ?? "!"}`;
}

// Rest: quantos números vierem
function media(...valores: number[]): number {
  if (valores.length === 0) return 0;
  return valores.reduce((total, valor) => total + valor, 0) / valores.length;
}

// Tipo de função como contrato de callback
type Transformacao = (texto: string) => string;

function aplicarEmTodos(textos: string[], transformar: Transformacao): string[] {
  return textos.map(transformar);
}

// void: a função não devolve nada útil
function registrar(mensagem: string): void {
  console.log(`[log] ${mensagem}`);
}

// never: a função nunca termina normalmente
function falhar(mensagem: string): never {
  throw new Error(mensagem);
}

// Sobrecarga: assinaturas diferentes, uma implementação
function formatar(valor: number): string;
function formatar(valor: Date): string;
function formatar(valor: number | Date): string {
  if (typeof valor === "number") {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  return valor.toLocaleDateString("pt-BR", { timeZone: "UTC" });
}

// Objeto como parâmetro, com desestruturação tipada
function criarUsuario({ nome, idade = 18 }: { nome: string; idade?: number }) {
  return { nome, idade, criadoEm: "2026-12-16" }; // retorno inferido
}

console.log(somar(2, 3));
console.log(saudar("Maria"));
console.log(saudar("Maria", "Bom dia", "."));
console.log(media(7, 8, 10).toFixed(2));
console.log(aplicarEmTodos(["ts", "go"], (texto) => texto.toUpperCase()));
registrar("pronto");
console.log(formatar(1234.5));
console.log(formatar(new Date(Date.UTC(2026, 11, 16))));
console.log(criarUsuario({ nome: "Ana" }));

try {
  falhar("algo deu errado");
} catch (erro) {
  // erro é unknown: confirme que é um Error antes de ler .message
  if (erro instanceof Error) console.log("capturado:", erro.message);
}
