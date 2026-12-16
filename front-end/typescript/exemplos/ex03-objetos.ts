// Capítulo 5 — objetos: type × interface, opcionais, readonly, extensão e índices.

interface Endereco {
  cidade: string;
  uf: string;
}

interface Pessoa {
  readonly id: number;
  nome: string;
  email?: string; // opcional
  endereco: Endereco;
}

// interface estende interface
interface Aluna extends Pessoa {
  curso: string;
  semestre: number;
}

// type faz o mesmo com interseção (&)
type Funcionaria = Pessoa & { cargo: string; salario: number };

const maria: Aluna = {
  id: 1,
  nome: "Maria",
  endereco: { cidade: "São Leopoldo", uf: "RS" },
  curso: "ADS",
  semestre: 4,
};

// maria.id = 2; // ❌ Cannot assign to 'id' because it is a read-only property.
maria.semestre += 1;

const ana: Funcionaria = {
  id: 2,
  nome: "Ana",
  email: "ana@exemplo.com",
  endereco: { cidade: "Porto Alegre", uf: "RS" },
  cargo: "Dev",
  salario: 7500,
};

// Index signature: chaves que você não conhece de antemão
const estoque: Record<string, number> = { caneta: 10, caderno: 3 };
estoque["borracha"] = 7;

// Excess property check: objeto literal com campo a mais é erro
// const errado: Endereco = { cidade: "X", uf: "RS", cep: "000" }; // ❌

function descrever(pessoa: Pessoa): string {
  const contato = pessoa.email ?? "sem e-mail";
  return `${pessoa.nome} (${pessoa.endereco.cidade}/${pessoa.endereco.uf}) — ${contato}`;
}

// Tipagem estrutural: basta ter a forma certa
const visitante = { id: 99, nome: "Visitante", endereco: { cidade: "Canoas", uf: "RS" }, extra: true };
console.log(descrever(visitante)); // ok: variável (não literal) com campos a mais

console.log(descrever(maria));
console.log(descrever(ana));
console.log("semestre:", maria.semestre);
console.log("estoque:", estoque);

// Readonly profundo e arrays somente leitura
const cores: readonly string[] = ["lilás", "rosa"];
// cores.push("azul"); // ❌ Property 'push' does not exist on type 'readonly string[]'.
const config = { tema: "escuro", fonte: 16 } as const; // tudo readonly e literal
console.log(cores.join(", "), config.tema);
