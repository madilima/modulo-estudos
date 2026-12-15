# Mini Projeto 2: Helpdesk (sistema de chamados)

Sistema de chamados de suporte, no estilo dos sistemas internos de empresas: **clientes** abrem chamados e conversam com o suporte; **atendentes** veem todos os chamados, assumem, mudam o status e acompanham o prazo de atendimento (SLA). Tem login, painel, lista com filtros, ordenação e paginação na URL, e uma API simulada no próprio navegador.

## O que você pratica

| Conceito | Onde | Capítulo |
|---|---|---|
| **Angular Material 3**: toolbar, menu, tabela, ordenação, paginação, select, toggle, card, dialog, snack bar | `layout/`, `chamados/`, `paginas/` | [10](../../../front-end/angular/10-coisas-uteis.md) |
| **Reactive Forms** com Material (`mat-error`, `mat-hint`, erros vindos da API) | `paginas/entrar/`, `chamados/novo/`, `chamados/detalhe/` | [8](../../../front-end/angular/08-formularios.md) |
| Rotas com layout, **lazy loading** (`loadComponent`, `loadChildren`), `title` dinâmico, `TitleStrategy` | `app.routes.ts`, `chamados/chamados.routes.ts`, `compartilhado/titulo-strategy.ts` | [7](../../../front-end/angular/07-rotas-e-carregamento.md) |
| **Guards**: login obrigatório, tela de login só para visitantes, alterações não salvas (`canDeactivate` + dialog) | `auth/guards.ts`, `chamados/alteracoes-guard.ts` | [7](../../../front-end/angular/07-rotas-e-carregamento.md) |
| **Resolver** com tratamento de 403/404 e `RedirectCommand` | `chamados/chamado-resolver.ts` | [7](../../../front-end/angular/07-rotas-e-carregamento.md) |
| Query params como `input()` + `httpResource` (a URL é o estado da lista) | `chamados/lista/lista-chamados.ts` | [5](../../../front-end/angular/05-servicos-di-http.md), [7](../../../front-end/angular/07-rotas-e-carregamento.md) |
| **Interceptors**: token, tratamento de erros, `retry` só para GET, 401 → login | `auth/auth-interceptor.ts`, `auth/erro-interceptor.ts` | [5](../../../front-end/angular/05-servicos-di-http.md), [6](../../../front-end/angular/06-rxjs-pipes-diretivas.md) |
| Uma API inteira simulada num interceptor (com latência e instabilidade) | `api/backend-falso-interceptor.ts`, `api/banco-falso.ts` | [5](../../../front-end/angular/05-servicos-di-http.md) |
| `provideAppInitializer` (restaurar a sessão antes da primeira tela) | `app.config.ts`, `auth/sessao.ts` | [5](../../../front-end/angular/05-servicos-di-http.md) |
| Providers em **rota** e em **componente** (e o efeito disso no tamanho do bundle) | `chamados.routes.ts`, `paginas/entrar/entrar.ts` | [5](../../../front-end/angular/05-servicos-di-http.md), [9](../../../front-end/angular/09-testes-qualidade-deploy.md) |
| Pipes com `Intl.RelativeTimeFormat` ("há 2 horas") e de rótulos | `compartilhado/` | [6](../../../front-end/angular/06-rxjs-pipes-diretivas.md) |
| `linkedSignal` para manter a página anterior enquanto a próxima carrega | `lista-chamados.ts` | [4](../../../front-end/angular/04-signals-e-estado.md) |
| Testes com `HttpTestingController`, `RouterTestingHarness` e **harnesses do Material** | `*.spec.ts` | [9](../../../front-end/angular/09-testes-qualidade-deploy.md) |

## Como rodar

```bash
npm install
```

```bash
npm start
```

Na tela de login há botões que preenchem as **contas de teste**:

| Papel | E-mail | Senha | O que pode fazer |
|---|---|---|---|
| Atendente | `ana@helpdesk.test` | `atende123` | Ver todos os chamados, assumir, mudar status, comentar |
| Atendente | `diego@helpdesk.test` | `atende123` | Idem |
| Cliente | `bruno@cliente.test` | `cliente123` | Abrir chamados, ver **só os seus**, comentar |
| Cliente | `carla@cliente.test` | `cliente123` | Idem |

No menu do usuário (ícone no canto superior direito) há:
- **Simular instabilidade**: 40% das requisições passam a falhar com 503. As leituras são repetidas automaticamente (`retry`); se ainda assim falharem, aparece um aviso e um botão "Tentar de novo".
- **Restaurar dados de exemplo**: volta o "banco" ao estado inicial.

Os ícones usam a fonte Material Symbols, carregada do Google Fonts (precisa de internet).

```bash
npm test
```

Os 28 testes cobrem as regras do "servidor" (login, token vencido, permissões, filtros, paginação, validação, comentários), os interceptors (token, retry só em GET, 401), os guards, os pipes e o SLA, e fluxos completos com os harnesses do Material (login → lista, criar chamado, assumir e resolver, confirmação ao sair de um formulário preenchido).

---

## A API simulada

Não há servidor: o `backendFalsoInterceptor` responde a toda requisição para `/api/...`, com 400 ms de atraso, guardando os dados no `localStorage`. O resto do app usa o `HttpClient` normalmente; para trocar por uma API de verdade, basta tirar esse interceptor do `app.config.ts`.

| Método e rota | O que faz | Erros |
|---|---|---|
| `POST /api/login` | `{ email, senha }` → `{ token, usuario }` | 401 |
| `GET /api/eu` | O usuário do token | 401 |
| `GET /api/resumo` | Números do painel | 401 |
| `GET /api/chamados?status&prioridade&busca&pagina&tamanho&ordenar&direcao` | Lista paginada (cliente: só os seus) | 401 |
| `GET /api/chamados/:id` | Um chamado com os comentários | 403, 404 |
| `POST /api/chamados` | Abre um chamado | 422 (com erros por campo) |
| `PATCH /api/chamados/:id` | `{ status }` ou `{ assumir: true }` (só atendente) | 403, 404, 422 |
| `POST /api/chamados/:id/comentarios` | `{ texto }` | 403, 404, 422 |

Regras de negócio que ficam no "servidor" (como seria num backend de verdade):
- O cliente só vê os próprios chamados, mesmo que tente abrir a URL de outro (403).
- Só atendentes alteram status ou assumem um chamado.
- Quando o cliente comenta num chamado "Aguardando cliente", ele volta para "Em andamento".
- O token vence em 8 horas.

### SLA (prazo de atendimento)

| Prioridade | Prazo |
|---|---|
| Urgente | 4 horas |
| Alta | 8 horas |
| Média | 24 horas |
| Baixa | 72 horas |

Um chamado está **fora do prazo** quando passou do prazo e ainda não foi resolvido (`compartilhado/sla.ts`).

---

## Estrutura

```
src/app/
├── app.config.ts             rotas, interceptors (a ORDEM importa), inicializador da sessão, TitleStrategy
├── app.routes.ts             entrar | layout (com login) → painel, chamados (lazy) | 404
├── modelos.ts                Usuario, Chamado, PaginaChamados, ResumoPainel...
├── api/
│   ├── banco-falso.ts        o "servidor": login, permissões, filtros, paginação, validação
│   ├── backend-falso-interceptor.ts   responde /api/* (latência, instabilidade)
│   ├── dados-iniciais.ts     usuários de teste e chamados de exemplo
│   └── chamados-api.ts       as chamadas de escrita (HttpClient)
├── auth/
│   ├── sessao.ts             token + usuário (signals), entrar, sair, restaurar
│   ├── auth-interceptor.ts   Authorization: Bearer ...
│   ├── erro-interceptor.ts   retry em GET, 401 → login, aviso em 5xx
│   └── guards.ts             autenticadoGuard, visitanteGuard
├── layout/                   barra superior, menu do usuário, <router-outlet>
├── paginas/
│   ├── entrar/               login (Reactive Forms + Material)
│   ├── painel/               números por status, urgentes, SLA, recentes (httpResource)
│   └── nao-encontrada/
├── chamados/
│   ├── chamados.routes.ts    lista | novo (canDeactivate) | :id (resolver)
│   ├── lista/                mat-table + filtros, ordenação e paginação na URL
│   ├── novo/                 formulário com validação e erros da API
│   └── detalhe/              ficha, SLA, assumir/status (atendente), conversa
├── compartilhado/            pipes, selo de status, dialog de confirmação, SLA, tokens, providers
└── testes/utilitarios.ts     armazenamento em memória, relógio parado, latência zero
```

### O caminho de uma requisição

```
Componente ──http.get('/api/chamados')──▶ authInterceptor ──▶ erroInterceptor ──▶ backendFalsoInterceptor
                                          (põe o token)      (retry, 401, avisos)   (o "servidor" responde)
Componente ◀──────────────── resposta (ou erro) volta pelo mesmo caminho, ao contrário ◀──────────────┘
```

---

## Problemas encontrados ao testar (e como foram resolvidos)

- **O retry não funcionava:** o backend falso decidia a resposta (inclusive a falha simulada) na hora em que o interceptor era **chamado**, e não quando alguém **se inscrevia** no Observable. O `retry()` se reinscrevia e recebia sempre a mesma falha. Pior: um POST seria processado mesmo sem `subscribe`. A lógica passou para dentro do `timer(...).pipe(mergeMap(...))`, e um teste com `Math.random` controlado prova que a terceira tentativa chega ao "servidor".
- **O comentário recarregava a página:** o `<form (ngSubmit)>` tinha só um `[formControl]` dentro, sem `[formGroup]`. Sem a diretiva, o `(ngSubmit)` nunca dispara e o navegador faz um envio de verdade. Virou um `FormGroup` com `[formGroup]`.
- **Campo vermelho depois de enviar:** com Material, `form.reset()` limpa o valor, mas o formulário continua "enviado" e o campo vazio aparece com erro. A solução é o `resetForm()` da diretiva (`#diretiva="ngForm"`).
- **Bundle inicial de 755 kB:** o `--stats-json` mostrou que importar `MatPaginatorIntl` e `MAT_FORM_FIELD_DEFAULT_OPTIONS` no `app.config.ts` levava o paginador, o select e o `@angular/forms` para o primeiro carregamento, até na tela de login. Os providers foram para as rotas e para o componente de login, e o layout passou a ser carregado sob demanda: **502 kB**. Uns 10 kB disso são o backend falso, que não existiria num app real; por isso o aviso de orçamento do `angular.json` foi ajustado para 550 kB.
- **Lint:** a regra `no-unused-vars` reclamava de `const { senha, ...usuario } = dados` (tirar a senha e usar o resto). A opção `ignoreRestSiblings` foi ligada no `eslint.config.js`.

---

## Desafios para evoluir

1. **Anexos:** permitir anexar imagens a um chamado (`<input type="file">`, pré-visualização, limite de tamanho).
2. **Atribuir a outra pessoa:** um `mat-autocomplete` com os atendentes, e um filtro "Meus chamados" na lista.
3. **Atualização automática:** buscar a lista de novo a cada 30 segundos enquanto a aba estiver visível (`interval` + `document.visibilitychange`).
4. **Gráficos no painel:** chamados abertos por dia nos últimos 14 dias (ng2-charts ou ECharts), carregados com `@defer`.
5. **API de verdade:** troque o backend falso por uma API real (Spring Boot, Node ou as rotas de API do Next.js) com JWT assinado. Só o `app.config.ts` muda.
6. **Signal Forms:** migre o formulário de novo chamado para Signal Forms e compare o código com a versão em Reactive Forms.
