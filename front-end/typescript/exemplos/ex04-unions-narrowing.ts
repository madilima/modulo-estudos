// Capítulo 6 — unions e narrowing: o TypeScript acompanha os seus ifs.

function tamanho(valor: string | string[]): number {
  if (typeof valor === "string") return valor.length; // aqui valor é string
  return valor.length; // aqui é string[]
}

// Union discriminada: um campo literal (tipo) diz qual é a variante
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
      // Se alguém criar uma variante nova e esquecer de tratar, isto não compila.
      const impossivel: never = pagamento;
      return impossivel;
    }
  }
}

// Type guard próprio: "valor is Tipo"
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

// in, instanceof e checagem de null também estreitam
function textoDoErro(erro: unknown): string {
  if (erro instanceof Error) return erro.message;
  if (typeof erro === "string") return erro;
  return "erro desconhecido";
}

console.log(tamanho("TypeScript"), tamanho(["a", "b", "c"]));

const pagamentos: Pagamento[] = [
  { tipo: "pix", chave: "maria@exemplo.com" },
  { tipo: "cartao", numeroFinal: "4242", parcelas: 3 },
  { tipo: "boleto", vencimento: "2026-12-20" },
];
pagamentos.forEach((pagamento) => console.log(descreverPagamento(pagamento)));

const recebidos: unknown[] = [{ titulo: "Dom Casmurro", paginas: 256 }, { titulo: 42 }, "texto"];
const livros = recebidos.filter(ehLivro); // Livro[] graças ao type guard
console.log("livros válidos:", livros);

console.log(textoDoErro(new Error("falhou")), "|", textoDoErro("ops"), "|", textoDoErro(404));
