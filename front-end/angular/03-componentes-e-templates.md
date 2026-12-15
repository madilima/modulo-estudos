# 3. Componentes e templates

## Anatomia de um componente

```ts
import { Component, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-produto',          // como usar: <app-produto />
  imports: [CurrencyPipe],          // tudo que o template usa e vem de outro arquivo
  templateUrl: './produto.html',    // ou template: `...` (inline)
  styleUrl: './produto.css',        // ou styles: `...` (inline)
})
export class Produto {
  protected readonly nome = signal('Caneca');
  protected readonly preco = 39.9;
}
```

| Metadado | Para quê |
|---|---|
| `selector` | A tag do componente. O prefixo `app-` evita conflito com tags do HTML |
| `imports` | Outros componentes, diretivas e pipes usados no template |
| `template` / `templateUrl` | O HTML (inline ou em arquivo separado) |
| `styles` / `styleUrl` | O CSS, que vale **só** para este componente |
| `host` | Atributos, classes e eventos no próprio elemento do componente |
| `providers` | Serviços com uma instância por componente (cap. 5) |

> 💡 Componentes são **standalone** por padrão (não precisam de `NgModule`) e, no Angular 22, **OnPush** por padrão. Não escreva `standalone: true` nem `changeDetection: OnPush`: já é assim.

**Quando usar inline ou arquivo separado?** Template pequeno (até umas 20 linhas): inline, tudo num arquivo só. Template grande: `templateUrl`, com o HTML num arquivo próprio.

---

## A sintaxe dos templates

O template é HTML com quatro tipos de ligação (*binding*) entre a classe e a tela:

| Sintaxe | Direção | Exemplo |
|---|---|---|
| `{{ expressão }}` | classe → tela (texto) | `<p>Olá, {{ nome() }}</p>` |
| `[propriedade]="expressão"` | classe → tela (propriedade do elemento) | `<button [disabled]="carregando()">` |
| `(evento)="instrução"` | tela → classe | `<button (click)="salvar()">` |
| `[(prop)]="signal"` | nos dois sentidos | `<app-avaliacao [(nota)]="nota" />` |

### Interpolação e expressões

```html
<p>Total: {{ itens().length }} itens</p>
<p>{{ preco | currency }}</p>
<p>{{ estoque > 0 ? 'Disponível' : 'Esgotado' }}</p>
<p>{{ `Olá, ${nome()}!` }}</p>   <!-- template literal -->
```

> ⚠️ O template só enxerga o que está **na classe** do componente. `Math.max(...)`, `window`, `console` ou `new Date()` não funcionam direto no template: crie uma propriedade ou um método na classe.

### Property binding: `[ ]`

```html
<img [src]="foto()" [alt]="descricao()" />
<button [disabled]="!formularioValido()">Salvar</button>
<input [value]="busca()" />
```

Sem os colchetes, o valor é um **texto fixo**: `disabled="false"` desabilita o botão (o atributo existe), enquanto `[disabled]="false"` não desabilita.

### Classes, estilos e atributos

```html
<li [class.ativo]="selecionado()">...</li>                 <!-- liga/desliga uma classe -->
<div [class]="{ erro: invalido(), ok: !invalido() }">...</div>
<div [style.width.%]="progresso()">...</div>                <!-- com unidade -->
<td [attr.colspan]="colunas.length">...</td>                 <!-- atributo HTML (não propriedade) -->
<button [attr.aria-label]="'Remover ' + item.nome">✕</button>
```

> 💡 Prefira `[class.x]` e `[class]` a `ngClass`, e `[style.x]` a `ngStyle`. As diretivas antigas ainda funcionam, mas não são mais necessárias.

### Event binding: `( )`

```html
<button (click)="salvar()">Salvar</button>
<input (input)="busca.set(lerValor($event))" />   <!-- $event é o evento do DOM -->
<input (keyup.enter)="adicionar()" />             <!-- só quando a tecla é Enter -->
<button (click)="contador.update((v) => v + 1)">+1</button>  <!-- arrow function no template -->
```

Os nomes de teclas funcionam como filtro: `(keydown.escape)`, `(keyup.enter)`, `(keydown.control.s)`.

### Variáveis de template: `#nome`

```html
<input #campo />
<button (click)="adicionar(campo.value); campo.value = ''">Adicionar</button>
```

`#campo` guarda uma referência ao elemento (ou ao componente) para usar em outro lugar do mesmo template.

Exemplo com tudo isso: [cap03-templates.html](exemplos/src/app/exemplos/cap03-templates.html)

---

## Controle de fluxo: `@if`, `@for`, `@switch`, `@let`

### `@if`

```html
@if (usuario(); as u) {
  <p>Bem-vinda, {{ u.nome }}</p>
} @else if (carregando()) {
  <p>Carregando...</p>
} @else {
  <a routerLink="/entrar">Entrar</a>
}
```

O `as u` guarda o resultado da condição numa variável já "sem null".

### `@for`

```html
<ul>
  @for (produto of produtos(); track produto.id; let i = $index, ultimo = $last) {
    <li [class.ultimo]="ultimo">{{ i + 1 }}. {{ produto.nome }}</li>
  } @empty {
    <li>Nenhum produto.</li>
  }
</ul>
```

- `track` é **obrigatório**: diz ao Angular como reconhecer cada item entre uma atualização e outra (normalmente o `id`). Com um `track` bom, ele move os elementos em vez de recriá-los.
- Variáveis disponíveis: `$index`, `$first`, `$last`, `$even`, `$odd`, `$count`.
- `@empty` aparece quando a lista está vazia.

> ⚠️ `track $index` só é seguro em listas que nunca mudam de ordem. Em listas editáveis, use um identificador único (`track item.id`). É a mesma ideia da `key` do React.

### `@switch`

```html
@switch (status()) {
  @case ('aberto') { <span class="azul">Aberto</span> }
  @case ('resolvido') { <span class="verde">Resolvido</span> }
  @default { <span>Em andamento</span> }
}
```

### `@let`

Cria uma variável local no template, útil para não repetir uma expressão:

```html
@let total = carrinho.total();
<p>Subtotal: {{ total | currency }}</p>
<p>Com frete: {{ total + frete() | currency }}</p>
```

> ⚠️ Em código antigo você vai ver `*ngIf`, `*ngFor` e `[ngSwitch]`. Eles foram **descontinuados**; a migração automática é `ng generate @angular/core:control-flow`. Para escrever `@` como texto num template, use `&#64;`.

---

## Comunicação entre componentes

```
          Pai
   [produto]="p"   (adicionar)="aoAdicionar($event)"
          │                 ▲
   input()│                 │output()
          ▼                 │
        ProdutoCard ────────┘
```

### `input()`: do pai para o filho

```ts
export class ProdutoCard {
  readonly produto = input.required<Produto>();  // obrigatório
  readonly destaque = input(false);              // opcional, com valor padrão
  readonly tamanho = input(16, { transform: numberAttribute }); // converte "16" em 16
}
```

```html
<app-produto-card [produto]="p" [destaque]="p.preco > 300" />
```

Inputs são **signals somente leitura**: no filho, leia com `produto()`. O filho não deve alterar o que recebeu.

### `output()`: do filho para o pai

```ts
export class ProdutoCard {
  readonly adicionar = output<Produto>();

  protected aoClicar() {
    this.adicionar.emit(this.produto());
  }
}
```

```html
<!-- No pai: $event é o valor emitido -->
<app-produto-card [produto]="p" (adicionar)="carrinho.adicionar($event)" />
```

### `model()`: nos dois sentidos

Quando o filho também precisa **mudar** o valor (um campo, uma avaliação com estrelas, um seletor):

```ts
export class Avaliacao {
  readonly nota = model(0);      // um input que o próprio componente pode alterar
  protected escolher(estrela: number) {
    this.nota.set(estrela);      // avisa o pai automaticamente
  }
}
```

```html
<!-- No pai: "banana na caixa" [( )] liga a um signal -->
<app-avaliacao [(nota)]="notaDoProduto" />
```

### `<ng-content>`: conteúdo vindo de fora

```ts
@Component({
  selector: 'app-cartao',
  template: `
    <header><ng-content select="[titulo]" /></header>
    <ng-content />
  `,
})
export class Cartao {}
```

```html
<app-cartao>
  <h3 titulo>Resumo</h3>
  <p>Este parágrafo vai para o <ng-content /> sem select.</p>
</app-cartao>
```

É o equivalente ao `children` do React.

### `host`: o elemento do próprio componente

```ts
@Component({
  selector: 'app-produto-card',
  host: {
    role: 'group',                         // atributo fixo
    '[class.destaque]': 'destaque()',      // classe ligada a um signal
    '[attr.aria-label]': 'produto().nome', // atributo ligado
    '(keydown.escape)': 'fechar()',        // evento
  },
  styles: `:host { display: block; } :host(.destaque) { border: 2px solid gold; }`,
})
```

> 💡 Use `host: {...}` em vez dos decoradores antigos `@HostBinding` e `@HostListener`.

Exemplo com `input`, `output`, `model`, `ng-content` e `host`: [cap03-componentes.ts](exemplos/src/app/exemplos/cap03-componentes.ts)

---

## Estilos de componente

Os estilos de um componente valem **só para ele** (*encapsulamento*): o Angular acrescenta atributos únicos aos elementos e reescreve os seletores. Um `p { color: red }` num componente não afeta os `<p>` do resto do app.

| Seletor | Para quê |
|---|---|
| `:host` | O elemento do próprio componente (`<app-cartao>`) |
| `:host(.ativo)` | O componente quando ele tem a classe `ativo` |
| `:host-context(.tema-escuro)` | Quando algum ancestral tem a classe |

Estilos que valem para o app todo ficam em `src/styles.css`. Variáveis CSS (`--cor-destaque`) atravessam o encapsulamento e são o jeito mais simples de criar temas.

---

## Ciclo de vida

Com signals, quase não é preciso usar os "ganchos" de ciclo de vida. Os que ainda aparecem:

| Gancho | Quando roda | Uso comum hoje |
|---|---|---|
| `constructor` | Ao criar a classe | `inject()`, `effect()` |
| `ngOnInit` | Depois do primeiro valor dos inputs | Código antigo; com signals, raramente necessário |
| `ngOnDestroy` | Antes de destruir | Limpeza. Hoje se prefere `inject(DestroyRef).onDestroy(...)` |
| `afterNextRender(() => ...)` | Depois da próxima pintura do DOM (só no navegador) | Medir elementos, dar foco, iniciar bibliotecas de terceiros |

> ⚠️ Inputs **não** têm valor no `constructor`. Leia-os em `computed()`, em `effect()` ou nos templates, e não no construtor.

---

## Exercícios

1. Qual a diferença entre `disabled="false"`, `[disabled]="false"` e `[disabled]="'false'"`?
2. Crie um componente `app-selo` com um `input` obrigatório `texto` e um opcional `cor` (padrão `'cinza'`), que mostre o texto com a classe da cor.
3. Escreva um `@for` que mostre uma lista de alunos numerada e, quando estiver vazia, a frase "Turma vazia".
4. No [cap03-componentes.ts](exemplos/src/app/exemplos/cap03-componentes.ts), faça o `ProdutoCard` emitir também um evento `favoritar` e mostre no pai quantos produtos foram favoritados.
5. Por que `{{ Math.round(preco) }}` não funciona num template? Como resolver?

<details>
<summary>Ver respostas</summary>

1. `disabled="false"`: texto fixo; o atributo existe, então o botão **fica desabilitado**. `[disabled]="false"`: expressão booleana; o botão fica habilitado. `[disabled]="'false'"`: a expressão é o texto `'false'`, que é "verdadeiro" em JavaScript; o botão fica desabilitado.
2. ```ts
   @Component({
     selector: 'app-selo',
     template: `<span [class]="'selo ' + cor()">{{ texto() }}</span>`,
   })
   export class Selo {
     readonly texto = input.required<string>();
     readonly cor = input('cinza');
   }
   ```
3. ```html
   <ol>
     @for (aluno of alunos(); track aluno.id) {
       <li>{{ aluno.nome }}</li>
     } @empty {
       <li>Turma vazia</li>
     }
   </ol>
   ```
   (O `<ol>` já numera; com `<ul>`, use `{{ $index + 1 }}`.)
4. No filho: `readonly favoritar = output<Produto>();` e um botão `(click)="favoritar.emit(produto())"`. No pai: `protected readonly favoritos = signal<Produto[]>([]);`, `(favoritar)="favoritos.update((l) => [...l, $event])"` e `{{ favoritos().length }}` na tela.
5. Porque o template só enxerga membros da classe, e `Math` é um objeto global. Crie um `computed` (`readonly precoArredondado = computed(() => Math.round(this.preco()))`) ou use um pipe (`{{ preco | number: '1.0-0' }}`).

</details>

---

⬅️ Anterior: [2. Ambiente, CLI e TypeScript](02-ambiente-cli-typescript.md) · ➡️ Próximo: [4. Signals e estado](04-signals-e-estado.md)
