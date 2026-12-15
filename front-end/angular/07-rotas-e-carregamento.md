# 7. Rotas e carregamento sob demanda

## Rotas: várias "páginas" num app só

Um app Angular é uma **SPA** (*single-page application*): o navegador carrega um `index.html` só, e o **Router** troca o componente mostrado conforme a URL, sem recarregar a página.

```ts
// app.routes.ts
export const routes: Routes = [
  { path: '', component: Inicio, title: 'Início' },
  { path: 'produtos', component: ListaProdutos, title: 'Produtos' },
  { path: 'produtos/:id', component: DetalheProduto },   // :id = parâmetro
  { path: '**', component: NaoEncontrada },               // qualquer outra URL (404)
];
```

```ts
// app.config.ts
provideRouter(routes, withComponentInputBinding()),
```

```html
<!-- app.html -->
<nav>
  <a routerLink="/" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">Início</a>
  <a routerLink="/produtos" routerLinkActive="ativo" ariaCurrentWhenActive="page">Produtos</a>
</nav>
<router-outlet />   <!-- o componente da rota atual aparece aqui -->
```

| Peça | Para quê |
|---|---|
| `routerLink` | Link interno (não recarrega a página). Aceita texto ou array: `[routerLink]="['/produtos', p.id]"` |
| `routerLinkActive` | Coloca uma classe no link da rota atual |
| `ariaCurrentWhenActive="page"` | Acessibilidade: o leitor de tela anuncia "página atual" |
| `<router-outlet />` | Onde o componente da rota aparece |
| `title` | O título da aba do navegador |

> ⚠️ A ordem das rotas importa: o Router usa a **primeira** que combinar. Rotas fixas (`produtos/novo`) vêm **antes** das com parâmetro (`produtos/:id`), e a `**` sempre por último.

---

## Parâmetros e query params como `input()`

Com `withComponentInputBinding()`, tudo que vem da URL chega no componente como `input()`:

```ts
// rota: produtos/:id     URL: /produtos/42?aba=avaliacoes
export class DetalheProduto {
  readonly id = input.required<string>();     // parâmetro da rota: '42'
  readonly aba = input<string>();             // query param: 'avaliacoes'
}
```

> 💡 Valores da URL são sempre **texto**. Para número, use `transform`: `readonly pagina = input(1, { transform: (v: unknown) => numberAttribute(v, 1) })`.

### Navegando pelo código

```ts
private readonly router = inject(Router);

this.router.navigate(['/produtos', produto.id]);              // /produtos/42
this.router.navigate([], { queryParams: { pagina: 2 }, queryParamsHandling: 'merge' });
this.router.navigateByUrl('/painel');
```

### A URL como estado

Filtros, página atual, ordenação e busca devem morar **na URL** (`?status=aberto&pagina=2`): a pessoa pode recarregar, voltar, favoritar e mandar o link. Na [lista de chamados do Projeto 2](../../projetos/prontos/angular-helpdesk/src/app/chamados/lista/lista-chamados.ts), os query params viram `input()`, e um `httpResource` usa esses inputs: mudou a URL, a lista é buscada de novo sozinha.

---

## Rotas filhas e layouts

```ts
{
  path: 'cursos',
  component: LayoutCursos,       // tem um menu e um <router-outlet /> próprio
  children: [
    { path: '', component: ListaCursos },          // /cursos
    { path: ':slug', component: DetalheCurso },    // /cursos/angular
  ],
}
```

O `LayoutCursos` fica fixo, e as filhas aparecem no `<router-outlet />` **dele**. É o jeito de ter um cabeçalho ou menu lateral numa área do app.

Links relativos: dentro de uma rota filha, `routerLink="angular"` vai para `/cursos/angular` e `routerLink=".."` sobe um nível.

---

## Carregamento sob demanda (lazy loading)

Em vez de mandar o app inteiro no primeiro acesso, cada área é baixada **só quando alguém abre a rota**:

```ts
{ path: 'admin', loadComponent: () => import('./admin/painel') },        // um componente
{ path: 'chamados', loadChildren: () => import('./chamados/chamados.routes') }, // um conjunto de rotas
```

O `import()` dinâmico faz o build gerar um **arquivo .js separado** para aquela parte. Se o arquivo tiver `export default`, não é preciso o `.then((m) => m.Algo)`.

Rode `npm run build` no app de exemplos: cada exemplo aparece como um "Lazy chunk".

> 💡 O primeiro carregamento fica menor e mais rápido. No [Projeto 2](../../projetos/prontos/angular-helpdesk/README.md), carregar o layout sob demanda e mover alguns providers para as rotas reduziu o bundle inicial de 755 kB para 502 kB.

---

## Guards: quem pode entrar (e sair)

Um **guard** é uma função que decide se a navegação continua:

```ts
export const autenticadoGuard: CanActivateFn = (_rota, estado) => {
  if (inject(Sessao).logado()) return true;
  // false bloqueia; um UrlTree REDIRECIONA
  return inject(Router).createUrlTree(['/entrar'], { queryParams: { voltarPara: estado.url } });
};
```

```ts
{ path: 'admin', canActivate: [autenticadoGuard], loadComponent: () => import('./admin/painel') }
```

| Guard | Pergunta | Exemplo |
|---|---|---|
| `canActivate` | Pode abrir esta rota? | Exigir login |
| `canActivateChild` | Pode abrir as filhas? | Proteger uma área inteira a cada navegação interna |
| `canDeactivate` | Pode **sair** desta rota? | "Você tem alterações não salvas" |
| `canMatch` | Esta rota deve ser considerada? | Mostrar telas diferentes para papéis diferentes no mesmo caminho |

```ts
// canDeactivate: o componente decide (pode devolver true/false ou um Observable)
export const alteracoesNaoSalvasGuard: CanDeactivateFn<{ podeSair(): boolean | Observable<boolean> }> =
  (componente) => componente.podeSair();
```

> ⚠️ Guard no front-end é **conforto, não segurança**: qualquer pessoa pode mudar o JavaScript no navegador. Quem garante a permissão é o **servidor**. No Projeto 2, o backend falso recusa com `403` o cliente que tenta ver o chamado de outra pessoa, mesmo que a tela deixe.

---

## Resolvers: buscar antes de abrir

Um **resolver** busca os dados **antes** de a rota abrir. O resultado chega no componente como `input()`:

```ts
export const cursoResolver: ResolveFn<Curso> = async (rota) => {
  // ⚠️ inject() ANTES do primeiro await
  const catalogo = inject(CatalogoCursos);
  const router = inject(Router);

  const curso = await catalogo.buscar(rota.paramMap.get('slug') ?? '');
  if (curso) return curso;
  return new RedirectCommand(router.parseUrl('/cursos/nao-encontrado')); // não existe: redireciona
};
```

```ts
{ path: ':slug', component: DetalheCurso, resolve: { curso: cursoResolver } }

export class DetalheCurso {
  readonly curso = input.required<Curso>(); // o nome é a chave do "resolve"
}
```

| Resolver | `httpResource` no componente |
|---|---|
| A tela só abre com os dados prontos | A tela abre na hora e mostra "carregando" |
| Bom quando a tela não faz sentido sem os dados (detalhe de um item) | Bom para listas, filtros e partes secundárias |
| Erro pode redirecionar antes de abrir | Erro aparece dentro da tela |

> 💡 O Angular 22.2 trouxe, em *developer preview*, a opção `resources` na própria rota (resources declarados na rota, com `nonBlocking()` para não esperar). Vale acompanhar; por enquanto, resolvers e `httpResource` são o caminho estável.

---

## Títulos e providers por rota

```ts
{ path: ':id', component: DetalheChamado, title: (rota) => `Chamado #${rota.paramMap.get('id')}` }
```

Com uma `TitleStrategy` própria, dá para padronizar todos os títulos ("Chamados · Helpdesk"), como no [titulo-strategy.ts do Projeto 2](../../projetos/prontos/angular-helpdesk/src/app/compartilhado/titulo-strategy.ts).

Rotas também aceitam `providers`: valem para a rota e as filhas, e só são carregados junto com elas.

```ts
{ path: '', providers: [{ provide: MatPaginatorIntl, useClass: PaginadorPt }], children: [...] }
```

Exemplo com rotas filhas, query params, guard, resolver e lazy loading: [cap07-rotas/](exemplos/src/app/exemplos/cap07-rotas/rotas.ts)

---

## `@defer`: carregar um pedaço da tela depois

O `@defer` faz o mesmo que o lazy loading, mas para **um pedaço de um template**: o código dos componentes de dentro só é baixado quando a condição acontece.

```html
@defer (on viewport) {
  <app-grafico-vendas />
} @placeholder {
  <p>O gráfico aparece quando você rolar até aqui.</p>
} @loading (minimum 500ms) {
  <p>Carregando o gráfico...</p>
} @error {
  <p>Não foi possível carregar.</p>
}
```

| Gatilho | Carrega quando |
|---|---|
| `on idle` (padrão) | O navegador fica ocioso |
| `on viewport` | O placeholder aparece na tela |
| `on interaction` | A pessoa clica ou digita no placeholder |
| `on hover` | O mouse passa por cima |
| `on timer(2s)` | Depois de um tempo |
| `when condicao()` | Uma expressão fica verdadeira |
| `prefetch on idle` | Baixa antes, mostra só no gatilho principal |

Exemplo com três gatilhos: [cap07-defer.ts](exemplos/src/app/exemplos/cap07-defer.ts)

> ⚠️ Para o código ser separado de verdade, o componente usado dentro do `@defer` não pode ser usado fora dele no mesmo template.

---

## Exercícios

1. Por que `{ path: 'produtos/:id' }` antes de `{ path: 'produtos/novo' }` é um problema?
2. Escreva uma rota `perfil` carregada sob demanda e protegida por `autenticadoGuard`.
3. Numa lista, como guardar a página atual na URL e lê-la no componente?
4. Qual a diferença entre um guard devolver `false` e devolver um `UrlTree`?
5. Use `@defer` para carregar um componente `app-comentarios` só quando a pessoa clicar em "Ver comentários".

<details>
<summary>Ver respostas</summary>

1. O Router usa a primeira rota que combina: `/produtos/novo` cairia em `produtos/:id` com `id = 'novo'`. As rotas fixas devem vir antes.
2. ```ts
   { path: 'perfil', canActivate: [autenticadoGuard], loadComponent: () => import('./perfil/perfil') }
   ```
3. Mudar a URL com `this.router.navigate([], { queryParams: { pagina: 2 }, queryParamsHandling: 'merge' })` e ler com `readonly pagina = input(1, { transform: (v: unknown) => numberAttribute(v, 1) })` (com `withComponentInputBinding()` ligado).
4. `false` só cancela a navegação (a pessoa fica onde estava). `UrlTree` cancela e **redireciona** para outra rota, como mandar para o login.
5. ```html
   @defer (on interaction) {
     <app-comentarios />
   } @placeholder {
     <button type="button">Ver comentários</button>
   } @loading {
     <p>Carregando...</p>
   }
   ```

</details>

---

⬅️ Anterior: [6. RxJS, pipes e diretivas](06-rxjs-pipes-diretivas.md) · ➡️ Próximo: [8. Formulários](08-formularios.md)
