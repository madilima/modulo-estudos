# Aprofundamento: controle de fluxo e pipes

Esta nota aprofunda dois assuntos dos capítulos [3](03-componentes-e-templates.md) e [6](06-rxjs-pipes-diretivas.md):

1. **Condições e listas no template**: `@if`, `@else`, `@switch`, `@case`, `@for` e `@empty`.
2. **Formatar dados no template**: pipes prontos e pipes próprios.

---

## Parte 1: controle de fluxo

Desde o Angular 17, o template tem blocos que começam com `@`. Eles substituem `*ngIf`, `*ngSwitch` e `*ngFor` e **não precisam de import** (nem de `CommonModule`).

### `@if`, `@else if` e `@else`

Mostra um trecho só quando a condição é verdadeira:

```html
@if (usuario(); as u) {
  <p>Bem-vinda, {{ u.nome }}!</p>
} @else if (carregando()) {
  <p>Carregando...</p>
} @else {
  <button (click)="entrar()">Entrar</button>
}
```

- A condição pode ser qualquer expressão válida no template.
- O que não passa na condição **não existe no DOM**. Não é só escondido como no `display: none`: o elemento é removido e os componentes de dentro são destruídos.
- O `as u` guarda o resultado da condição numa variável que já não é `null`. Ele é muito útil com Observables:

```html
@if (usuario$ | async; as usuario) {
  <p>{{ usuario.email }}</p>
}
```

### `@switch`, `@case` e `@default`

Escolhe **uma** opção entre várias, de acordo com um valor:

```html
@switch (pedido().status) {
  @case ('pendente') {
    <span class="amarelo">Aguardando pagamento</span>
  }
  @case ('enviado') {
    <span class="azul">A caminho</span>
  }
  @case ('entregue') {
    <span class="verde">Entregue</span>
  }
  @default {
    <span>Status desconhecido</span>
  }
}
```

- A comparação usa `===`, ou seja, é estrita: `'1'` é diferente de `1`.
- **Não existe fallthrough**: não precisa de `break`, e só um `@case` é renderizado.
- O `@default` é opcional. Sem ele, se nenhum caso bater, nada aparece.

### `@for` e o `track`

Repete um trecho para cada item de uma coleção:

```html
<ul>
  @for (produto of produtos(); track produto.id) {
    <li>{{ produto.nome }}: {{ produto.preco | currency }}</li>
  }
</ul>
```

O `track` é **obrigatório**. Ele diz ao Angular como reconhecer cada item entre uma atualização e outra. Quando a lista muda (um item entra, sai ou troca de lugar), o Angular usa esse valor para **mover** os elementos que já existem em vez de recriar tudo. Em listas grandes, isso faz muita diferença.

| Situação | O que usar |
|---|---|
| Objetos com identificador único | `track item.id` |
| Lista de valores simples e únicos (`['a', 'b']`) | `track item` |
| Lista fixa, que nunca muda de ordem | `track $index` |

> ⚠️ `track $index` em lista editável faz o Angular associar o estado (um campo digitado, uma animação) ao item errado. É a mesma ideia da `key` do React.

#### Variáveis disponíveis dentro do `@for`

| Variável | Significado |
|---|---|
| `$index` | Posição atual (começa em 0) |
| `$count` | Tamanho da coleção |
| `$first` / `$last` | `true` no primeiro ou no último item |
| `$even` / `$odd` | `true` em posição par ou ímpar |

Para dar outro nome a elas, use `let`:

```html
@for (tarefa of tarefas(); track tarefa.id; let i = $index, ultimo = $last) {
  <div [class.zebra]="$even">
    {{ i + 1 }} de {{ $count }}: {{ tarefa.titulo }}
    @if (!ultimo) { <hr> }
  </div>
}
```

### `@empty`

É um bloco opcional, colado no `@for`, que aparece quando a coleção está **vazia**:

```html
@for (aluno of alunos(); track aluno.matricula) {
  <app-card-aluno [aluno]="aluno" />
} @empty {
  <p>Nenhum aluno cadastrado ainda.</p>
}
```

Antes era preciso um `*ngIf="lista.length === 0"` separado. Agora isso já vem junto.

### Exemplo juntando tudo

```ts
import { Component, signal } from '@angular/core';

interface Tarefa {
  id: number;
  titulo: string;
  prioridade: 'alta' | 'media' | 'baixa';
}

@Component({
  selector: 'app-tarefas',
  template: `
    @if (carregando()) {
      <p>Carregando tarefas...</p>
    } @else {
      <ul>
        @for (t of tarefas(); track t.id) {
          <li>
            {{ t.titulo }}
            @switch (t.prioridade) {
              @case ('alta') { 🔴 }
              @case ('media') { 🟡 }
              @default { 🟢 }
            }
          </li>
        } @empty {
          <li>Nenhuma tarefa por aqui 🎉</li>
        }
      </ul>
    }
  `,
})
export class Tarefas {
  readonly carregando = signal(false);
  readonly tarefas = signal<Tarefa[]>([
    { id: 1, titulo: 'Estudar Angular', prioridade: 'alta' },
    { id: 2, titulo: 'Revisar SQL', prioridade: 'media' },
  ]);
}
```

### Sintaxe antiga x nova

| Antes (diretivas) | Agora (controle de fluxo) |
|---|---|
| `*ngIf="x; else outro"` + `<ng-template #outro>` | `@if (x) { ... } @else { ... }` |
| `[ngSwitch]` + `*ngSwitchCase` + `*ngSwitchDefault` | `@switch` / `@case` / `@default` |
| `*ngFor="let i of lista; trackBy: fn"` | `@for (i of lista; track i.id)` |
| Sem equivalente (era preciso um `*ngIf` a mais) | `@empty` |

As diretivas antigas foram **descontinuadas**, mas ainda aparecem bastante em projetos de empresas. Existe uma migração automática:

```bash
ng generate @angular/core:control-flow
```

> 💡 Para escrever o caractere `@` como texto num template, use `&#64;`.

**Resposta direta:** `@if` e `@switch` decidem **o que** aparece. `@for` repete um trecho para cada item e exige `track` para saber quem é quem. `@empty` cobre a lista vazia. Nada disso precisa de import.

---

## Parte 2: pipes

Um **pipe** recebe um valor no template e devolve esse valor formatado, **sem mudar o dado original**:

```html
{{ valor | nomeDoPipe }}
{{ valor | nomeDoPipe: argumento1 : argumento2 }}
```

### Preparação

**1. Importar os pipes no componente.** Todos os pipes prontos vêm de `@angular/common`:

```ts
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-produto',
  imports: [CurrencyPipe, DatePipe, UpperCasePipe],
  templateUrl: './produto.html',
})
export class Produto {}
```

**2. Configurar o português no `app.config.ts`.** Sem isso, datas e moedas saem no formato americano (`$1,234.50`):

```ts
import { ApplicationConfig, DEFAULT_CURRENCY_CODE, LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'BRL' }, // currency sem argumento = Real
  ],
};
```

### Pipes prontos

Todos os resultados abaixo consideram o idioma `pt-BR`.

#### Texto

| Template | Resultado |
|---|---|
| `{{ 'angular' \| uppercase }}` | ANGULAR |
| `{{ 'ANGULAR' \| lowercase }}` | angular |
| `{{ 'ana souza' \| titlecase }}` | Ana Souza |

> ⚠️ O `titlecase` não sabe que "da" e "de" deveriam ficar minúsculos: `'maria da silva'` vira "Maria Da Silva".

#### Números

| Template | Resultado |
|---|---|
| `{{ 1234.5 \| currency }}` | R$ 1.234,50 |
| `{{ 1234.5 \| currency: 'USD' }}` | US$ 1.234,50 |
| `{{ 3.14159 \| number: '1.2-2' }}` | 3,14 |
| `{{ 0.256 \| percent: '1.1-1' }}` | 25,6% |

O argumento `'1.2-2'` do `number` (o *digitsInfo*) segue o formato:

```
{mínimo de dígitos inteiros}.{mínimo de casas decimais}-{máximo de casas decimais}
```

#### Datas

Com `hoje = new Date()`:

| Template | Resultado |
|---|---|
| `{{ hoje \| date }}` | 25 de out. de 2026 |
| `{{ hoje \| date: 'dd/MM/yyyy' }}` | 25/10/2026 |
| `{{ hoje \| date: 'HH:mm' }}` | 14:30 |
| `{{ hoje \| date: 'dd/MM/yyyy HH:mm' }}` | 25/10/2026 14:30 |
| `{{ hoje \| date: 'fullDate' }}` | domingo, 25 de outubro de 2026 |

#### Coleções e objetos

```html
<!-- slice: corta arrays ou strings (início : fim) -->
{{ 'Angular' | slice: 0 : 3 }}   <!-- Ang -->

@for (p of produtos() | slice: 0 : 3; track p.id) {
  <li>{{ p.nome }}</li>          <!-- só os 3 primeiros -->
}

<!-- keyvalue: percorre um objeto (ordenado pela chave) -->
@for (item of configuracoes() | keyvalue; track item.key) {
  <p>{{ item.key }}: {{ item.value }}</p>
}

<!-- json: mostra o objeto inteiro, ótimo para depurar -->
<pre>{{ usuario() | json }}</pre>
```

#### `async`: Observables e Promises

O `async` faz o *subscribe* sozinho e cancela a inscrição quando o componente é destruído, o que evita vazamento de memória:

```html
@if (usuario$ | async; as usuario) {
  <p>Olá, {{ usuario.nome }}</p>
}
```

#### Plural

```html
{{ qtd() | i18nPlural: { '=0': 'nenhum item', '=1': '1 item', other: '# itens' } }}
```

O `#` é trocado pelo número.

### Encadeamento e precedência

Os pipes são aplicados **da esquerda para a direita**:

```html
{{ hoje | date: 'fullDate' | uppercase }}
<!-- DOMINGO, 25 DE OUTUBRO DE 2026 -->
```

⚠️ **Cuidado com o ternário.** O pipe tem prioridade maior que o `? :`, então ele só se aplica ao último trecho:

```html
❌ {{ ativo() ? 'sim' : 'não' | uppercase }}     <!-- uppercase só no 'não' -->
✅ {{ (ativo() ? 'sim' : 'não') | uppercase }}   <!-- uppercase no resultado -->
```

Pipes funcionam normalmente com signals: `{{ preco() | currency }}`.

---

### Criando um pipe

Gere o arquivo com o CLI:

```bash
ng generate pipe cpf
```

Um pipe tem três peças:

1. O decorador `@Pipe({ name: '...' })`. O `name` é o que você escreve no template.
2. A interface `PipeTransform`.
3. O método `transform(valor, ...argumentos)`, que **retorna** o valor formatado.

#### Exemplo simples: CPF

```ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'cpf' })
export class CpfPipe implements PipeTransform {
  transform(valor: string | null | undefined): string {
    const digitos = (valor ?? '').replace(/\D/g, '');
    if (digitos.length !== 11) return valor ?? '';
    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
}
```

```html
<p>{{ cliente().cpf | cpf }}</p>   <!-- 12345678909 → 123.456.789-09 -->
```

Para usar, coloque o pipe nos `imports` do componente: `imports: [CpfPipe]`.

> 💡 Desde o Angular 19 todo pipe é standalone por padrão. Em projetos com Angular 17 ou 18 você vai ver `@Pipe({ name: 'cpf', standalone: true })`.

#### Com argumentos: resumir um texto

Cada argumento extra do `transform` corresponde a um `: valor` no template:

```ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'resumo' })
export class ResumoPipe implements PipeTransform {
  transform(texto: string | null | undefined, limite = 50, sufixo = '...'): string {
    if (!texto) return '';
    return texto.length > limite ? texto.slice(0, limite).trimEnd() + sufixo : texto;
  }
}
```

```html
{{ post().conteudo | resumo }}                         <!-- usa os padrões: 50 e '...' -->
{{ post().conteudo | resumo: 100 }}                    <!-- limite de 100 -->
{{ post().conteudo | resumo: 30 : ' [leia mais]' }}    <!-- limite e sufixo -->
```

### Pipes puros x impuros

| | Puro (padrão) | Impuro (`pure: false`) |
|---|---|---|
| Quando o `transform` roda | Só quando o valor ou algum argumento **muda de referência** | Em **toda** atualização da tela |
| Desempenho | Ótimo: o resultado fica guardado | Pode ficar pesado |
| Uso típico | Quase tudo | Raro (o próprio `async` é impuro) |

Por isso um pipe deve ser uma função "sem surpresas", que devolve o mesmo resultado para a mesma entrada.

**Armadilha comum:** mexer num array "por dentro" não muda a referência, então o pipe não roda de novo (e o signal também não avisa a tela):

```ts
❌ this.produtos().push(novo);                           // mesma referência
✅ this.produtos.update((lista) => [...lista, novo]);    // nova referência
```

> ⚠️ Pipe ou `computed`? Use pipe para **formatar** algo que aparece em vários templates (CPF, datas, moeda). Use `computed` para **calcular** um valor do próprio componente (total, lista filtrada):
>
> ```ts
> readonly filtrados = computed(() =>
>   this.produtos().filter((p) => p.nome.includes(this.busca())),
> );
> ```

### Formatar no TypeScript

Se precisar da mesma formatação dentro da classe (para montar um CSV, por exemplo), use as funções de `@angular/common`:

```ts
import { formatCurrency, formatDate } from '@angular/common';

const preco = formatCurrency(1234.5, 'pt-BR', 'R$', 'BRL');   // R$ 1.234,50
const data = formatDate(new Date(), 'dd/MM/yyyy', 'pt-BR');   // 25/10/2026
```

**Resposta direta:** pipes só mudam **como o valor aparece**, nunca o dado. Os prontos cobrem texto, números, moeda, datas, coleções e Observables, e falam português depois de configurar o `LOCALE_ID`. Um pipe próprio é `@Pipe` + `PipeTransform` + `transform()`. Prefira pipes puros e crie uma nova referência ao alterar arrays e objetos.

---

## Revisão

1. Qual a diferença entre esconder um elemento com CSS e usar `@if`?
2. Por que o `track` é obrigatório no `@for`? Quando `track $index` é perigoso?
3. O `@switch` precisa de `break`? Que tipo de comparação ele usa?
4. Quando o bloco `@empty` aparece?
5. O que mostra `{{ ativo() ? 'sim' : 'não' | uppercase }}` quando `ativo()` é `true`? Como corrigir?
6. Quais são as três peças de um pipe próprio?
7. Por que um pipe puro não atualiza depois de `lista.push(item)`?

<details>
<summary>Ver respostas</summary>

1. Com CSS o elemento continua no DOM, só fica invisível. Com `@if` ele é removido de verdade, e os componentes de dentro são destruídos e recriados quando a condição volta a ser verdadeira.
2. Porque é o `track` que diz ao Angular qual elemento corresponde a qual item quando a lista muda. Assim ele move os elementos em vez de recriá-los. `track $index` é perigoso em listas que mudam de ordem ou recebem itens no meio: o estado fica preso à posição, não ao item.
3. Não. Não existe fallthrough, e só um `@case` é renderizado. A comparação é estrita (`===`).
4. Quando a coleção do `@for` não tem nenhum item.
5. Mostra "sim" em minúsculas, porque o `uppercase` só se aplica ao `'não'`. A correção é usar parênteses: `{{ (ativo() ? 'sim' : 'não') | uppercase }}`.
6. O decorador `@Pipe({ name })`, a interface `PipeTransform` e o método `transform()`, que retorna o valor formatado.
7. Porque o pipe puro só roda quando a **referência** da entrada muda, e o `push` altera o mesmo array. O certo é criar um array novo, por exemplo com `update((lista) => [...lista, item])`.

</details>

---

⬅️ [3. Componentes e templates](03-componentes-e-templates.md) · [6. RxJS, pipes e diretivas](06-rxjs-pipes-diretivas.md) · 🏠 [Índice](README.md)
