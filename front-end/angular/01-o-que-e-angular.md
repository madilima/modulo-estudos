# 1. O que é Angular, onde e por que é usado

## O que é

**Angular** é um **framework** do Google para construir aplicações web com TypeScript. A tela é dividida em **componentes**: classes com um template HTML e estilos próprios.

```ts
@Component({
  selector: 'app-saudacao',
  template: `<h1>Olá, {{ nome() }}!</h1>`,
})
export class Saudacao {
  readonly nome = input('Maria');
}
```

Diferente do React (uma biblioteca só de interface), o Angular já vem com **tudo o que um app grande precisa**: rotas, formulários, cliente HTTP, injeção de dependência, testes, internacionalização e uma ferramenta de linha de comando (o **Angular CLI**) que cria, roda, testa e publica o projeto.

**Resposta direta:** Angular é um framework completo e "opinativo": existe um jeito oficial de fazer quase tudo. Isso deixa projetos grandes e times grandes mais padronizados. O preço é uma curva de aprendizado maior no começo.

> ⚠️ **Angular não é AngularJS.** O AngularJS (versão 1.x, de 2010) era outro framework, em JavaScript, e chegou ao fim do suporte em 2021. Tudo que tiver `$scope`, `ng-controller` ou `angular.module` é AngularJS. Este material é sobre o Angular moderno (versão 22).

---

## O problema que o Angular resolve

Sem framework, você atualiza a tela "na mão", passo a passo (**imperativo**):

```js
let quantidade = 0
const botao = document.querySelector('#botao')
const contador = document.querySelector('#contador')

botao.addEventListener('click', () => {
  quantidade++
  contador.textContent = quantidade        // atualizar o texto
  botao.disabled = quantidade >= 10        // atualizar o botão
  // ...e lembrar de tudo o que depende de "quantidade"
})
```

Com Angular, você **declara** como a tela deve ficar, e o framework mantém tudo sincronizado:

```ts
@Component({
  selector: 'app-contador',
  template: `
    <p>{{ quantidade() }}</p>
    <button (click)="quantidade.set(quantidade() + 1)" [disabled]="quantidade() >= 10">+1</button>
    @if (quantidade() >= 10) {
      <p>Limite atingido!</p>
    }
  `,
})
export class Contador {
  readonly quantidade = signal(0);
}
```

E num sistema de verdade, com dezenas de telas, o Angular também organiza **o resto**: como as telas se ligam (rotas), como os dados chegam (HTTP), onde fica a regra de negócio (serviços) e como tudo se conecta (injeção de dependência).

---

## Como funciona por dentro (o básico)

```
  1. Algo muda um signal          2. O Angular sabe QUEM leu        3. Só esses templates são
     (clique, resposta da API)       aquele signal                     atualizados no DOM
  ┌──────────────────────────┐    ┌───────────────────────────┐    ┌──────────────────────────┐
  │ quantidade.set(1)        │ ─▶ │ o template do Contador    │ ─▶ │ o <p> muda de 0 para 1   │
  │                          │    │ leu quantidade()          │    │ (o resto fica igual)     │
  └──────────────────────────┘    └───────────────────────────┘    └──────────────────────────┘
```

- O **compilador** do Angular transforma cada template em instruções JavaScript que criam e atualizam o DOM (por isso o Angular não precisa de "Virtual DOM").
- **Signals** são valores "observáveis": quando um template lê `quantidade()`, o Angular anota a dependência. Quando o valor muda, só os componentes que o leram são marcados para atualizar.
- Esse processo de conferir o que mudou e atualizar a tela se chama **detecção de mudanças** (*change detection*).

**Resposta direta:** no Angular 22, a detecção de mudanças é guiada por **signals** e **eventos**. Os apps novos não usam mais o `zone.js` (são *zoneless*), e todo componente é **OnPush** por padrão. Na prática: valor que muda e aparece na tela deve ser um **signal** (capítulo 4 explica o porquê com um exemplo).

---

## Um pouco de história

| Ano | Marco |
|---|---|
| 2010 | **AngularJS** (1.x), em JavaScript, popular pelo "two-way binding" |
| 2016 | **Angular 2**: reescrito do zero em TypeScript, com componentes e o CLI |
| 2020 | Angular 9: novo motor de renderização **Ivy** (builds menores e mais rápidos) |
| 2022–2023 | Angular 14 a 17: componentes **standalone** (sem NgModule), **signals**, novo controle de fluxo (`@if`, `@for`), `@defer` e o site novo [angular.dev](https://angular.dev) |
| 2024 | Angular 18 e 19: `input()`, `output()` e `model()` estáveis, `linkedSignal`, `resource()` (experimental), standalone vira o padrão |
| 2025 | Angular 20 e 21: APIs de signals estáveis, **novo guia de estilo** (`app.ts` em vez de `app.component.ts`), apps **zoneless** por padrão, **Vitest** no lugar de Karma, Signal Forms experimental |
| 2026 | **Angular 22**: componentes **OnPush por padrão**, **Signal Forms estável**, `resource`/`httpResource` estáveis e o decorador `@Service()` |

O Angular lança **uma versão principal a cada 6 meses** (por volta de maio e novembro), cada uma com 18 meses de suporte. O comando `ng update` atualiza o projeto e roda migrações automáticas.

**Resposta direta:** se você encontrar tutoriais com `NgModule`, `*ngIf`, `*ngFor`, `@Input()` e `constructor(private http: HttpClient)`, é Angular **antigo** (ainda funciona e aparece muito em empresas). O [capítulo 10](10-coisas-uteis.md) tem uma tabela "antigo x moderno" para ler os dois.

---

## O ecossistema

| Peça | O que faz | Usado neste material |
|---|---|---|
| **@angular/core** | Componentes, signals, injeção de dependência | Tudo |
| **Angular CLI** (`ng`) | Cria, roda, gera código, testa, faz o build | Tudo |
| **@angular/router** | Rotas, guards, resolvers, lazy loading | Cap. 7 e Projeto 2 |
| **@angular/forms** | Signal Forms, Reactive Forms e template-driven | Cap. 8 e os dois projetos |
| **HttpClient** (`@angular/common/http`) | Requisições HTTP, interceptors, `httpResource` | Cap. 5 e Projeto 2 |
| **RxJS** | Observables (fluxos de eventos assíncronos) | Cap. 6 e Projeto 2 |
| **Angular CDK** | Peças sem visual: arrastar e soltar, overlay, acessibilidade | Projeto 1 |
| **Angular Material** | Componentes visuais prontos (Material Design 3) | Projeto 2 |
| **Vitest** | Testes (o padrão do CLI desde o Angular 21) | Cap. 9 e todos os projetos |
| **angular-eslint** | Linter com regras de Angular e de acessibilidade | Todos os projetos |
| **@angular/ssr** | Renderização no servidor e pré-renderização | Cap. 9 (visão geral) |
| NgRx, PrimeNG, Transloco... | Estado global, mais componentes, tradução | Citados no cap. 10 |

---

## Angular x React x Vue

| | **Angular** | **React** | **Vue** |
|---|---|---|---|
| Tipo | Framework completo | Biblioteca de UI | Framework progressivo |
| Mantido por | Google | Meta + comunidade | Comunidade (Evan You) |
| Linguagem | TypeScript (obrigatório na prática) | JavaScript ou TypeScript | JavaScript ou TypeScript |
| Templates | HTML com sintaxe própria (`@if`, `[prop]`, `(evento)`) | JSX | HTML com diretivas |
| Estado reativo | Signals | `useState`, hooks | `ref`, `reactive` |
| Rotas, formulários, HTTP | Já vêm no framework | Bibliotecas à parte | Bibliotecas oficiais |
| Injeção de dependência | Sim, nativa | Não (usa Context) | Simples (`provide/inject`) |
| Curva de aprendizado | Mais alta | Média | Mais baixa |
| Mercado no Brasil | Muito forte em **bancos, governo, seguradoras e grandes empresas** | O mais pedido no geral | Menor, mas presente |

> 💡 Se você já viu o [material de React](../react/README.md), muita coisa vai parecer familiar: componentes, props (aqui, `input()`), estado (aqui, `signal()`), estado derivado (aqui, `computed()`). A grande diferença é que o Angular traz a estrutura inteira pronta.

---

## Onde o Angular é usado

O próprio Google usa Angular em milhares de aplicações, como os consoles do Google Cloud e do Firebase. Fora dele, aparece principalmente em sistemas de empresas grandes, em especial nos setores financeiro e público. No Brasil, é muito comum em **bancos**, **seguradoras**, **órgãos públicos** e **sistemas internos de grandes empresas**, onde há muitos formulários, muitas telas e times grandes.

| Caso de uso | Exemplo |
|---|---|
| **Sistemas internos e backoffice** | Cadastros, aprovações, relatórios, helpdesk ([Projeto 2](../../projetos/prontos/angular-helpdesk/README.md)) |
| **Internet banking e seguros** | Telas com muitos formulários, validações e regras |
| **Painéis administrativos** | Dashboards, tabelas com filtros, paginação e permissões |
| **Ferramentas de produtividade** | Quadros, agendas, gestão de tarefas ([Projeto 1](../../projetos/prontos/angular-kanban/README.md)) |
| **Apps de celular** | Com Ionic ou Capacitor, reaproveitando o código web |

### Quando o Angular NÃO é a melhor escolha

- Um **site simples** ou uma landing page: HTML, CSS e um pouco de JavaScript resolvem.
- Um site de **conteúdo** que precisa ser achado no Google (blog, portal): dá para usar Angular com SSR, mas ferramentas como Astro ou Next.js são mais diretas.
- Um protótipo rápido de uma pessoa só, em que a estrutura completa do Angular pesa mais do que ajuda.

---

## Revisão

1. Angular é uma biblioteca ou um framework? O que isso muda na prática?
2. Qual a diferença entre Angular e AngularJS?
3. O que é a "detecção de mudanças"?
4. Por que, no Angular 22, valores que mudam na tela devem ser signals?
5. Cite três coisas que o Angular traz "de fábrica" e que no React viriam de bibliotecas à parte.

<details>
<summary>Ver respostas</summary>

1. Um framework completo. Ele já traz rotas, formulários, HTTP, injeção de dependência, testes e o CLI, e define um jeito padrão de organizar o projeto. Isso padroniza times grandes, mas exige aprender mais coisas no começo.
2. AngularJS é o framework antigo (1.x, JavaScript, de 2010), já sem suporte. Angular (2+) foi reescrito do zero em TypeScript em 2016 e é o que se usa hoje.
3. É o processo em que o Angular descobre o que mudou nos dados e atualiza só as partes certas do DOM.
4. Porque os apps são zoneless e os componentes são OnPush por padrão: o Angular só atualiza um componente quando um signal que ele lê muda (ou quando acontece um evento nele). Uma propriedade comum alterada "por fora" (num `setTimeout`, por exemplo) não avisa ninguém.
5. Rotas (`@angular/router`), formulários (`@angular/forms`), cliente HTTP (`HttpClient`), injeção de dependência, testes e o CLI.

</details>

---

➡️ Próximo: [2. Ambiente, CLI e TypeScript](02-ambiente-cli-typescript.md)
