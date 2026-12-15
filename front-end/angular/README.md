# Angular: do básico ao intermediário

Material de estudo de Angular com teoria, um app com exemplos de cada capítulo, um capítulo só de **coisas úteis** (colas, migrações, erros comuns e receitas), exercícios com gabarito e **dois mini projetos** completos e testados.

Versões usadas: **Angular 22.2 (zoneless, OnPush por padrão, Signal Forms), Angular Material e CDK 22.2, TypeScript 6, RxJS 7.8, Vitest 5 e angular-eslint 22**. Todos os apps passaram no build de produção, no lint e nos testes (79 no total), e foram conferidos no navegador.

> Já estudou o [material de React](../react/README.md)? Muitas ideias se repetem (componentes, estado, estado derivado). O capítulo 1 compara os dois.

> ⚠️ O Angular mudou muito de 2023 para cá (signals, `@if`/`@for`, standalone, zoneless). Este material ensina o jeito **atual** e mostra o jeito antigo só para você reconhecer em projetos existentes. As APIs foram conferidas nos arquivos de tipos da versão instalada, e as pegadinhas encontradas nos testes estão registradas nos capítulos.

## Índice (ordem sugerida de estudo)

| # | Tema | Arquivo |
|---|------|---------|
| 1 | O que é Angular, como funciona, história, Angular x React x Vue, onde é usado | [01-o-que-e-angular.md](01-o-que-e-angular.md) |
| 2 | Ambiente, Angular CLI, estrutura do projeto e o mínimo de TypeScript | [02-ambiente-cli-typescript.md](02-ambiente-cli-typescript.md) |
| 3 | Componentes, templates, bindings, `@if`/`@for`/`@switch`, `input`/`output`/`model`, `ng-content` | [03-componentes-e-templates.md](03-componentes-e-templates.md) |
| 4 | **Signals**: `signal`, `computed`, `effect`, `linkedSignal`, imutabilidade, OnPush e zoneless | [04-signals-e-estado.md](04-signals-e-estado.md) |
| 5 | Serviços, `@Service()`, injeção de dependência, `HttpClient`, `httpResource`, interceptors | [05-servicos-di-http.md](05-servicos-di-http.md) |
| 6 | RxJS (operadores, `switchMap`, `toSignal`), pipes prontos e próprios, diretivas | [06-rxjs-pipes-diretivas.md](06-rxjs-pipes-diretivas.md) |
| 7 | Rotas, parâmetros como `input()`, guards, resolvers, lazy loading, `@defer` | [07-rotas-e-carregamento.md](07-rotas-e-carregamento.md) |
| 8 | Formulários: **Signal Forms**, Reactive Forms e template-driven | [08-formularios.md](08-formularios.md) |
| 9 | Testes (Vitest, TestBed, HTTP, rotas, harnesses), acessibilidade, build, deploy, SSR | [09-testes-qualidade-deploy.md](09-testes-qualidade-deploy.md) |
| 10 | 🧰 **Coisas úteis**: colas do CLI e da sintaxe, antigo x moderno, migrações, erros comuns, receitas, bibliotecas | [10-coisas-uteis.md](10-coisas-uteis.md) |
| 11 | Glossário, 20 perguntas de entrevista e próximos passos | [11-glossario-e-entrevista.md](11-glossario-e-entrevista.md) |
| 🔎 | **Aprofundamento dos caps. 3 e 6**: `@if`/`@switch`/`@for`/`@empty` em detalhe, pipes prontos e próprios, puros x impuros | [controle-de-fluxo-e-pipes.md](controle-de-fluxo-e-pipes.md) |
| 🛠️ | **Mini Projeto 1: Quadro Kanban** | [projeto-1-kanban/](../../projetos/prontos/angular-kanban/README.md) |
| 🛠️ | **Mini Projeto 2: Helpdesk (sistema de chamados)** | [projeto-2-helpdesk/](../../projetos/prontos/angular-helpdesk/README.md) |

Legenda: **Resposta direta** = o resumo do que importa · ✅ certo / ❌ errado / ⚠️ cuidado / 💡 dica · gabaritos escondidos em "Ver respostas".

---

## Preparando o ambiente

Pré-requisito: **Node.js 22 ou mais novo**.

```bash
node -v
```

Cada pasta (`exemplos`, `projeto-1-...`, `projeto-2-...`) é um projeto independente. Para rodar qualquer um:

```bash
cd modulo/angular/exemplos
```

```bash
npm install
```

```bash
npm start
```

O app abre em `http://localhost:4200`.

| Comando | O que faz |
|---|---|
| `npm start` | Servidor de desenvolvimento, com recarregamento automático |
| `npm test` | Roda os testes (Vitest); fica observando as mudanças |
| `npx ng test --no-watch` | Roda os testes uma vez só |
| `npm run lint` | Procura problemas no código (angular-eslint) |
| `npm run build` | Build de produção em `dist/` |

> 💡 No Claude Code, os três apps também estão no `.claude/launch.json` (`angular-exemplos` na porta 4201, `angular-kanban` na 4202 e `angular-helpdesk` na 4203).

---

## O app de exemplos

Um app com menu lateral; cada item é o exemplo de um capítulo (o código fica em `exemplos/src/app/exemplos/`). Cada exemplo é uma rota carregada sob demanda.

| Capítulo | Exemplo | Arquivo |
|---|---|---|
| 2 | O menor componente útil | `cap02-ola-mundo.ts` |
| 3 | Interpolação, bindings, `@if`, `@for`, `@switch`, `@let`, `#ref` | `cap03-templates.ts` + `.html` |
| 3 | `input`, `output`, `model`, `ng-content`, `host` | `cap03-componentes.ts` |
| 4 | `signal`, `computed`, `effect`, `linkedSignal` e "por que signals" (OnPush) | `cap04-contador.ts` |
| 4 | Lista de tarefas (arrays sem mutar, estado derivado) | `cap04-lista-tarefas.ts` |
| 5 | Serviço compartilhado, `InjectionToken`, providers por componente | `cap05-servicos.ts` + `carrinho.ts` |
| 5 | `httpResource` e `HttpClient` com a API ViaCEP, interceptor de registro | `cap05-http-cep.ts` |
| 6 | Busca com `debounceTime` + `switchMap` (vendo os cancelamentos), `toSignal`, `takeUntilDestroyed` | `cap06-rxjs-busca.ts` |
| 6 | Pipes prontos em pt-BR, pipes `cpf` e `iniciais`, diretivas `appDestaque` e `appAutoFoco` | `cap06-pipes-diretivas.ts` + `compartilhado/` |
| 7 | Rotas filhas, query params como `input`, guard, resolver com redirecionamento, lazy loading | `cap07-rotas/` |
| 7 | `@defer` com `on interaction`, `when` e `on viewport` | `cap07-defer.ts` |
| 8 | Reactive Forms: validador de CPF, `FormArray`, `valueChanges` | `cap08-reactive-forms.ts` + `.html` |
| 8 | Signal Forms: schema, validação entre campos, campo condicional, erro "do servidor" | `cap08-signal-forms.ts` + `.html` |
| 9 | Testes de tudo acima (23 testes) | `*.spec.ts` |

---

## Os dois mini projetos

| | Projeto 1: Quadro Kanban | Projeto 2: Helpdesk |
|---|---|---|
| O que faz | Tarefas em colunas (A fazer, Fazendo, Feito), arrastar e soltar, limite por coluna, prazos, filtros, desfazer, exportar JSON | Login com papéis (cliente e atendente), painel, lista com filtros e paginação na URL, abertura e atendimento de chamados, SLA, comentários |
| Técnicas principais | Store com signals, **Signal Forms**, `model()` + `form()`, `linkedSignal`, **CDK** (drag and drop, `cdkTrapFocus`), `localStorage` com `effect` | **Angular Material**, **Reactive Forms**, rotas com guards, resolver e lazy loading, **interceptors** (token, erros, retry), `httpResource`, backend falso |
| Estilo | CSS dos componentes + variáveis CSS (modo escuro) | Angular Material 3 (tema claro/escuro do sistema) |
| Testes | 28 (funções puras, pipe, store, fluxo completo) | 28 (regras do servidor, interceptors, guards, pipes, fluxos com harnesses do Material) |
| Por que é útil | Quadro de tarefas é um clássico de entrevista e de portfólio | Sistema interno com login, permissões e formulários: o tipo de app mais comum em Angular |

Cada projeto tem um README com o que você pratica, as decisões importantes, a estrutura, os **problemas encontrados ao testar** e **desafios** para continuar evoluindo.

---

## Estrutura da pasta

```
angular/
├── README.md                     este índice
├── 01 ... 11-*.md                teoria (o 10 é o de coisas úteis)
├── controle-de-fluxo-e-pipes.md  aprofundamento dos capítulos 3 e 6
├── exemplos/                     app com os exemplos dos capítulos
├── projeto-1-kanban/
└── projeto-2-helpdesk/
```

As pastas `node_modules/`, `dist/` e `.angular/` (cache) são geradas pelo `npm install` e pelo build, e ficam fora do Git (cada projeto tem seu `.gitignore`).
