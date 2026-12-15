# 9. Testes, qualidade e deploy

## Testes com Vitest

Desde o Angular 21, projetos novos usam o **Vitest** (no lugar do antigo Karma + Jasmine). Os testes ficam ao lado do código, em arquivos `.spec.ts`, e rodam num navegador simulado (jsdom).

```bash
npm test
```

| Comando | O que faz |
|---|---|
| `npm test` | Roda os testes; num terminal interativo, fica observando e roda de novo a cada mudança |
| `npx ng test --no-watch` | Roda uma vez e termina (o que um CI usa) |
| `npx ng test --coverage` | Mostra quanto do código os testes cobrem (antes, instale `npm i -D @vitest/coverage-v8`) |

Os testes usam `describe`, `it` e `expect` (globais, não precisa importar) e o objeto `vi` para dublês (*mocks*):

```ts
describe('CpfPipe', () => {
  const pipe = new CpfPipe();

  it('formata 11 dígitos', () => {
    expect(pipe.transform('12345678909')).toBe('123.456.789-09');
  });
});
```

### A filosofia

> Teste o que a **pessoa** vê e faz (textos, botões, mensagens), e as **regras de negócio** em funções puras. Evite testar detalhes internos (nomes de signals privados, classes CSS).

Tirar as regras dos componentes (para funções puras e serviços) é o que mais facilita testar. No [Projeto 1](../../projetos/prontos/angular-kanban/README.md), `moverTarefa`, `filtrarTarefas` e `colunaAceita` são funções puras testadas sem renderizar nada.

### TestBed: o "mini app" dos testes

Para testar algo que usa injeção de dependência ou um template, o `TestBed` monta um ambiente Angular:

```ts
describe('Carrinho', () => {
  it('soma a quantidade quando o mesmo produto entra de novo', () => {
    const carrinho = TestBed.inject(Carrinho); // um Carrinho novo a cada teste
    carrinho.adicionar({ id: 1, nome: 'Camiseta', preco: 50 });
    carrinho.adicionar({ id: 1, nome: 'Camiseta', preco: 50 });
    expect(carrinho.quantidade()).toBe(2);
    expect(carrinho.total()).toBe(100);
  });
});
```

### Testando um componente

```ts
it('soma e mostra o dobro', async () => {
  const fixture = TestBed.createComponent(Contador);
  const tela = fixture.nativeElement as HTMLElement;
  await fixture.whenStable();             // espera a primeira renderização

  tela.querySelector('button')!.click();
  await fixture.whenStable();             // espera o Angular atualizar a tela

  expect(tela.querySelector('.numero')?.textContent).toBe('1');
  expect(tela.textContent).toContain('Dobro: 2');
});
```

> 💡 Num app zoneless, depois de cada ação use `await fixture.whenStable()`: ele espera a atualização da tela, os efeitos e as requisições pendentes. Para rodar só a detecção de mudanças e os effects, sem esperar o resto, existe `TestBed.tick()`.

### Trocando dependências

O grande poder do TestBed: fornecer **versões de teste** do que o código injeta.

```ts
TestBed.configureTestingModule({
  providers: [
    { provide: ARMAZENAMENTO, useValue: armazenamentoEmMemoria },   // em vez do localStorage
    { provide: RELOGIO, useValue: () => new Date(2026, 9, 17) },     // "hoje" fixo
    { provide: Sessao, useValue: { logado: signal(true) } },         // um dublê simples
  ],
});
```

Por isso os projetos injetam até o `localStorage` e a data atual (com `InjectionToken`): o código de produção não muda, e os testes ficam previsíveis.

### Testando HTTP

```ts
TestBed.configureTestingModule({
  providers: [provideHttpClient(), provideHttpClientTesting()], // nada sai para a internet
});
const http = TestBed.inject(HttpTestingController);

// ...faz o componente/serviço disparar a requisição, e então:
const requisicao = http.expectOne('https://viacep.com.br/ws/01001000/json/');
expect(requisicao.request.method).toBe('GET');
requisicao.flush({ logradouro: 'Praça da Sé', ... }); // responde
await fixture.whenStable();

http.verify(); // falha se sobrou requisição sem resposta
```

Exemplo: [cap05-http-cep.spec.ts](exemplos/src/app/exemplos/cap05-http-cep.spec.ts)

### Testando rotas, guards e resolvers

```ts
TestBed.configureTestingModule({
  providers: [provideRouter([{ path: 'cap07-rotas', loadChildren: () => import('./rotas') }], withComponentInputBinding())],
});

const harness = await RouterTestingHarness.create();
await harness.navigateByUrl('/cap07-rotas/admin');
expect(TestBed.inject(Router).url).toBe('/cap07-rotas?aviso=entre-primeiro&voltarPara=%2Fcap07-rotas%2Fadmin');
```

Exemplo: [rotas.spec.ts](exemplos/src/app/exemplos/cap07-rotas/rotas.spec.ts)

### Harnesses do Angular Material

Clicar num `mat-select` "na mão" é chato (o painel de opções abre fora do componente). O Material traz **harnesses**: objetos que sabem usar cada componente.

```ts
const tela = TestbedHarnessEnvironment.loader(fixture);

await (await tela.getHarness(MatInputHarness.with({ selector: '[formcontrolname=titulo]' }))).setValue('Teclado falhando');
const categoria = await tela.getHarness(MatSelectHarness);
await categoria.open();
await categoria.clickOptions({ text: 'Hardware' });
await (await tela.getHarness(MatButtonHarness.with({ text: 'Abrir chamado' }))).click();
```

Os harnesses esperam o Angular estabilizar sozinhos depois de cada ação. Exemplo completo: [app.spec.ts do Projeto 2](../../projetos/prontos/angular-helpdesk/src/app/app.spec.ts)

### O que testar

| Tipo | Exemplos deste material |
|---|---|
| Funções puras (regras) | Validação de CPF, `moverTarefa`, cálculo de SLA, prazos |
| Pipes | `cpf`, `prazo`, `tempoRelativo` |
| Serviços | Store do quadro (adicionar, limite da coluna, desfazer), backend falso (permissões, paginação) |
| Componentes | Contador, formulários (erros aparecem? enviam?) |
| HTTP | Busca de CEP com respostas falsas, interceptors (token, retry, 401) |
| Fluxos inteiros | Login → lista; criar chamado; assumir e resolver |

### Testes que acharam bugs de verdade neste material

- O **resolver** do capítulo 7 chamava `inject()` depois de um `await` (erro `NG0203`): só aparecia ao abrir um curso inexistente.
- O **backend falso** do Projeto 2 decidia a resposta na hora de **montar** a requisição, não na hora da **inscrição**: o `retry()` repetia sempre a mesma falha. O teste do interceptor (com `Math.random` controlado) provou a correção.

---

## Qualidade: linter e acessibilidade

```bash
npx ng add angular-eslint
```

```bash
npm run lint
```

O `angular-eslint` traz regras de TypeScript, de Angular (ex.: prefira `inject()`, não use `@HostBinding`) e de **acessibilidade nos templates** (imagens com `alt`, `label` ligado ao campo, elementos clicáveis acessíveis pelo teclado).

### Checklist de acessibilidade

- Use o elemento certo: `<button>` para ações, `<a routerLink>` para navegação. Um `<div (click)>` não recebe foco nem funciona com Enter.
- Todo campo tem `<label>`. Botões só com ícone têm `aria-label`.
- O foco é visível (`:focus-visible`) e segue uma ordem lógica.
- Modais **prendem o foco** dentro deles e devolvem o foco ao fechar (`cdkTrapFocus` no Projeto 1; o `MatDialog` já faz isso).
- Mensagens que aparecem sozinhas usam `role="status"`, `role="alert"` ou `aria-live`.
- Cor não pode ser a única informação: o selo "Urgente" tem cor **e** texto.
- Arrastar e soltar precisa de uma alternativa pelo teclado (os botões ← → do Projeto 1).

---

## Organização de pastas

Para apps pequenos, uma pasta por tipo de coisa basta. Conforme cresce, organize **por funcionalidade** (*feature*):

```
src/app/
├── app.ts, app.config.ts, app.routes.ts
├── auth/                  sessão, guards, interceptors
├── chamados/              tudo de "chamados": rotas, páginas, serviços
│   ├── chamados.routes.ts
│   ├── lista/
│   ├── novo/
│   └── detalhe/
├── compartilhado/         pipes, componentes e utilitários usados em vários lugares
└── modelos.ts             interfaces e tipos
```

---

## Boas práticas

- Componentes pequenos, com uma responsabilidade. Regras de negócio em serviços e funções puras.
- `signal` para estado, `computed` para derivados, `effect` só para o mundo externo.
- `input()`, `output()`, `model()` e `inject()` em vez dos decoradores e do construtor.
- `@if`/`@for` com `track` em vez de `*ngIf`/`*ngFor`.
- Importe só o que o template usa (nada de `CommonModule` inteiro).
- Lazy loading por área do app; `@defer` para partes pesadas da tela.
- Tipos em tudo; `any` só em último caso (prefira `unknown`).

---

## Build e deploy

```bash
npm run build
```

O resultado vai para `dist/<nome-do-projeto>/browser/`: HTML, JS e CSS estáticos, que qualquer servidor de arquivos consegue servir (Vercel, Netlify, Firebase Hosting, GitHub Pages, Nginx, um bucket S3...).

### Orçamentos (*budgets*)

O `angular.json` define limites de tamanho. O padrão avisa quando o JavaScript inicial passa de 500 kB. Para descobrir o que está pesando:

```bash
npx ng build --stats-json
```

O arquivo `dist/<projeto>/browser-stats.json` mostra quanto cada pacote contribui. Foi assim que o Projeto 2 descobriu que importar `MatPaginatorIntl` no `app.config.ts` trazia o paginador, o select e o `@angular/forms` inteiros para o primeiro carregamento.

### ⚠️ A pegadinha das SPAs com rotas

Se a pessoa abrir `https://meuapp.com/chamados/3` direto (ou der F5), o servidor procura um arquivo `chamados/3` que não existe e responde **404**. O servidor precisa devolver o `index.html` para qualquer rota:

```
# Netlify: src/_redirects (e incluir o arquivo nos "assets" do angular.json)
/*  /index.html  200
```

```json
// Vercel: vercel.json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

Firebase Hosting pergunta isso no `firebase init` ("Configure as a single-page app? Yes").

### Configuração por ambiente

Para URLs de API diferentes em desenvolvimento e produção:

```bash
npx ng generate environments
```

Isso cria `src/environments/environment.ts` e `environment.development.ts`, e o build troca um pelo outro conforme a configuração. Lembre: **nada que vai para o navegador é secreto**. Chaves privadas ficam no servidor.

### SSR e pré-renderização

```bash
npx ng add @angular/ssr
```

Com **SSR**, o servidor (Node) entrega o HTML já montado: melhor para SEO e para a primeira exibição. Com **pré-renderização** (SSG), as páginas são geradas no build. A **hidratação** "liga" o Angular a esse HTML sem redesenhar tudo, e a hidratação incremental deixa partes da página (`@defer (hydrate on viewport)`) para depois. Para sistemas internos atrás de login, como os dois projetos deste material, SSR raramente compensa.

---

## Exercícios

1. Por que injetar o `localStorage` com um `InjectionToken` em vez de usá-lo direto?
2. Escreva um teste para o `IniciaisPipe` com o nome "Ana".
3. O que `http.verify()` garante no fim de um teste de HTTP?
4. Por que um app Angular publicado pode dar 404 ao recarregar uma rota? Como resolver?
5. No Projeto 1, escreva um teste que confira que "Limpar concluídas" não faz nada se a pessoa cancelar a confirmação.

<details>
<summary>Ver respostas</summary>

1. Para os testes trocarem por uma versão em memória (rápida, previsível e que não "suja" o navegador). O código de produção continua igual.
2. ```ts
   it('com um nome só, usa uma letra', () => {
     expect(new IniciaisPipe().transform('Ana')).toBe('A');
   });
   ```
3. Que não sobrou nenhuma requisição esperando resposta, ou seja, que o código não fez chamadas a mais (ou a URLs erradas) sem você perceber.
4. Porque o servidor procura um arquivo com aquele caminho e não encontra. É preciso configurá-lo para devolver o `index.html` em qualquer rota (redirect/rewrite da Netlify, Vercel, Firebase...), e o Router do Angular cuida do resto.
5. ```ts
   it('não limpa se a pessoa cancelar', async () => {
     const { tela, botao, atualizar, titulos } = await montar();
     vi.spyOn(window, 'confirm').mockReturnValue(false);
     botao(tela, 'Limpar concluídas').click();
     await atualizar();
     expect(titulos('Feito').length).toBe(1);
   });
   ```

</details>

---

⬅️ Anterior: [8. Formulários](08-formularios.md) · ➡️ Próximo: [10. Coisas úteis](10-coisas-uteis.md)
