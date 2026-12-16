// Capítulo 8 — classes, modificadores de acesso, interfaces, abstratas e enums.

interface Notificavel {
  notificar(mensagem: string): string;
}

abstract class Conta implements Notificavel {
  static totalDeContas = 0;
  #historico: string[] = []; // privado de verdade (JavaScript), não só no TypeScript

  // "parameter properties": declara e atribui na mesma linha
  constructor(
    public readonly titular: string,
    protected saldo: number = 0,
  ) {
    Conta.totalDeContas++;
  }

  abstract get tarifaMensal(): number;

  depositar(valor: number): void {
    if (valor <= 0) throw new Error("valor precisa ser positivo");
    this.saldo += valor;
    this.#historico.push(`+${valor}`);
  }

  sacar(valor: number): void {
    if (valor > this.saldo) throw new Error("saldo insuficiente");
    this.saldo -= valor;
    this.#historico.push(`-${valor}`);
  }

  get extrato(): string {
    return `${this.titular}: saldo ${this.saldo} | ${this.#historico.join(" ")}`;
  }

  notificar(mensagem: string): string {
    return `Para ${this.titular}: ${mensagem}`;
  }
}

class ContaCorrente extends Conta {
  get tarifaMensal(): number {
    return 12.9;
  }
}

class ContaPoupanca extends Conta {
  get tarifaMensal(): number {
    return 0;
  }
  renderJuros(taxa: number): void {
    this.saldo += this.saldo * taxa; // protected: a subclasse enxerga
  }
}

// Enum (gera código JavaScript) × union de literais (some na compilação)
enum Prioridade {
  Baixa = 1,
  Media,
  Alta,
}
type Status = "aberta" | "fechada";

// Alternativa moderna ao enum: objeto "as const" + tipo derivado
const Perfil = { Admin: "admin", Leitora: "leitora" } as const;
type Perfil = (typeof Perfil)[keyof typeof Perfil]; // "admin" | "leitora"

const corrente = new ContaCorrente("Maria", 100);
corrente.depositar(50);
corrente.sacar(30);
console.log(corrente.extrato, "| tarifa", corrente.tarifaMensal);

const poupanca = new ContaPoupanca("Ana", 1000);
poupanca.renderJuros(0.01);
console.log(poupanca.extrato);
console.log(poupanca.notificar("seus juros renderam"));

try {
  corrente.sacar(1000);
} catch (erro) {
  console.log("erro:", (erro as Error).message);
}

console.log("contas criadas:", Conta.totalDeContas);
console.log("Prioridade.Alta =", Prioridade.Alta, "| nome do 2:", Prioridade[2]);
const status: Status = "aberta";
const perfil: Perfil = Perfil.Leitora;
console.log(status, perfil);
