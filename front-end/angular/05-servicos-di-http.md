# 5. Serviços, injeção de dependência e HTTP

## Serviços

Um **serviço** é uma classe para o que **não é tela**: regras de negócio, estado compartilhado, chamadas à API, acesso ao `localStorage`. Os componentes ficam só com a parte visual.

```ts
import { Service, signal, computed } from '@angular/core';

@Service()
export class Carrinho {
  private readonly _itens = signal<Item[]>([]);
  readonly itens = this._itens.asReadonly();
  readonly quantidade = computed(() => this._itens().length);

  adicionar(item: Item) {
    this._itens.update((lista) => [...lista, item]);
  }
}
```

O decorador **`@Service()`** (novo no Angular 22) faz duas coisas: torna a classe injetável e cria **uma única instância para o app inteiro**, criada só na primeira vez que alguém pedir.

> 💡 Em código existente você vai ver `@Injectable({ providedIn: 'root' })`, que faz a mesma coisa e continua valendo. A migração `ng generate @angular/core:service` troca um pelo outro onde é possível.

---

## Injeção de dependência (DI)

Em vez de cada classe criar o que precisa (`new Carrinho()`), ela **pede** ao Angular com `inject()`:

```ts
export class Vitrine {
  private readonly carrinho = inject(Carrinho);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
}
```

Vantagens:

- **Compartilhar**: todos os componentes que pedem `Carrinho` recebem a mesma instância.
- **Trocar**: nos testes, você entrega uma versão falsa (um armazenamento em memória, um relógio parado) sem mudar o código.
- **Não se preocupar com a ordem de criação**: o Angular cria o que for preciso, quando for preciso.

> ⚠️ `inject()` só funciona durante a **criação** da classe (no inicializador de um campo ou no `constructor`) e dentro de funções que o Angular chama "num contexto de injeção" (guards, resolvers, interceptors). Depois de um `await`, já não funciona: o erro é o `NG0203`. Foi exatamente o bug encontrado ao testar o [resolver do capítulo 7](exemplos/src/app/exemplos/cap07-rotas/curso-resolver.ts).

> 💡 O jeito antigo era pelo construtor: `constructor(private http: HttpClient) {}`. Funciona, mas o padrão atual é `inject()`. A migração `ng generate @angular/core:inject` converte.

### Onde a instância vive (a hierarquia de injetores)

| Onde é fornecido | Quantas instâncias | Exemplo |
|---|---|---|
| `@Service()` / `providedIn: 'root'` | Uma para o app todo | Carrinho, sessão do usuário, API |
| `providers` no `app.config.ts` | Uma para o app todo | Configurações (`LOCALE_ID`), troca de implementações |
| `providers` numa **rota** | Uma para aquela rota e as filhas | Configuração de uma área do app (Projeto 2) |
| `providers` num **componente** | Uma **por componente** criado | Estado de cada painel, de cada formulário |

```ts
@Service({ autoProvided: false })   // não existe "para o app todo"
export class ContadorLocal {
  readonly valor = signal(0);
}

@Component({
  selector: 'app-painel',
  providers: [ContadorLocal],       // cada <app-painel> ganha o seu
  template: `...`,
})
export class Painel {
  protected readonly contador = inject(ContadorLocal);
}
```

Exemplo com um serviço compartilhado e instâncias separadas: [cap05-servicos.ts](exemplos/src/app/exemplos/cap05-servicos.ts) e [carrinho.ts](exemplos/src/app/exemplos/carrinho.ts)

### `InjectionToken`: injetando algo que não é classe

```ts
export const CONFIG_LOJA = new InjectionToken<{ freteGratisAcima: number }>('CONFIG_LOJA', {
  factory: () => ({ freteGratisAcima: 200 }), // valor padrão
});

// em qualquer lugar:
private readonly config = inject(CONFIG_LOJA);

// trocando o valor (no app.config.ts ou num teste):
providers: [{ provide: CONFIG_LOJA, useValue: { freteGratisAcima: 150 } }]
```

Os dois projetos usam tokens para o `localStorage` e para "que horas são": em produção, os reais; nos testes, um `Map` em memória e uma data fixa.

| Forma | Significado |
|---|---|
| `{ provide: X, useValue: valor }` | Use este valor pronto |
| `{ provide: X, useClass: OutraClasse }` | Crie esta outra classe no lugar |
| `{ provide: X, useFactory: () => ... }` | Rode esta função para criar |
| `{ provide: X, useExisting: Y }` | Use a mesma instância de Y |

---

## HTTP

O `HttpClient` já vem disponível no Angular 22 (não precisa de configuração para o uso básico). Ele usa a API `fetch` do navegador.

### `HttpClient`: quando você quer chamar

```ts
export class ChamadosApi {
  private readonly http = inject(HttpClient);

  listar() {
    return this.http.get<Chamado[]>('/api/chamados');
  }

  criar(dados: NovoChamado) {
    return this.http.post<Chamado>('/api/chamados', dados);
  }

  buscarComFiltro(status: string, pagina: number) {
    return this.http.get<Pagina>('/api/chamados', { params: { status, pagina } });
  }
}
```

Os métodos devolvem um **Observable** (cap. 6). Nada é enviado até alguém chamar `subscribe()`:

```ts
this.api.criar(dados).subscribe({
  next: (chamado) => this.router.navigate(['/chamados', chamado.id]),
  error: (erro: HttpErrorResponse) => this.mensagem.set(erro.error?.mensagem ?? 'Falhou'),
});
```

- O tipo entre `< >` é o que você **espera** receber. O Angular não confere: se a API mandar outra coisa, o erro aparece depois.
- Status 4xx e 5xx viram **erro** (caem no `error`), com o corpo da resposta em `erro.error`.

### `httpResource`: quando os dados "seguem" um signal

Para **ler** dados que dependem de signals (o CEP digitado, a página atual, um filtro), o `httpResource` refaz a requisição sozinho quando os signals mudam:

```ts
protected readonly cep = signal('');
protected readonly endereco = httpResource<Endereco>(() => {
  const cep = this.cep().replace(/\D/g, '');
  return cep.length === 8 ? `https://viacep.com.br/ws/${cep}/json/` : undefined; // undefined = não buscar
});
```

```html
@if (endereco.isLoading()) {
  <p>Buscando...</p>
} @else if (endereco.error()) {
  <p>Falha na requisição.</p>
} @else if (endereco.hasValue()) {
  <p>{{ endereco.value().logradouro }}</p>
}
```

| Do resource | O que é |
|---|---|
| `value()` | O dado (ou `undefined` enquanto não chegou) |
| `hasValue()` | Já tem dado? (no `@if`, deixa o `value()` sem `undefined`) |
| `isLoading()` | Está buscando? |
| `error()` | O erro, se falhou |
| `status()` | `'idle'`, `'loading'`, `'reloading'`, `'resolved'`, `'error'`... |
| `reload()` | Buscar de novo |

Se uma requisição ainda está em andamento quando o signal muda, a antiga é **cancelada**: não existe o problema de uma resposta velha chegar por último e sobrescrever a nova.

Também existe o `resource()`, para qualquer função assíncrona (não só HTTP):

```ts
protected readonly perfil = resource({
  params: () => ({ id: this.id() }),
  loader: async ({ params, abortSignal }) => {
    const resposta = await fetch(`/api/perfis/${params.id}`, { signal: abortSignal });
    return (await resposta.json()) as Perfil;
  },
});
```

| Use | Quando |
|---|---|
| `httpResource` | **Ler** dados que dependem de signals (listas, detalhes, buscas) |
| `HttpClient` + `subscribe` | **Escrever** (POST, PUT, PATCH, DELETE) ou chamar num momento exato (clique, envio) |

Exemplo com os dois jeitos usando a API ViaCEP: [cap05-http-cep.ts](exemplos/src/app/exemplos/cap05-http-cep.ts)

### Interceptors

Um **interceptor** é uma função por onde passa **toda** requisição e resposta do `HttpClient`. Serve para o que se repetiria em todo lugar:

```ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Sessao).token();
  if (!token) return next(req);
  // a requisição é imutável: clone() cria uma cópia alterada
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
```

```ts
// app.config.ts
provideHttpClient(withInterceptors([authInterceptor, erroInterceptor]));
```

| Uso comum | Exemplo neste material |
|---|---|
| Colocar o token de login | [auth-interceptor.ts](../../projetos/prontos/angular-helpdesk/src/app/auth/auth-interceptor.ts) |
| Tratar erros num lugar só (401, 500) e repetir falhas | [erro-interceptor.ts](../../projetos/prontos/angular-helpdesk/src/app/auth/erro-interceptor.ts) |
| Registrar tempo e status das requisições | [cap05-registro-interceptor.ts](exemplos/src/app/exemplos/cap05-registro-interceptor.ts) |
| Simular uma API inteira (backend falso) | [backend-falso-interceptor.ts](../../projetos/prontos/angular-helpdesk/src/app/api/backend-falso-interceptor.ts) |

A **ordem** do array importa: a requisição passa pelos interceptors na ordem em que aparecem, e a resposta volta no caminho inverso.

### Rodar algo antes do app abrir

```ts
// app.config.ts: se havia um token salvo, descobre quem é o usuário antes da primeira tela
provideAppInitializer(() => inject(Sessao).restaurar()),
```

Se a função devolver uma Promise (ou um Observable), o Angular espera ela terminar antes de mostrar a primeira rota.

---

## Exercícios

1. Qual a diferença entre `@Service()` e colocar a classe nos `providers` de um componente?
2. Por que este resolver quebra? Como corrigir?
   ```ts
   export const perfilResolver: ResolveFn<Perfil> = async () => {
     await esperar(100);
     return inject(PerfilApi).buscar();
   };
   ```
3. Crie um serviço `Tema` com um signal `escuro` e um método `alternar()`, e use em dois componentes diferentes.
4. Usando `httpResource`, mostre a lista de usuários de `https://jsonplaceholder.typicode.com/users` com "Carregando..." e uma mensagem de erro.
5. Escreva um interceptor que acrescente o cabeçalho `Accept-Language: pt-BR` em todas as requisições.

<details>
<summary>Ver respostas</summary>

1. `@Service()` cria **uma** instância para o app inteiro. Nos `providers` de um componente (com `autoProvided: false` ou `@Injectable()`), cada componente criado ganha a **sua** instância, que some quando o componente é destruído.
2. `inject()` foi chamado depois do `await`, fora do contexto de injeção (erro `NG0203`). Correção: injetar antes.
   ```ts
   export const perfilResolver: ResolveFn<Perfil> = async () => {
     const api = inject(PerfilApi);
     await esperar(100);
     return api.buscar();
   };
   ```
3. ```ts
   @Service()
   export class Tema {
     readonly escuro = signal(false);
     alternar() {
       this.escuro.update((e) => !e);
     }
   }
   // nos componentes:
   protected readonly tema = inject(Tema);
   // template: <button (click)="tema.alternar()">{{ tema.escuro() ? '🌙' : '☀️' }}</button>
   ```
4. ```ts
   protected readonly usuarios = httpResource<{ id: number; name: string }[]>(
     () => 'https://jsonplaceholder.typicode.com/users',
   );
   ```
   ```html
   @if (usuarios.isLoading()) {
     <p>Carregando...</p>
   } @else if (usuarios.error()) {
     <p>Não foi possível carregar.</p>
   } @else if (usuarios.hasValue()) {
     <ul>
       @for (u of usuarios.value(); track u.id) {
         <li>{{ u.name }}</li>
       }
     </ul>
   }
   ```
5. ```ts
   export const idiomaInterceptor: HttpInterceptorFn = (req, next) =>
     next(req.clone({ setHeaders: { 'Accept-Language': 'pt-BR' } }));
   // app.config.ts: provideHttpClient(withInterceptors([idiomaInterceptor]))
   ```

</details>

---

⬅️ Anterior: [4. Signals e estado](04-signals-e-estado.md) · ➡️ Próximo: [6. RxJS, pipes e diretivas](06-rxjs-pipes-diretivas.md)
