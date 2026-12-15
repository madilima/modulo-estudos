# 2. Ambiente, CLI e o mínimo de TypeScript

## O que você precisa saber antes

Angular é escrito em **TypeScript** (JavaScript com tipos). Se você já sabe JavaScript, vai precisar principalmente de:

| Assunto | Exemplo |
|---|---|
| `const`/`let`, arrow functions | `const dobro = (n: number) => n * 2` |
| Desestruturação e spread | `const { nome, ...resto } = usuario`, `[...lista, novo]` |
| `map`, `filter`, `find`, `reduce` | `itens.filter((i) => i.ativo)` |
| Promises e `async`/`await` | `const dados = await resposta.json()` |
| Módulos (`import`/`export`) | `import { Component } from '@angular/core'` |
| **Classes** | Todo componente e serviço é uma classe |

---

## Instalando e criando um projeto

Pré-requisito: **Node.js 22 ou mais novo**.

```bash
node -v
```

O jeito mais simples é usar o CLI sem instalar nada globalmente, com `npx`:

```bash
npx @angular/cli@latest new meu-app
```

O CLI faz algumas perguntas (estilo: CSS, SCSS ou Tailwind; se quer SSR; se quer arquivos de configuração para ferramentas de IA). Para responder tudo de uma vez:

```bash
npx @angular/cli@latest new meu-app --style=css --ssr=false --ai-config=none
```

Depois:

```bash
cd meu-app
```

```bash
npm start
```

O app abre em `http://localhost:4200`, com **recarregamento automático** a cada arquivo salvo.

> 💡 Se for usar muito, instale o CLI globalmente com `npm install -g @angular/cli` e troque `npx @angular/cli` por `ng`. Dentro de um projeto, `npx ng ...` usa a versão do próprio projeto.

### Estrutura do projeto

```
meu-app/
├── angular.json          configuração do CLI (build, serve, test, lint)
├── package.json          dependências e scripts (start, build, test)
├── tsconfig.json         configuração do TypeScript (modo estrito ligado)
├── public/               arquivos copiados como estão (favicon, imagens)
└── src/
    ├── index.html        a única página HTML (tem a tag <app-root>)
    ├── main.ts           ponto de entrada: "liga" o app
    ├── styles.css        estilos globais
    └── app/
        ├── app.ts        o componente raiz (classe + metadados)
        ├── app.html      o template do componente raiz
        ├── app.css       estilos só do componente raiz
        ├── app.config.ts os "providers" do app (rotas, HTTP, idioma...)
        ├── app.routes.ts a lista de rotas
        └── app.spec.ts   teste do componente raiz
```

### Como o app "liga"

```ts
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
```

```ts
// src/app/app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(), // mostra no console erros não tratados
    provideRouter(routes),                 // liga as rotas
  ],
};
```

O `bootstrapApplication` procura no `index.html` o elemento com o `selector` do componente raiz (`<app-root>`) e desenha o app dentro dele.

---

## O CLI no dia a dia

| Comando | O que faz |
|---|---|
| `ng serve` (ou `npm start`) | Servidor de desenvolvimento com recarregamento automático |
| `ng build` | Build de produção em `dist/<projeto>/browser/` |
| `ng test` | Roda os testes (Vitest) |
| `ng lint` | Roda o linter (depois de `ng add angular-eslint`) |
| `ng generate component nome` | Cria um componente (também: `ng g c nome`) |
| `ng generate service nome` | Cria um serviço |
| `ng generate pipe`, `directive`, `guard`, `interceptor`, `resolver` | Criam as outras peças |
| `ng add pacote` | Instala **e configura** uma biblioteca (Material, ESLint, SSR...) |
| `ng update` | Atualiza o Angular e roda as migrações automáticas |

### Convenção de nomes (guia de estilo atual)

Desde o Angular 20, o CLI **não coloca mais o tipo no nome do arquivo** dos componentes e serviços:

| Comando | Cria | Classe |
|---|---|---|
| `ng g c pecas/cartao` | `pecas/cartao/cartao.ts`, `.html`, `.css`, `.spec.ts` | `Cartao` |
| `ng g s carrinho` | `carrinho.ts` | `Carrinho` (com `@Service()`) |
| `ng g pipe cpf` | `cpf-pipe.ts` | `CpfPipe` |
| `ng g directive destaque` | `destaque.ts` | `Destaque` |
| `ng g guard auth` | `auth-guard.ts` | `authGuard` (uma função) |
| `ng g interceptor auth` | `auth-interceptor.ts` | `authInterceptor` (uma função) |

> ⚠️ Em projetos antigos (e em muitos tutoriais) você vai ver `cartao.component.ts` com `CartaoComponent` e `carrinho.service.ts` com `CarrinhoService`. É o guia de estilo de 2016. Os dois funcionam; o CLI aceita `--file-name-style-guide=2016` para manter o padrão antigo num projeto existente.

---

## O mínimo de TypeScript para Angular

### Tipos, interfaces e uniões

```ts
let total: number = 0;
const nomes: string[] = ['Ana', 'Bruno'];

interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao?: string; // ? = opcional
}

type Status = 'aberto' | 'fechado'; // só aceita esses dois textos
```

### Classes

Componentes, serviços, pipes e diretivas são **classes**:

```ts
export class Contador {
  // protected: o template enxerga, mas outras classes não
  // readonly: a propriedade não pode ser trocada (o signal dentro dela pode mudar)
  protected readonly valor = signal(0);

  // private: só esta classe usa
  private readonly passo = 1;

  protected somar() {
    this.valor.update((v) => v + this.passo);
  }
}
```

| Modificador | Quem enxerga | Uso típico no Angular |
|---|---|---|
| `public` (padrão) | Todo mundo | `input()`, `output()`, métodos públicos de serviços |
| `protected` | A classe, as filhas **e o template** | O que só o template usa |
| `private` | Só a classe | Serviços injetados e detalhes internos |
| `readonly` | — | Quase tudo: signals, serviços injetados, constantes |

### Decoradores

Um **decorador** (`@Algo(...)`) é uma função que anexa informações a uma classe. É assim que o Angular sabe que uma classe é um componente:

```ts
@Component({
  selector: 'app-ola',       // a tag: <app-ola />
  imports: [DatePipe],       // o que o template usa de outros arquivos
  template: `<p>Hoje é {{ hoje | date }}</p>`,
  styles: `p { color: navy; }`,
})
export class Ola {
  protected readonly hoje = new Date();
}
```

### Genéricos

Você vai ver tipos entre `< >` o tempo todo:

```ts
const nome = signal<string>('Ana');               // signal que guarda um texto
const itens = signal<Produto[]>([]);               // signal que guarda uma lista de produtos
this.http.get<Produto[]>('/api/produtos');         // a resposta será uma lista de produtos
readonly selecionado = input<Produto | null>(null); // input que pode ser um produto ou null
```

### O modo estrito

No TypeScript 6, o modo `strict` já é o padrão, e no Angular 22 o `strictTemplates` também (por isso nenhum dos dois aparece no `tsconfig.json`). Juntos, eles fazem o TypeScript **conferir os templates também**: se você escrever `{{ produto.nme }}` ou passar um texto para um `input` numérico, o build acusa o erro. Não desligue: é a melhor ferramenta contra bugs bobos.

---

## Ferramentas que ajudam

| Ferramenta | Para quê |
|---|---|
| **Angular Language Service** (extensão do VS Code) | Autocompletar e erros **dentro dos templates** |
| **Angular DevTools** (extensão do Chrome/Firefox) | Ver a árvore de componentes, os valores dos signals e quanto tempo cada atualização levou |
| **angular-eslint** (`ng add angular-eslint`) | Linter com regras de Angular e de acessibilidade |
| **Prettier** | Formatação automática (o CLI já cria o `.prettierrc`) |
| `ng mcp` | Servidor MCP do próprio CLI, para assistentes de IA consultarem a documentação e as boas práticas da versão instalada |

---

## Rodando os exemplos deste material

```bash
cd modulo/angular/exemplos
```

```bash
npm install
```

```bash
npm start
```

O app de exemplos tem um menu lateral com um item por capítulo. Cada exemplo mostra, no topo, o arquivo onde está o código. O primeiro é o [cap02-ola-mundo.ts](exemplos/src/app/exemplos/cap02-ola-mundo.ts): uma classe, um template e um signal.

---

## Exercícios

1. Crie um projeto novo com o CLI e troque o conteúdo de `app.html` por um `<h1>` com o seu nome.
2. Gere um componente `perfil` com `ng g c perfil` e use `<app-perfil />` dentro do `app.html`. O que você precisou mudar no `app.ts`?
3. Qual a diferença entre `protected` e `private` numa propriedade de componente?
4. Por que `npx ng serve` é melhor do que um `ng serve` instalado globalmente, num projeto de outra pessoa?
5. Escreva uma `interface` `Aluno` com `nome` (texto), `nota` (número) e `email` opcional, e um `type` `Situacao` que só aceite `'aprovado'`, `'recuperacao'` ou `'reprovado'`.

<details>
<summary>Ver respostas</summary>

1. Em `src/app/app.html`, apague o conteúdo e escreva `<h1>Maria</h1>`. O navegador atualiza sozinho.
2. Importar a classe e colocá-la no `imports` do componente que a usa:
   ```ts
   import { Perfil } from './perfil/perfil';

   @Component({ selector: 'app-root', imports: [Perfil], templateUrl: './app.html' })
   export class App {}
   ```
   Sem isso, o build acusa que `app-perfil` não é um elemento conhecido.
3. `protected` pode ser usado no template do componente; `private` não (o template não enxerga). Use `private` para o que é detalhe interno, como serviços injetados.
4. Porque `npx ng` usa a versão do CLI que está no `package.json` daquele projeto. Uma versão global diferente pode gerar arquivos ou rodar builds de um jeito incompatível.
5. ```ts
   interface Aluno {
     nome: string;
     nota: number;
     email?: string;
   }

   type Situacao = 'aprovado' | 'recuperacao' | 'reprovado';
   ```

</details>

---

⬅️ Anterior: [1. O que é Angular](01-o-que-e-angular.md) · ➡️ Próximo: [3. Componentes e templates](03-componentes-e-templates.md)
