# 10. Coisas úteis: colas, migrações, erros comuns e receitas

Este capítulo é para consulta: deixe aberto enquanto programa.

---

## Cola: CLI

| Comando | O que faz |
|---|---|
| `npx @angular/cli@latest new app --style=css --ssr=false` | Cria um projeto |
| `ng serve --open --port 4300` | Sobe o servidor e abre o navegador na porta 4300 |
| `ng build` / `ng build --configuration development` | Build de produção / de desenvolvimento |
| `ng test --no-watch` | Roda os testes uma vez |
| `ng lint` | Linter |
| `ng g c pasta/nome` | Componente (`--inline-template --inline-style` para tudo num arquivo) |
| `ng g s nome` | Serviço |
| `ng g pipe nome`, `ng g directive nome` | Pipe, diretiva |
| `ng g guard nome --functional`, `ng g interceptor nome`, `ng g resolver nome` | Guard, interceptor, resolver |
| `ng g environments` | Arquivos de ambiente (URL da API por ambiente) |
| `ng add @angular/material` | Instala e configura o Material |
| `ng add angular-eslint` | Instala e configura o ESLint |
| `ng add @angular/ssr` | Liga SSR e pré-renderização |
| `ng update` | Lista o que dá para atualizar |
| `ng update @angular/core @angular/cli` | Atualiza para a próxima versão e roda as migrações |
| `ng build --stats-json` | Gera o relatório de tamanho do bundle |
| `ng g ai-config` | Cria arquivos de instruções para assistentes de IA (`CLAUDE.md`, `AGENTS.md`...) |
| `ng mcp` | Servidor MCP do CLI (documentação e boas práticas da versão instalada) |

> 💡 Acrescente `--dry-run` a um `ng generate` para ver o que seria criado, sem criar nada.

---

## Cola: templates

```html
{{ valor }}                               <!-- texto -->
[prop]="expr"   [attr.aria-label]="expr"   <!-- propriedade / atributo -->
[class.ativo]="cond"   [class]="{ a: x, b: y }"
[style.width.px]="largura"
(click)="metodo()"   (keyup.enter)="enviar()"   (input)="texto.set(lerValor($event))"
[(nota)]="sinal"                           <!-- two-way com model() -->
#ref                                       <!-- variável de template -->
{{ valor | pipe: arg1 : arg2 }}

@if (cond) { } @else if (outra) { } @else { }
@if (usuario(); as u) { {{ u.nome }} }
@for (item of lista(); track item.id; let i = $index) { } @empty { }
@switch (x) { @case ('a') { } @default { } }
@let total = carrinho.total();
@defer (on viewport) { } @placeholder { } @loading { } @error { }
&#64;  &#123;  &#125;                       <!-- escrever @, { e } como texto -->
```

## Cola: TypeScript do componente

```ts
@Component({ selector: 'app-x', imports: [...], template: `...`, host: { '[class.a]': 'b()' } })
export class X {
  private readonly api = inject(Api);                    // DI
  readonly id = input.required<string>();                // entrada obrigatória
  readonly tamanho = input(16);                          // entrada com padrão
  readonly salvou = output<Item>();                      // evento
  readonly valor = model(0);                             // two-way

  protected readonly itens = signal<Item[]>([]);         // estado
  protected readonly total = computed(() => this.itens().length); // derivado
  protected readonly selecionado = linkedSignal(() => this.itens()[0]); // derivado editável
  protected readonly dados = httpResource<Item[]>(() => `/api/itens?id=${this.id()}`); // dados

  private readonly campo = viewChild<ElementRef<HTMLInputElement>>('campo'); // elemento do template

  constructor() {
    effect(() => console.log(this.total()));             // efeito
    afterNextRender(() => this.campo()?.nativeElement.focus()); // depois de desenhar
    inject(DestroyRef).onDestroy(() => console.log('saiu'));    // limpeza
  }
}
```

---

## Angular antigo x moderno

Você vai encontrar os dois estilos no mercado. A coluna da esquerda funciona, mas é o jeito antigo.

| Antigo | Moderno | Migração automática |
|---|---|---|
| `NgModule` com `declarations` | Componentes standalone (`imports` no componente) | `ng g @angular/core:standalone` |
| `*ngIf`, `*ngFor`, `[ngSwitch]` | `@if`, `@for`, `@switch` | `ng g @angular/core:control-flow` |
| `[ngClass]`, `[ngStyle]` | `[class]`, `[style]` | `ng g @angular/core:ngclass-to-class` e `:ngstyle-to-style` |
| `import { CommonModule }` | Importar só o pipe/diretiva usado | `ng g @angular/core:common-to-standalone` |
| `@Input() nome: string` | `nome = input<string>()` | `ng g @angular/core:signal-input-migration` |
| `@Output() salvou = new EventEmitter()` | `salvou = output()` | `ng g @angular/core:output-migration` |
| `@ViewChild('ref')` | `viewChild('ref')` | `ng g @angular/core:signal-queries-migration` |
| `constructor(private http: HttpClient)` | `private http = inject(HttpClient)` | `ng g @angular/core:inject` |
| `@Injectable({ providedIn: 'root' })` | `@Service()` | `ng g @angular/core:service` |
| `component: Pagina` nas rotas | `loadComponent: () => import(...)` | `ng g @angular/core:route-lazy-loading` |
| `@HostBinding`, `@HostListener` | `host: { ... }` no decorador | — |
| `BehaviorSubject` para estado | `signal` | — |
| `ngOnChanges` para reagir a inputs | `computed` / `effect` lendo o input | — |
| `zone.js` + detecção "Default" | Zoneless + OnPush (padrão no 22) | `ng update` coloca `Eager` nos componentes antigos |
| `cartao.component.ts` / `CartaoComponent` | `cartao.ts` / `Cartao` | (só convenção; os dois funcionam) |
| Karma + Jasmine | Vitest | `ng g @schematics/angular:refactor-jasmine-vitest` |
| `<app-x></app-x>` | `<app-x />` | `ng g @angular/core:self-closing-tag` |
| `provideHttpClient(withFetch())` | `HttpClient` já vem pronto e usa `fetch` | — |

> ⚠️ Sempre rode as migrações com o projeto **commitado no Git**: assim você revisa a diferença e desfaz se algo sair errado.

### Atualizando a versão do Angular

1. Veja o passo a passo da sua versão em [angular.dev/update-guide](https://angular.dev/update-guide).
2. Suba **uma versão principal por vez** (20 → 21 → 22).
3. `ng update @angular/core@21 @angular/cli@21`, rode os testes, commite. Repita para a próxima.
4. Bibliotecas como o Material têm o próprio `ng update @angular/material`.

Na atualização para o 22, as migrações automáticas colocam `ChangeDetectionStrategy.Eager` nos componentes existentes (para nada mudar de comportamento) e `strictTemplates: false` onde não estava definido. Depois, vá migrando com calma para OnPush e templates estritos.

---

## Erros comuns e como resolver

| Erro | Causa provável | Solução |
|---|---|---|
| `NG8001: 'app-x' is not a known element` | O componente não está nos `imports` | Importe a classe no `imports` do componente que usa |
| `NG8002: Can't bind to 'formGroup' since it isn't a known property of 'form'` | Falta importar a diretiva (`ReactiveFormsModule`, `RouterLink`, `FormField`...) | Adicione aos `imports` |
| `NG0201: No provider found for X` (`NullInjectorError`) | A classe não é injetável ou não foi fornecida | `@Service()`, ou coloque nos `providers` (app, rota ou componente) |
| `NG0203: inject() must be called from an injection context` | `inject()` fora da criação da classe, ou depois de um `await` | Injete num campo da classe, ou antes do primeiro `await` |
| `NG0950: Input is required but no value is available yet` | Leu um `input.required()` no `constructor` | Leia em `computed`, `effect` ou no template |
| `NG0100: ExpressionChangedAfterItHasBeenChecked` | Um valor mudou durante a própria atualização da tela | Use `computed` em vez de alterar estado durante a renderização |
| `NG0600: Writing to signals is not allowed in a computed` | `set` dentro de `computed` | `computed` só calcula; para alterar, use um método ou `linkedSignal` |
| `NG0955` / `NG0956` (avisos do `@for`) | `track` com valores repetidos, ou `track` que recria todos os itens | `track item.id` (único e estável) |
| `NG04002: Cannot match any routes` | URL sem rota | Confira o `path`, e tenha uma rota `**` para 404 |
| `mat-form-field must contain a MatFormFieldControl` | Faltou `matInput` no campo, ou importar `MatInput`/`MatSelect` | Coloque `matInput` no `<input>` e importe o módulo |
| A tela não atualiza | Propriedade comum alterada fora de um evento, ou array **mutado** (`push`) | Use `signal` e crie arrays/objetos novos (`update`) |
| A página **recarrega** ao enviar um formulário | `<form>` sem `[formGroup]`/`[formRoot]`/`ngForm` | Use a diretiva de formulário certa no `<form>` |
| Data aparece **um dia antes** | `new Date('2026-10-17')` é meia-noite em UTC, que no Brasil ainda é dia 16 | Monte a data no fuso local (`new Date(2026, 9, 17)`) ou use o `date` pipe, que já trata `AAAA-MM-DD` como data local |
| Erro de **CORS** no console | A API não permite chamadas do seu domínio | Libere no servidor, ou use o proxy do `ng serve` (abaixo) em desenvolvimento |
| 404 ao recarregar uma rota no site publicado | O servidor não devolve o `index.html` | Configure o *rewrite* para `index.html` (cap. 9) |
| `bundle initial exceeded maximum budget` | JavaScript inicial grande | Lazy loading, `@defer`, providers nas rotas; analise com `--stats-json` |
| `Property 'x' has no initializer` | TypeScript estrito | Dê um valor inicial, ou use `input.required()` / `signal<T \| null>(null)` |
| `Object is possibly 'undefined'` no template | Valor que pode não existir | `@if (dado(); as d) { {{ d.nome }} }` ou `dado()?.nome` |

---

## Receitas prontas

### Idioma, moeda e datas em português

```ts
// app.config.ts
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
registerLocaleData(localePt);

providers: [
  { provide: LOCALE_ID, useValue: 'pt-BR' },
  { provide: DEFAULT_CURRENCY_CODE, useValue: 'BRL' },
]
```

### Proxy para a API em desenvolvimento (evita CORS)

```json
// proxy.conf.json (na raiz do projeto)
{ "/api": { "target": "http://localhost:8080", "secure": false } }
```

```bash
ng serve --proxy-config proxy.conf.json
```

Agora `this.http.get('/api/produtos')` vai para `http://localhost:8080/api/produtos` sem erro de CORS.

### Salvar um signal no `localStorage`

```ts
protected readonly tema = signal(localStorage.getItem('tema') ?? 'claro');

constructor() {
  effect(() => localStorage.setItem('tema', this.tema()));
}
```

### Busca com espera (debounce) a partir de um signal

```ts
protected readonly busca = signal('');
protected readonly buscaEstavel = toSignal(toObservable(this.busca).pipe(debounceTime(300)), { initialValue: '' });
protected readonly resultados = httpResource<Item[]>(() => `/api/itens?busca=${encodeURIComponent(this.buscaEstavel())}`);
```

> 💡 O Angular 22 tem a função `debounced(signal, ms)` (experimental), que faz o mesmo sem RxJS.

### Voltar ao topo ao trocar de página e transições suaves

```ts
provideRouter(
  routes,
  withComponentInputBinding(),
  withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }), // topo ao navegar, posição ao voltar
  withViewTransitions(),                                            // animação nativa entre telas
),
```

### Animação de entrada e saída (sem biblioteca)

```html
@if (aberto()) {
  <div class="painel" animate.enter="entrando" animate.leave="saindo">...</div>
}
```

```css
.entrando { animation: aparecer 200ms ease-out; }
.saindo { animation: sumir 150ms ease-in; }
@keyframes aparecer { from { opacity: 0; transform: translateY(-8px); } }
@keyframes sumir { to { opacity: 0; } }
```

O `@angular/animations` (a API antiga, com `trigger()` e `state()`) foi substituído por `animate.enter` / `animate.leave` com CSS comum.

### Tratar erros não esperados num lugar só

```ts
@Service({ autoProvided: false })
export class MeuErrorHandler implements ErrorHandler {
  handleError(erro: unknown) {
    console.error('Erro inesperado:', erro);
    // enviar para um serviço de monitoramento (Sentry, por exemplo)
  }
}

// app.config.ts
{ provide: ErrorHandler, useClass: MeuErrorHandler }
```

### Focar um campo ao abrir a tela

```ts
private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');

constructor() {
  afterNextRender(() => this.campo().nativeElement.focus());
}
```

---

## Bibliotecas úteis

| Biblioteca | Para quê |
|---|---|
| **Angular Material + CDK** | Componentes oficiais (Material Design 3) e peças sem visual (drag and drop, overlay, a11y) |
| **PrimeNG** | Muitos componentes prontos (tabelas avançadas, calendários, gráficos); comum em sistemas corporativos |
| **NgRx** (Store e **Signal Store**) | Estado global em apps grandes |
| **TanStack Query** (versão Angular) | Cache, revalidação e sincronização de dados da API |
| **Transloco**, **ngx-translate**, `@angular/localize` | Tradução (i18n) |
| **ngx-mask** | Máscaras de CPF, CNPJ, telefone, CEP |
| **ng2-charts** (Chart.js), **ngx-echarts** | Gráficos |
| **Tailwind CSS** | Estilos com classes utilitárias (`ng new --style=tailwind`) |
| **Playwright**, **Cypress** | Testes de ponta a ponta no navegador de verdade |
| **Ionic** + **Capacitor** | Apps de celular com Angular |
| **Nx** | Monorepos com vários apps e bibliotecas |
| **Analog** | Meta-framework: rotas por arquivos, SSR, conteúdo em Markdown |

---

## Ferramentas e links

| Ferramenta | Para quê |
|---|---|
| [angular.dev](https://angular.dev) | Documentação oficial, tutoriais e referência das APIs |
| [angular.dev/playground](https://angular.dev/playground) | Testar código Angular no navegador, sem instalar nada |
| [angular.dev/update-guide](https://angular.dev/update-guide) | Passo a passo para atualizar de uma versão para outra |
| [material.angular.dev](https://material.angular.dev) | Componentes do Angular Material, com exemplos |
| [blog.angular.dev](https://blog.angular.dev) | Novidades de cada versão |
| Angular Language Service (VS Code) | Autocompletar e erros nos templates |
| Angular DevTools (navegador) | Árvore de componentes, signals e desempenho |
| `ng mcp` | Assistentes de IA consultando a documentação certa da sua versão |

---

## Exercícios

1. Um colega abriu um projeto com `*ngFor` e `@Input()`. Que comandos ajudam a modernizar? Em que ordem?
2. Seu `ng serve` mostra "CORS error" ao chamar `http://localhost:8080/api`. Como resolver só em desenvolvimento?
3. A data de vencimento aparece um dia antes do que foi digitado. O que está acontecendo?
4. Faça um botão "voltar ao topo" aparecer com animação de entrada usando `animate.enter`.

<details>
<summary>Ver respostas</summary>

1. Com o projeto commitado: `ng g @angular/core:control-flow` (troca `*ngFor` por `@for`), depois `ng g @angular/core:signal-input-migration` (troca `@Input()` por `input()`), rodando os testes entre um passo e outro. Outras úteis: `output-migration`, `inject`, `standalone`.
2. Com um `proxy.conf.json` apontando `/api` para `http://localhost:8080` e `ng serve --proxy-config proxy.conf.json`, e chamando `/api/...` (caminho relativo) no código. Em produção, o servidor da API precisa liberar o domínio (ou ficar no mesmo domínio).
3. O texto `"2026-10-17"` está sendo convertido com `new Date("2026-10-17")`, que o JavaScript lê como meia-noite em **UTC**. No Brasil (UTC−3), isso ainda é dia 16 às 21h. Monte a data no fuso local ou formate com o `date` pipe.
4. ```html
   @if (rolouParaBaixo()) {
     <button type="button" class="topo" animate.enter="entrando" (click)="voltarAoTopo()">↑ Topo</button>
   }
   ```
   Com a classe `.entrando` definindo uma `animation` de `opacity` 0 → 1.

</details>

---

⬅️ Anterior: [9. Testes, qualidade e deploy](09-testes-qualidade-deploy.md) · ➡️ Próximo: [11. Glossário e entrevista](11-glossario-e-entrevista.md)
