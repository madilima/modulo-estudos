# 11. Glossário, perguntas de entrevista e próximos passos

## Glossário

| Termo | Significado |
|---|---|
| **Angular CLI** (`ng`) | Ferramenta de linha de comando que cria, roda, gera código, testa e publica |
| **AngularJS** | O framework antigo (1.x), sem suporte desde 2021. Não é o Angular atual |
| **Binding** | Ligação entre a classe e o template: `{{ }}`, `[prop]`, `(evento)`, `[( )]` |
| **Bootstrap** | O ato de "ligar" o app (`bootstrapApplication`) |
| **Budget** | Limite de tamanho do bundle configurado no `angular.json` |
| **CDK** | *Component Dev Kit*: peças sem visual (drag and drop, overlay, foco) |
| **Change detection** | Processo de descobrir o que mudou e atualizar o DOM |
| **Componente** | Classe com `@Component`: template + estilos + lógica de uma parte da tela |
| **Componente standalone** | Componente que declara as próprias dependências em `imports` (padrão atual, sem NgModule) |
| **`computed`** | Signal somente leitura calculado a partir de outros signals |
| **Content projection** | Passar conteúdo de fora para dentro de um componente (`<ng-content>`) |
| **Control flow** | Os blocos `@if`, `@for`, `@switch` dos templates |
| **`@defer`** | Bloco que carrega um pedaço da tela (e o código dele) só quando uma condição acontece |
| **Decorador** | `@Component`, `@Service`, `@Pipe`...: funções que anexam metadados a uma classe |
| **DI** (injeção de dependência) | O Angular entrega as dependências que uma classe pede com `inject()` |
| **Diretiva** | Classe que dá comportamento a um elemento (`@Directive`) |
| **`effect`** | Função que roda de novo sempre que os signals lidos nela mudam (para efeitos colaterais) |
| **Encapsulamento de estilos** | Os estilos de um componente valem só para ele |
| **Guard** | Função que decide se uma navegação pode acontecer (`canActivate`, `canDeactivate`...) |
| **Harness** | Objeto de teste que sabe usar um componente (ex.: `MatSelectHarness`) |
| **Hidratação** | "Ligar" o Angular a um HTML que veio pronto do servidor (SSR) |
| **`httpResource`** | Leitura HTTP que acompanha signals e refaz a requisição quando eles mudam |
| **`InjectionToken`** | Chave para injetar algo que não é uma classe (configuração, função, objeto) |
| **`input()`** | Entrada de um componente (do pai para o filho), como um signal somente leitura |
| **Interceptor** | Função por onde passam todas as requisições e respostas do `HttpClient` |
| **Lazy loading** | Baixar o código de uma rota só quando ela é aberta (`loadComponent`, `loadChildren`) |
| **`linkedSignal`** | Signal que nasce de um cálculo, aceita alterações e recomeça quando a origem muda |
| **`model()`** | Entrada que o próprio componente também pode alterar (two-way binding) |
| **NgModule** | O jeito antigo de agrupar componentes; hoje opcional |
| **Observable** | Fluxo de valores ao longo do tempo (RxJS) |
| **OnPush** | Estratégia de detecção de mudanças que só atualiza o componente quando um signal, um input ou um evento dele muda (padrão no Angular 22) |
| **`output()`** | Evento de um componente (do filho para o pai) |
| **Pipe** | Função de formatação usada no template: `{{ valor \| currency }}` |
| **Provider** | Instrução de "como criar" algo injetável (`useClass`, `useValue`, `useFactory`) |
| **Reactive Forms** | Formulários montados em TypeScript com `FormGroup` e `FormControl` |
| **Resolver** | Função que busca dados antes de a rota abrir |
| **`resource`** | Valor assíncrono ligado a signals, com `value()`, `isLoading()` e `error()` |
| **Router** | O serviço de rotas: troca o componente conforme a URL |
| **RxJS** | Biblioteca de Observables e operadores (`map`, `switchMap`, `debounceTime`) |
| **Schematic** | Gerador/migrador de código usado pelo CLI (`ng generate`, `ng update`) |
| **`@Service()`** | Decorador de serviço do Angular 22 (instância única para o app) |
| **Signal** | Valor reativo: avisa quem o lê quando muda |
| **Signal Forms** | Formulários baseados em signals (`form()`, `[formField]`), estáveis no Angular 22 |
| **SPA** | *Single-page application*: uma página HTML, telas trocadas pelo JavaScript |
| **SSR / SSG** | Renderização no servidor / pré-renderização no build |
| **Template** | O HTML de um componente, com a sintaxe do Angular |
| **Template-driven forms** | Formulários definidos no HTML com `ngModel` |
| **TestBed** | O ambiente Angular de testes |
| **`track`** | Identidade de cada item num `@for` |
| **Zoneless** | App sem `zone.js`: as atualizações são guiadas por signals e eventos (padrão em apps novos) |

---

## Perguntas comuns em entrevista

Tente responder antes de abrir.

<details>
<summary><b>1. Qual a diferença entre Angular e React?</b></summary>

Angular é um framework completo (rotas, formulários, HTTP, DI, testes e CLI já vêm juntos) e usa templates HTML com sintaxe própria. React é uma biblioteca só de interface, com JSX, e as outras partes vêm de bibliotecas escolhidas pelo time. Angular é mais padronizado; React, mais flexível.
</details>

<details>
<summary><b>2. O que são signals e por que o Angular passou a usá-los?</b></summary>

Valores reativos que registram quem os lê. Quando mudam, o Angular sabe exatamente quais componentes atualizar, em vez de conferir a árvore inteira a cada evento (como no modelo com `zone.js`). Isso deixa o app mais rápido e previsível, e permitiu apps zoneless e OnPush por padrão.
</details>

<details>
<summary><b>3. Qual a diferença entre `signal`, `computed` e `effect`?</b></summary>

`signal` guarda um valor que muda (`set`/`update`). `computed` calcula um valor a partir de outros signals (somente leitura, guardado em cache). `effect` executa um efeito colateral sempre que os signals lidos nele mudam (salvar no `localStorage`, logar). Regra: derivado é `computed`; `effect` não deve ser usado para manter signals sincronizados.
</details>

<details>
<summary><b>4. O que é OnPush? E zoneless?</b></summary>

OnPush é a estratégia em que o componente só é atualizado quando um input muda, um evento acontece nele ou um signal lido no template muda. Zoneless é rodar sem `zone.js`, a biblioteca que interceptava todo evento assíncrono para disparar a detecção de mudanças. No Angular 22, os dois são o padrão de projetos novos.
</details>

<details>
<summary><b>5. Como funciona a injeção de dependência no Angular?</b></summary>

Classes pedem dependências com `inject(Tipo)`, e o injetor entrega a instância. Os injetores formam uma hierarquia (app, rota, componente): uma dependência fornecida no app é única; fornecida num componente, cada componente ganha a sua. Facilita compartilhar estado e trocar implementações nos testes.
</details>

<details>
<summary><b>6. Como componentes se comunicam?</b></summary>

Pai → filho com `input()`; filho → pai com `output()`; nos dois sentidos com `model()`; conteúdo de fora com `<ng-content>`; e componentes distantes por um serviço compartilhado com signals.
</details>

<details>
<summary><b>7. Para que serve o `track` no `@for`?</b></summary>

Para o Angular identificar cada item entre atualizações e mover os elementos existentes em vez de recriá-los. Deve ser um identificador único e estável (`item.id`). Sem isso, há perda de desempenho e de estado (foco, texto digitado) quando a lista muda.
</details>

<details>
<summary><b>8. Qual a diferença entre Observable e Promise?</b></summary>

A Promise resolve um valor só, começa ao ser criada e não pode ser cancelada. O Observable pode emitir vários valores, só começa quando alguém assina (`subscribe`) e pode ser cancelado (`unsubscribe`). Observables são ótimos para eventos e fluxos (digitação, websockets, tempo).
</details>

<details>
<summary><b>9. `switchMap`, `mergeMap` e `concatMap`: quando usar cada um?</b></summary>

`switchMap` cancela o anterior quando chega um valor novo (busca enquanto digita). `mergeMap` roda tudo em paralelo (vários envios independentes). `concatMap` roda um de cada vez, em fila (salvar alterações em ordem).
</details>

<details>
<summary><b>10. Como evitar vazamento de memória com RxJS?</b></summary>

Cancelando assinaturas de Observables que não terminam sozinhos: `takeUntilDestroyed()`, `toSignal()` ou o pipe `async`, que cancelam automaticamente quando o componente é destruído.
</details>

<details>
<summary><b>11. O que são guards e resolvers?</b></summary>

Guards decidem se uma navegação acontece (`canActivate` para exigir login, `canDeactivate` para alterações não salvas). Resolvers buscam dados antes de a rota abrir e entregam ao componente. Guards no front são conforto: a segurança de verdade é a validação no servidor.
</details>

<details>
<summary><b>12. O que é lazy loading e como fazer?</b></summary>

Carregar o código de uma parte do app só quando ela é usada. Nas rotas, com `loadComponent: () => import(...)` ou `loadChildren`; dentro de um template, com `@defer`. Reduz o tamanho do primeiro carregamento.
</details>

<details>
<summary><b>13. Reactive Forms ou Signal Forms? E template-driven?</b></summary>

Signal Forms é o padrão recomendado para formulários novos no Angular 22: o modelo é um signal e a validação é um schema tipado. Reactive Forms é o mais usado em projetos existentes, com `FormGroup` e validadores. Template-driven (`ngModel`) é o mais simples, para formulários pequenos.
</details>

<details>
<summary><b>14. Para que servem os interceptors?</b></summary>

Para lógica que vale para todas as requisições HTTP: colocar o token de autenticação, tratar erros (401 → login, 500 → aviso), repetir falhas temporárias, medir tempo, mostrar "carregando".
</details>

<details>
<summary><b>15. Qual a diferença entre `@Service()` e `@Injectable({ providedIn: 'root' })`?</b></summary>

Na prática, nenhuma: os dois criam um serviço único para o app, criado na primeira vez que alguém pede. `@Service()` é a forma nova (Angular 22), mais curta, e permite `autoProvided: false` para serviços que serão fornecidos manualmente.
</details>

<details>
<summary><b>16. Por que minha tela não atualiza depois de mudar um valor?</b></summary>

Provavelmente o valor não é um signal (e mudou fora de um evento do template) ou um array/objeto dentro de um signal foi alterado diretamente (`push`). Use signals e crie valores novos com `update`.
</details>

<details>
<summary><b>17. Como você testaria um componente que faz uma chamada HTTP?</b></summary>

Com `provideHttpClient()` e `provideHttpClientTesting()` no TestBed. O teste dispara a ação, usa `HttpTestingController.expectOne(url)` para conferir a requisição, responde com `flush(dadosFalsos)`, espera com `await fixture.whenStable()` e confere a tela. No fim, `verify()` garante que não sobrou requisição.
</details>

<details>
<summary><b>18. O que muda num projeto com SSR?</b></summary>

O servidor entrega o HTML já montado (melhor para SEO e para a primeira exibição) e o navegador "hidrata" a página. O código precisa tomar cuidado com APIs que só existem no navegador (`window`, `localStorage`): use `afterNextRender` ou confira a plataforma antes.
</details>

<details>
<summary><b>19. Como um app Angular lida com dinheiro e datas?</b></summary>

Valores em centavos (inteiros) evitam erros de ponto flutuante, e os pipes `currency` e `date` formatam no padrão brasileiro com `LOCALE_ID` `pt-BR`. Datas sem hora (`AAAA-MM-DD`) devem ser tratadas no fuso local para não "voltar um dia".
</details>

<details>
<summary><b>20. Onde guardar uma chave secreta de API num app Angular?</b></summary>

Em lugar nenhum do app: tudo que vai para o navegador é público, inclusive os arquivos de `environment`. A chave fica num servidor (uma API própria), que o app chama.
</details>

---

## Roteiro de estudos

| Etapa | O que fazer | Material |
|---|---|---|
| 1 | Entender o que é e criar o primeiro projeto | Cap. [1](01-o-que-e-angular.md), [2](02-ambiente-cli-typescript.md) |
| 2 | Componentes, templates e comunicação | Cap. [3](03-componentes-e-templates.md) |
| 3 | Signals e estado | Cap. [4](04-signals-e-estado.md) |
| 4 | Serviços, DI e HTTP | Cap. [5](05-servicos-di-http.md) |
| 5 | Formulários com Signal Forms | Cap. [8](08-formularios.md) (parte de Signal Forms) |
| 6 | **Projeto 1** + desafios | [Quadro Kanban](../../projetos/prontos/angular-kanban/README.md) |
| 7 | RxJS, pipes e diretivas | Cap. [6](06-rxjs-pipes-diretivas.md) |
| 8 | Rotas, guards, lazy loading e `@defer` | Cap. [7](07-rotas-e-carregamento.md) |
| 9 | Reactive Forms | Cap. [8](08-formularios.md) (parte de Reactive Forms) |
| 10 | **Projeto 2** + desafios | [Helpdesk](../../projetos/prontos/angular-helpdesk/README.md) |
| 11 | Testes e deploy: publique os dois projetos | Cap. [9](09-testes-qualidade-deploy.md) |
| 12 | Consultar sempre que precisar | Cap. [10](10-coisas-uteis.md) |

### Ideias de próximos projetos

1. **Agenda de consultas**: calendário, horários disponíveis, formulário com validação de conflito de horário.
2. **Painel de indicadores** consumindo APIs públicas (IBGE, Banco Central) com `httpResource` e gráficos.
3. **Controle de estoque** com Angular Material: tabela com filtros na URL, importação de CSV, relatórios.
4. **Chat em tempo real** com WebSocket e RxJS (`webSocket()`, `retry`, `scan`).
5. **Migrar um projeto antigo**: pegue um projeto Angular com NgModules e `*ngIf` e modernize com as migrações do [capítulo 10](10-coisas-uteis.md).

---

⬅️ Anterior: [10. Coisas úteis](10-coisas-uteis.md) · 🏠 [Índice](README.md)
