# 8. Classes, enums e módulos

**Resposta direta:** classes em TypeScript são as classes do JavaScript com tipos e alguns extras: modificadores de acesso (`public`, `private`, `protected`), `readonly`, `abstract`, `implements` e *parameter properties*. Enums existem, mas uma union de literais costuma ser a escolha melhor. Cada arquivo com `import`/`export` é um módulo.

Exemplo do capítulo: [`exemplos/ex06-classes.ts`](exemplos/ex06-classes.ts).

## Uma classe completa

```ts
interface Notificavel {
  notificar(mensagem: string): string;
}

abstract class Conta implements Notificavel {
  static totalDeContas = 0;
  #historico: string[] = []; // privado de verdade, até em tempo de execução

  constructor(
    public readonly titular: string, // parameter property: declara e atribui
    protected saldo: number = 0,
  ) {
    Conta.totalDeContas++;
  }

  abstract get tarifaMensal(): number; // cada subclasse decide

  depositar(valor: number): void {
    if (valor <= 0) throw new Error("valor precisa ser positivo");
    this.saldo += valor;
    this.#historico.push(`+${valor}`);
  }

  get extrato(): string {
    return `${this.titular}: saldo ${this.saldo} | ${this.#historico.join(" ")}`;
  }

  notificar(mensagem: string): string {
    return `Para ${this.titular}: ${mensagem}`;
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
```

## Modificadores de acesso

| Modificador | Quem enxerga | Existe rodando? |
|-------------|--------------|-----------------|
| `public` (padrão) | todo mundo | — |
| `protected` | a classe e as subclasses | não (só o compilador confere) |
| `private` | só a classe | não (só o compilador confere) |
| `#campo` | só a classe | **sim**: é JavaScript de verdade |
| `readonly` | todos leem, ninguém reatribui depois do construtor | não |

💡 Para esconder algo de verdade (por exemplo, numa biblioteca), use `#`. Para organizar o próprio código, `private` basta.

## Parameter properties

```ts
class Ponto {
  constructor(public x: number, public y: number) {}
}
// equivale a declarar x e y e fazer this.x = x; this.y = y;
```

⚠️ Esse atalho gera código. O modo "só remove os tipos" do Node (`node arquivo.ts`) não aceita. Com `tsc` ou `tsx`, funciona.

## `implements` × `extends`

- `extends` herda código de **uma** classe.
- `implements` só promete cumprir o contrato de uma ou mais interfaces. Nenhum código é herdado.

Pela tipagem estrutural, um objeto qualquer com o método `notificar` também serve onde se pede `Notificavel`. O `implements` serve para o compilador avisar **na classe** se ela deixar de cumprir o contrato.

## Enums e as alternativas

```ts
enum Prioridade {
  Baixa = 1,
  Media, // 2
  Alta, // 3
}
Prioridade.Alta; // 3
Prioridade[2]; // "Media" (enum numérico tem mapa reverso)

type Status = "aberta" | "fechada"; // union de literais: some na compilação

const Perfil = { Admin: "admin", Leitora: "leitora" } as const;
type Perfil = (typeof Perfil)[keyof typeof Perfil]; // "admin" | "leitora"
```

| | `enum` | union de literais | objeto `as const` |
|--|--------|-------------------|-------------------|
| Gera código JS | sim | não | sim (o objeto) |
| Lista os valores rodando | sim | não | sim (`Object.values`) |
| Funciona com "só remover tipos" | não | sim | sim |
| Valor aparece legível no JSON | numérico: não | sim | sim |

💡 Hoje a recomendação mais comum é **union de literais**, e objeto `as const` quando você precisa percorrer os valores. Enum aparece muito em código Angular e em projetos mais antigos, então vale reconhecer.

## Módulos: `import` e `export`

```ts
// tipos.ts
export interface Tarefa {
  id: number;
  titulo: string;
}
export const PRIORIDADES = ["baixa", "media", "alta"] as const;

// tarefas.ts
import { PRIORIDADES, type Tarefa } from "./tipos.js";
```

- `export` nomeado é o padrão recomendado; `export default` dificulta renomear e buscar.
- `import { type Tarefa }` (ou `import type { ... }`) avisa que é só tipo: o import some do JavaScript gerado.
- Arquivo sem nenhum `import`/`export` é tratado como *script*: as variáveis dele viram globais no projeto. Se isso acontecer sem querer, coloque `export {}` no fim.

## Saída do exemplo

```
Maria: saldo 120 | +50 -30 | tarifa 12.9
Ana: saldo 1010 | 
Para Ana: seus juros renderam
erro: saldo insuficiente
contas criadas: 2
Prioridade.Alta = 3 | nome do 2: Media
aberta leitora
```

Repare no extrato da Ana: os juros mexem direto no `saldo` (que é `protected`) e não passam pelo `depositar`, então não entram no histórico. Um bug de regra de negócio que tipo nenhum pega; é para isso que servem os testes.

## Exercícios

1. Acrescente a `ContaCorrente` um limite de cheque especial: `sacar` pode deixar o saldo negativo até o limite.
2. Troque `enum Prioridade` por union de literais e um objeto `PESO: Record<Prioridade, number>`.
3. Faça `renderJuros` registrar no histórico.

<details>
<summary>Ver respostas</summary>

```ts
class ContaCorrente extends Conta {
  constructor(titular: string, saldo: number, private readonly limite: number) {
    super(titular, saldo);
  }
  get tarifaMensal() {
    return 12.9;
  }
  override sacar(valor: number): void {
    if (valor > this.saldo + this.limite) throw new Error("limite excedido");
    this.saldo -= valor;
  }
}
// ⚠️ para o override funcionar, sacar não pode usar #historico direto na subclasse;
// uma saída é criar um método protected registrar(texto) na classe base.

type Prioridade = "baixa" | "media" | "alta";
const PESO: Record<Prioridade, number> = { baixa: 1, media: 2, alta: 3 };
```

Para o exercício 3, crie em `Conta` um `protected registrar(texto: string) { this.#historico.push(texto); }` e chame em `renderJuros`.
</details>
