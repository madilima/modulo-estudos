# 6. RxJS, pipes e diretivas

## RxJS e Observables

Um **Observable** é um **fluxo de valores ao longo do tempo**: as respostas de uma API, as letras digitadas num campo, os eventos do roteador, os segundos de um relógio. A biblioteca que implementa isso é o **RxJS**, e o Angular a usa em vários lugares (`HttpClient`, `Router`, Reactive Forms).

```ts
import { interval } from 'rxjs';

const relogio$ = interval(1000);        // emite 0, 1, 2, 3... a cada segundo

const assinatura = relogio$.subscribe((n) => console.log(n));
// ...mais tarde:
assinatura.unsubscribe();               // para de ouvir
```

> 💡 O `$` no fim do nome é só uma convenção para dizer "isto é um Observable".

### Observable x Promise x Signal

| | Promise | Observable | Signal |
|---|---|---|---|
| Quantos valores | Um | Zero, um ou **vários** | Sempre tem um valor **atual** |
| Começa quando | É criada | Alguém chama `subscribe()` ("frio") | Já existe |
| Dá para cancelar | Não | Sim (`unsubscribe`) | — |
| Bom para | Uma resposta assíncrona | **Eventos** e fluxos: digitação, websockets, tempo | **Estado** que a tela mostra |

**Resposta direta:** use **signals para estado** e **RxJS para eventos ao longo do tempo** (debounce, cancelamento, combinação de fluxos). E converta entre os dois quando precisar (veja abaixo).

### Os operadores que mais aparecem

Operadores transformam um fluxo e entram no `.pipe(...)`:

```ts
this.http.get<Produto[]>('/api/produtos').pipe(
  map((produtos) => produtos.filter((p) => p.ativo)),
  catchError(() => of([])),            // se der erro, segue com uma lista vazia
);
```

| Operador | Faz | Exemplo de uso |
|---|---|---|
| `map` | Transforma cada valor | Pegar só um campo da resposta |
| `filter` | Deixa passar só alguns valores | Ignorar buscas com menos de 3 letras |
| `tap` | Executa algo sem mudar o valor | Ligar o "carregando", logar |
| `debounceTime(ms)` | Espera o fluxo "parar" por um tempo | Buscar só quando a pessoa para de digitar |
| `distinctUntilChanged` | Ignora valores repetidos seguidos | Não buscar de novo o mesmo termo |
| `switchMap` | Para cada valor, inicia um novo Observable e **cancela o anterior** | Busca enquanto digita |
| `mergeMap` | Inicia um novo Observable para cada valor, **sem cancelar** | Enviar vários arquivos em paralelo |
| `concatMap` | Um de cada vez, **em fila** | Salvar alterações em ordem |
| `catchError` | Trata um erro | Valor padrão, mensagem amigável |
| `retry` | Tenta de novo quando dá erro | Falhas temporárias de rede (Projeto 2) |
| `takeUntilDestroyed` | Para de ouvir quando o componente é destruído | Toda assinatura "manual" |
| `combineLatest` | Junta os últimos valores de vários fluxos | Filtros que dependem uns dos outros |

### Exemplo: busca enquanto digita

```ts
protected readonly termo = signal('');

protected readonly resultados = toSignal(
  toObservable(this.termo).pipe(
    debounceTime(300),                        // espera 300 ms sem digitar
    map((t) => t.trim()),
    distinctUntilChanged(),                   // "sao" e "sao " contam como o mesmo
    switchMap((t) => (t ? this.api.buscar(t) : of([]))), // cancela a busca anterior
  ),
  { initialValue: [] },
);
```

> ⚠️ Com `mergeMap` no lugar de `switchMap`, as respostas podem chegar **fora de ordem**: a busca por "po" pode responder depois da busca por "porto" e mostrar o resultado errado. O `switchMap` evita isso cancelando a anterior.

No [cap06-rxjs-busca.ts](exemplos/src/app/exemplos/cap06-rxjs-busca.ts) a "API" demora um tempo aleatório, e um painel mostra cada busca iniciada, respondida e **cancelada**.

### Ligando RxJS e signals

| Função | Converte | Observação |
|---|---|---|
| `toSignal(obs$, { initialValue })` | Observable → signal | Assina e cancela sozinho |
| `toObservable(signal)` | Signal → Observable | Para usar operadores como `debounceTime` |
| `takeUntilDestroyed()` | — | Cancela uma assinatura manual ao destruir o componente |
| `rxResource({ params, stream })` | — | Igual ao `resource`, mas o carregador devolve um Observable |

```ts
constructor() {
  interval(1000)
    .pipe(takeUntilDestroyed())     // sem isto, o intervalo continuaria rodando para sempre
    .subscribe(() => this.segundos.update((s) => s + 1));
}
```

> ⚠️ Toda assinatura "manual" (`subscribe` num Observable que não termina sozinho) precisa ser cancelada, senão vira **vazamento de memória**: o código continua rodando depois que a tela fechou. `toSignal`, o `async` pipe e `takeUntilDestroyed` fazem isso por você. As requisições do `HttpClient` terminam sozinhas depois da resposta.

### Subjects

Um **Subject** é um Observable em que você mesmo coloca valores (`.next(valor)`). O `BehaviorSubject` guarda o valor atual. Em código anterior aos signals, era o jeito padrão de guardar estado num serviço:

```ts
// jeito antigo
private readonly itens$ = new BehaviorSubject<Item[]>([]);
adicionar(item: Item) {
  this.itens$.next([...this.itens$.value, item]);
}

// jeito atual
private readonly _itens = signal<Item[]>([]);
adicionar(item: Item) {
  this._itens.update((lista) => [...lista, item]);
}
```

---

## Pipes

Um **pipe** formata um valor **no template**, sem mudar o dado: `{{ valor | nomeDoPipe: argumento }}`.

### Os pipes prontos

Todos vêm de `@angular/common` e precisam estar nos `imports` do componente.

| Pipe | Exemplo | Resultado (pt-BR) |
|---|---|---|
| `currency` | `{{ 1234.5 \| currency }}` | R$ 1.234,50 |
| `number` | `{{ 3.14159 \| number: '1.2-2' }}` | 3,14 |
| `percent` | `{{ 0.256 \| percent: '1.0-1' }}` | 25,6% |
| `date` | `{{ hoje \| date: 'dd/MM/yyyy' }}` | 17/10/2026 |
| `date` | `{{ hoje \| date: 'fullDate' }}` | sábado, 17 de outubro de 2026 |
| `uppercase`, `lowercase`, `titlecase` | `{{ 'maria da silva' \| titlecase }}` | Maria Da Silva |
| `slice` | `{{ lista \| slice: 0 : 3 }}` | Os 3 primeiros |
| `json` | `{{ objeto \| json }}` | O objeto formatado (ótimo para depurar) |
| `keyvalue` | `@for (par of obj \| keyvalue; ...)` | Percorrer um objeto |
| `i18nPlural` | `{{ n \| i18nPlural: { '=0': 'nenhuma', '=1': 'uma', other: '# mensagens' } }}` | 3 mensagens |
| `async` | `{{ dados$ \| async }}` | Assina um Observable/Promise no template |

> 💡 O formato `'1.2-2'` do `number` é: no mínimo 1 dígito inteiro, de 2 a 2 casas decimais. Repare também que `titlecase` não sabe que "da" deveria ficar minúsculo.

Para os pipes falarem português, o app registra o idioma no `app.config.ts`:

```ts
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

### Criando um pipe

```ts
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
<p>{{ cliente.cpf | cpf }}</p>   <!-- 123.456.789-09 -->
```

Pipes são **puros** por padrão: o Angular só chama `transform` de novo quando o valor de entrada muda. Por isso um pipe deve ser uma função "sem surpresas", que devolve o mesmo resultado para a mesma entrada. (Pipes impuros, com `pure: false`, rodam a cada atualização e quase nunca são necessários.)

Pipes neste material: [cpf-pipe.ts](exemplos/src/app/compartilhado/cpf-pipe.ts), [iniciais-pipe.ts](exemplos/src/app/compartilhado/iniciais-pipe.ts), o [prazo-pipe.ts](../../projetos/prontos/angular-kanban/src/app/pipes/prazo-pipe.ts) do Projeto 1 ("Vence em 3 dias") e o [tempo-relativo-pipe.ts](../../projetos/prontos/angular-helpdesk/src/app/compartilhado/tempo-relativo-pipe.ts) do Projeto 2 ("há 2 horas", com `Intl.RelativeTimeFormat`).

> ⚠️ Pipe ou `computed`? Pipe para **formatar** algo que aparece em vários templates (CPF, datas, moeda). `computed` para **calcular** um valor do próprio componente (total, filtrados).

---

## Diretivas

Uma **diretiva** dá comportamento a um elemento que já existe. Um componente é uma diretiva com template; uma **diretiva de atributo** não tem template.

```ts
@Directive({
  selector: '[appDestaque]',     // usado como atributo: <p appDestaque>
  host: {
    '(mouseenter)': 'ativo.set(true)',
    '(mouseleave)': 'ativo.set(false)',
    '[style.background-color]': "ativo() ? (cor() || '#fde68a') : null",
  },
})
export class Destaque {
  readonly cor = input('', { alias: 'appDestaque' }); // <p appDestaque="lightblue">
  protected readonly ativo = signal(false);
}
```

```ts
@Directive({ selector: '[appAutoFoco]' })
export class AutoFoco {
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => this.elemento.nativeElement.focus()); // espera o elemento existir no DOM
  }
}
```

Exemplos: [destaque.ts](exemplos/src/app/compartilhado/destaque.ts) e [auto-foco.ts](exemplos/src/app/compartilhado/auto-foco.ts), usados no [cap06-pipes-diretivas.ts](exemplos/src/app/exemplos/cap06-pipes-diretivas.ts).

### Diretivas que você vai encontrar

| Diretiva | De onde | Para quê |
|---|---|---|
| `routerLink`, `routerLinkActive` | `@angular/router` | Links e "link ativo" (cap. 7) |
| `formField`, `formControlName`, `ngModel` | `@angular/forms` | Formulários (cap. 8) |
| `cdkDrag`, `cdkDropList`, `cdkTrapFocus` | Angular CDK | Arrastar e soltar, prender o foco (Projeto 1) |
| `matButton`, `matInput`, `matTooltip` | Angular Material | Visual dos componentes (Projeto 2) |
| `*ngIf`, `*ngFor`, `ngClass`, `ngStyle` | `@angular/common` | **Antigas**: troque por `@if`, `@for`, `[class]`, `[style]` |

> 💡 O `*` em `*ngIf` ou `*cdkDragPlaceholder` indica uma **diretiva estrutural**: ela recebe um pedaço de template (`<ng-template>`) e decide se/quantas vezes desenhá-lo. Com o controle de fluxo (`@if`, `@for`), você raramente vai precisar criar uma.

---

## Exercícios

1. Qual operador usar numa busca enquanto digita, `switchMap` ou `mergeMap`? Por quê?
2. Converta este código para signals: um `BehaviorSubject<number>` chamado `quantidade$` com `next(quantidade$.value + 1)`.
3. Crie um pipe `telefone` que transforme `51999998888` em `(51) 99999-8888`.
4. Mostre "Nenhum item", "1 item" ou "N itens" com o `i18nPlural`.
5. Crie uma diretiva `appMaiusculas` que, no evento `input`, deixe o texto do campo em maiúsculas.

<details>
<summary>Ver respostas</summary>

1. `switchMap`: ele cancela a busca anterior quando chega um termo novo, então só a resposta do último termo é mostrada. Com `mergeMap`, respostas antigas podem chegar depois e sobrescrever a certa.
2. ```ts
   readonly quantidade = signal(0);
   somar() {
     this.quantidade.update((q) => q + 1);
   }
   ```
3. ```ts
   @Pipe({ name: 'telefone' })
   export class TelefonePipe implements PipeTransform {
     transform(valor: string): string {
       const d = valor.replace(/\D/g, '');
       if (d.length === 11) return d.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
       if (d.length === 10) return d.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
       return valor;
     }
   }
   ```
4. ```html
   {{ itens().length | i18nPlural: { '=0': 'Nenhum item', '=1': '1 item', other: '# itens' } }}
   ```
5. ```ts
   @Directive({
     selector: 'input[appMaiusculas]',
     host: { '(input)': 'converter($event)' },
   })
   export class Maiusculas {
     protected converter(evento: Event) {
       const campo = evento.target as HTMLInputElement;
       campo.value = campo.value.toUpperCase();
     }
   }
   ```
   (Num campo ligado a um formulário, faça a conversão no valor do formulário, para o modelo também ficar em maiúsculas.)

</details>

---

⬅️ Anterior: [5. Serviços, DI e HTTP](05-servicos-di-http.md) · ➡️ Próximo: [7. Rotas e carregamento sob demanda](07-rotas-e-carregamento.md)
