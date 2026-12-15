# 4. Signals e estado

## O que é um signal

Um **signal** é uma "caixinha" com um valor que **avisa quem está lendo** quando o valor muda.

```ts
import { signal } from '@angular/core';

const contador = signal(0);   // cria com valor inicial

contador();                   // LER: chama como função → 0
contador.set(5);              // TROCAR o valor
contador.update((v) => v + 1); // CALCULAR a partir do valor atual → 6
```

Quando um template lê `contador()`, o Angular anota: "este componente depende de `contador`". Quando `contador` muda, só os componentes que o leram são atualizados.

**Resposta direta:** no Angular moderno, **todo valor que muda e aparece na tela é um signal** (ou é calculado a partir de signals com `computed`).

---

## Por que signals? (OnPush e zoneless)

No Angular 22, os componentes são **OnPush** por padrão e os apps novos não usam `zone.js`. Isso significa que o Angular só atualiza um componente quando:

1. um **signal** lido no template muda;
2. acontece um **evento** no template (um `(click)`, um `(input)`...);
3. um `input()` recebe um valor novo.

Uma **propriedade comum** alterada fora desses momentos não aparece na tela:

```ts
export class Exemplo {
  protected comum = 'antes';                  // propriedade comum
  protected readonly comSignal = signal('antes');

  protected mudarDepois() {
    setTimeout(() => {
      this.comum = 'depois';      // ❌ muda na memória, mas ninguém avisa o Angular
      this.comSignal.set('depois'); // ✅ o Angular sabe que precisa atualizar
    }, 1000);
  }
}
```

O exemplo [cap04-contador.ts](exemplos/src/app/exemplos/cap04-contador.ts) tem dois botões para ver isso acontecendo: a propriedade comum só aparece quando outra coisa atualiza a tela.

> 💡 Em projetos antigos (com `zone.js` e sem OnPush), o Angular conferia **tudo** a cada evento, `setTimeout` ou resposta HTTP, por isso propriedades comuns funcionavam. Era mais simples de começar e mais lento em telas grandes. Ao atualizar um projeto antigo para a versão 22, o `ng update` coloca `ChangeDetectionStrategy.Eager` nos componentes existentes para manter o comportamento antigo.

---

## `computed()`: estado derivado

Um valor calculado a partir de outros signals:

```ts
protected readonly itens = signal<Item[]>([]);
protected readonly total = computed(() => this.itens().reduce((soma, i) => soma + i.preco, 0));
protected readonly vazio = computed(() => this.itens().length === 0);
```

- É **somente leitura** (não tem `set`).
- É **preguiçoso** e **guarda o resultado**: só recalcula quando algum signal que ele leu muda, e só quando alguém pede o valor.

> ⚠️ O erro mais comum: guardar em outro `signal` algo que dá para calcular, e "lembrar" de atualizar os dois. Se é derivado, é `computed`. Um carrinho não tem um signal `total`: tem um `computed` `total`.

---

## Imutabilidade: crie valores novos

O signal compara o valor antigo com o novo (`Object.is`). Se você **altera** o array ou o objeto que já está lá dentro, a referência é a mesma e o Angular não fica sabendo.

```ts
// ❌ ERRADO: altera o array que já está no signal
this.tarefas().push(nova);

// ✅ CERTO: um array novo
this.tarefas.update((lista) => [...lista, nova]);
```

| Operação | Array | Objeto |
|---|---|---|
| Adicionar | `[...lista, item]` | `{ ...obj, campo: valor }` |
| Remover | `lista.filter((i) => i.id !== id)` | `const { campo, ...resto } = obj` |
| Alterar um item | `lista.map((i) => (i.id === id ? { ...i, feita: true } : i))` | `{ ...obj, campo: novo }` |
| Ordenar | `[...lista].sort(...)` | — |
| Objeto aninhado | — | `{ ...obj, endereco: { ...obj.endereco, cidade: 'SP' } }` |

Exemplo com adicionar, marcar, remover e filtrar: [cap04-lista-tarefas.ts](exemplos/src/app/exemplos/cap04-lista-tarefas.ts)

---

## `effect()`: efeitos colaterais

Um `effect` roda uma função **sempre que os signals lidos dentro dela mudam** (e uma vez no começo):

```ts
constructor() {
  effect(() => {
    // roda de novo sempre que tarefas() mudar
    localStorage.setItem('tarefas', JSON.stringify(this.tarefas()));
  });
}
```

Use `effect` para **sincronizar com o mundo de fora**: salvar no `localStorage`, escrever no console, chamar uma biblioteca de gráficos, mexer no DOM.

| Situação | Use |
|---|---|
| Calcular um valor a partir de outros | `computed` (nunca `effect` + `set`) |
| Reagir a um clique | O próprio método do `(click)` |
| Buscar dados quando um signal muda | `httpResource` / `resource` (cap. 5) |
| Salvar no `localStorage`, logar, integrar com biblioteca externa | `effect` ✅ |

O `effect` recebe uma função de limpeza, útil para timers:

```ts
effect((onCleanup) => {
  const relogio = setTimeout(() => this.fechar(), this.segundos() * 1000);
  onCleanup(() => clearTimeout(relogio)); // roda antes da próxima execução e ao destruir
});
```

> 💡 Repare no [exemplo do contador](exemplos/src/app/exemplos/cap04-contador.ts): três cliques seguidos no `+1` geram **um** log só com o valor final. O Angular agrupa as mudanças e roda os efeitos uma vez, depois.

### `untracked()`

Para ler um signal **sem** criar dependência:

```ts
effect(() => {
  const busca = this.busca();                  // depende de busca
  const usuario = untracked(() => this.usuario()); // lê, mas não reage a usuario
  console.log(`${usuario.nome} buscou ${busca}`);
});
```

---

## `linkedSignal()`: derivado, mas editável

Às vezes um valor **começa** derivado de outro, mas a pessoa pode alterá-lo. Exemplo: a opção de frete escolhida volta para a primeira sempre que a lista de opções muda, mas a pessoa pode escolher outra.

```ts
protected readonly regiao = signal('Sudeste');
protected readonly opcoes = computed(() => FRETES[this.regiao()]);
protected readonly freteEscolhido = linkedSignal(() => this.opcoes()[0]);

// a pessoa escolhe outra opção:
this.freteEscolhido.set(this.opcoes()[1]);
// trocou a região? freteEscolhido volta para a primeira opção da nova lista
```

Outro uso comum: o formulário de edição que nasce com os dados recebidos por `input()` e depois é editado (usado no [Projeto 1](../../projetos/prontos/angular-kanban/README.md)).

---

## Estado num serviço (um "store")

Quando vários componentes precisam do mesmo estado, ele vai para um **serviço** (cap. 5). O padrão:

```ts
@Service()
export class Carrinho {
  private readonly _itens = signal<Item[]>([]);   // só o serviço altera
  readonly itens = this._itens.asReadonly();       // para fora: só leitura
  readonly total = computed(() => this._itens().reduce((s, i) => s + i.preco * i.quantidade, 0));

  adicionar(item: Item) {
    this._itens.update((lista) => [...lista, item]);
  }
}
```

Qualquer componente injeta o `Carrinho` e lê `carrinho.total()` no template. As mudanças só acontecem pelos métodos do serviço, o que facilita entender (e testar) de onde vêm.

---

## Onde o estado deve morar

| Pergunta | Resposta |
|---|---|
| Só um componente usa? | `signal` no próprio componente |
| O filho precisa ler? | `input()` |
| O filho precisa alterar o valor do pai? | `model()` ou `output()` |
| Vários componentes, longe uns dos outros? | Um serviço com signals (cap. 5) |
| Dá para calcular a partir de outros valores? | **Não é estado**: `computed` |
| Precisa sobreviver a um F5? | `localStorage` (com `effect`) ou o servidor |
| Deve aparecer na URL (filtro, página, busca)? | Parâmetros da rota (cap. 7) |
| App muito grande, com muito estado compartilhado? | NgRx Signal Store (cap. 10) |

---

## Exercícios

1. Por que o código abaixo não atualiza a lista na tela? Corrija.
   ```ts
   adicionar(nome: string) {
     this.nomes().push(nome);
   }
   ```
2. Um formulário tem os signals `preco` e `quantidade`. Como mostrar o total? Ele deve ser um `signal`?
3. Escreva a atualização que marca como `feita: true` a tarefa de `id` 3.
4. No [cap04-lista-tarefas.ts](exemplos/src/app/exemplos/cap04-lista-tarefas.ts), salve as tarefas no `localStorage` e carregue-as ao abrir a página.
5. Qual a diferença entre `computed` e `linkedSignal`?

<details>
<summary>Ver respostas</summary>

1. Porque `push` altera o array que já está no signal: a referência continua a mesma e o Angular não fica sabendo. Correção:
   ```ts
   this.nomes.update((lista) => [...lista, nome]);
   ```
2. Com um `computed`: `protected readonly total = computed(() => this.preco() * this.quantidade());`. Não deve ser um `signal`, porque é derivado; um signal exigiria lembrar de atualizá-lo toda vez que o preço ou a quantidade mudassem.
3. ```ts
   this.tarefas.update((lista) => lista.map((t) => (t.id === 3 ? { ...t, feita: true } : t)));
   ```
4. ```ts
   protected readonly tarefas = signal<Tarefa[]>(JSON.parse(localStorage.getItem('tarefas') ?? '[]'));

   constructor() {
     effect(() => localStorage.setItem('tarefas', JSON.stringify(this.tarefas())));
   }
   ```
5. `computed` é somente leitura e sempre igual ao cálculo. `linkedSignal` começa (e recomeça) com o cálculo quando a origem muda, mas aceita `set`/`update` no meio do caminho.

</details>

---

⬅️ Anterior: [3. Componentes e templates](03-componentes-e-templates.md) · ➡️ Próximo: [5. Serviços, injeção de dependência e HTTP](05-servicos-di-http.md)
