# Portfólio em Angular: guia de estudo

O meu portfólio atual, no ar em [madu.dev](https://madu.dev): apresentação, experiência, projetos, formação e contato, em português e inglês, com um dragão de ossos desenhado em canvas voando atrás do mouse, por trás dos cartões.

É um projeto pequeno, de uma página só, e por isso mostra com clareza o **Angular moderno**: componentes standalone, signals, `effect`, o novo controle de fluxo (`@if`, `@for`) e como integrar código que não é Angular (o canvas) sem vazar memória.

> **Pré-requisitos:** os capítulos de componentes, signals e injeção de dependência da trilha de Angular.

## O que você pratica

| Conceito | Onde olhar |
|---|---|
| Componentes standalone e composição de página | `src/app/pages/portfolio/` |
| Serviço com `signal` compartilhado | `src/app/i18n/idioma.ts` |
| `effect` para sincronizar o DOM fora do template | `IdiomaService` |
| Tradução sem biblioteca (`Texto` = `{ en, pt }`) | `idioma.ts` e todos os componentes |
| `@if` e `@for` com `track` | `components/*/*.html` |
| `afterNextRender` e `DestroyRef` | `components/menu/menu.ts`, `components/dragao/dragao.ts` |
| `IntersectionObserver` (seção ativa no menu) | `components/menu/menu.ts` |
| `viewChild.required` | `components/dragao/dragao.ts` |
| `satisfies` do TypeScript | `textos` dos componentes |
| Animação em canvas com `requestAnimationFrame` | `components/dragao/dragao-animacao.ts` |
| Testes com Vitest e TestBed | `*.spec.ts` |
| Deploy no GitHub Pages com fallback 404 | `.github/workflows/deploy.yml` |

## 1. A página é uma composição

```ts
@Component({
  imports: [Dragao, Menu, Sobre, Experiencia, Projetos, Educacao, Contato],
  selector: 'app-portfolio',
  styleUrl: './portfolio.css',
  templateUrl: './portfolio.html',
})
export class Portfolio { ... }
```

Componentes **standalone** declaram no `imports` o que usam, sem `NgModule`. O template da página só empilha as seções, na ordem pensada para quem recruta:

```html
<main class="conteudo">
  <app-sobre />
  <app-experiencia />
  <app-projetos />
  <app-educacao />
  <app-contato />
</main>
```

## 2. Um serviço de idioma com signals

Em vez de uma biblioteca de tradução, cada texto é um objeto com as duas versões:

```ts
export type Idioma = 'en' | 'pt';

/** Um texto nas duas versões: { en: 'Projects', pt: 'Projetos' } */
export type Texto = Record<Idioma, string>;
```

O idioma atual é um **signal** dentro de um serviço `providedIn: 'root'` (uma instância só para o site inteiro):

```ts
@Injectable({ providedIn: 'root' })
export class IdiomaService {
  readonly atual = signal<Idioma>(idiomaInicial());

  definir(idioma: Idioma) {
    this.atual.set(idioma);
    try {
      localStorage.setItem(CHAVE, idioma);
    } catch {
      // navegação privada pode bloquear o localStorage; o site segue funcionando
    }
  }

  tr(texto: Texto): string {
    return texto[this.atual()];
  }
}
```

O pulo do gato está no `tr`: ele **lê o signal** (`this.atual()`). Quando o template chama `{{ idioma.tr(link.nome) }}`, o Angular registra que aquele trecho depende de `atual`. Ao trocar o idioma, só o que depende dele é atualizado, sem `subscribe`, sem `ChangeDetectorRef`.

O `try/catch` em volta do `localStorage` é um detalhe de robustez: em algumas janelas anônimas ele lança erro, e o site não pode quebrar por isso.

### `effect`: o que fica fora do template

O atributo `lang` da página, o título da aba e a descrição para buscadores não estão em nenhum template. Um `effect` mantém tudo em dia:

```ts
constructor() {
  effect(() => {
    const idioma = this.atual();
    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
    document.title = TITULO[idioma];
    document.querySelector('meta[name="description"]')?.setAttribute('content', DESCRICAO[idioma]);
  });
}
```

O `effect` roda uma vez e de novo sempre que um signal lido dentro dele mudar. O `lang` certo importa: é ele que diz ao leitor de tela com que pronúncia ler o texto.

## 3. Controle de fluxo novo: `@if` e `@for`

```html
@for (projeto of projetos; track projeto.titulo) {
  <li class="projeto"> ... </li>
}
```

O `track` é obrigatório: ele diz ao Angular como reconhecer cada item, para reaproveitar o elemento certo quando a lista muda. Aqui o título é único, então serve de identidade.

## 4. Código do navegador no lugar certo: `afterNextRender`

O menu acende a seção que está passando no meio da tela. Para isso usa um `IntersectionObserver`, que precisa que as seções já existam no DOM:

```ts
afterNextRender(() => {
  if (typeof IntersectionObserver === 'undefined') return;

  observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (entrada.isIntersecting) this.secaoAtiva.set(entrada.target.id);
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  ...
});

inject(DestroyRef).onDestroy(() => observador?.disconnect());
```

| Peça | Para que serve |
|---|---|
| `afterNextRender` | Roda depois que o componente aparece na tela, e só no navegador |
| `rootMargin: '-45% 0px -50% 0px'` | Encolhe a área observada para uma faixa no meio da tela |
| `DestroyRef.onDestroy` | Desliga o observador quando o componente some, sem vazar memória |
| `typeof IntersectionObserver === 'undefined'` | Os testes rodam no jsdom, que não tem essa API |

O dragão segue o mesmo padrão: `afterNextRender` liga a animação, e a função devolvida por `iniciarDragao` é guardada para ser chamada no `onDestroy`.

```ts
export class Dragao {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    let parar: (() => void) | undefined;

    afterNextRender(() => {
      parar = iniciarDragao(this.canvas().nativeElement);
    });

    inject(DestroyRef).onDestroy(() => parar?.());
  }
}
```

`viewChild.required` pega o `<canvas #canvas>` do template já como signal, e o `required` garante no tipo que ele existe.

## 5. O dragão em canvas

`dragao-animacao.ts` é TypeScript puro, sem Angular, e a ideia é de física simples:

- **A coluna é uma corrente de nós.** A cabeça persegue o mouse com suavização; cada nó segue o da frente a uma distância fixa. O corpo, assim, desenha o caminho por onde a cabeça passou.
- **Desenho no sistema da vértebra.** Cada osso é desenhado com dois eixos locais (`t` para a cabeça, `n` para o lado), então o mesmo desenho serve em qualquer posição e ângulo do corpo.
- **`requestAnimationFrame`** chama o próximo quadro no ritmo da tela (normalmente 60 por segundo).
- **Canvas atrás da página, fundo transparente.** Como os cartões são opacos, o dragão só aparece nos espaços entre eles.

## 6. `satisfies`: conferir sem perder o tipo exato

```ts
protected readonly textos = {
  rotulo: { en: 'Projects', pt: 'Projetos' },
  codigo: { en: 'Code', pt: 'Código' },
} satisfies Record<string, Texto>;
```

Com `: Record<string, Texto>`, o TypeScript esqueceria quais chaves existem (`textos.rotlo` passaria). Com `satisfies`, ele **confere** que cada valor é um `Texto` e **mantém** as chaves exatas, então um erro de digitação vira erro de compilação.

## 7. Testes

```ts
it('should switch the site language between English and Portuguese', async () => {
  const elemento = fixture.nativeElement as HTMLElement;
  const primeiroLink = () => elemento.querySelector('.navegacao-item')?.textContent?.trim();

  (elemento.querySelector('button[lang="pt-BR"]') as HTMLButtonElement).click();
  await fixture.whenStable();
  expect(primeiroLink()).toBe('Sobre');
  expect(document.documentElement.lang).toBe('pt-BR');
  expect(localStorage.getItem('portfolio-idioma-escolhido')).toBe('pt');
  ...
});
```

O teste age como uma pessoa: clica no botão e confere o que aparece na tela, o `lang` da página e o que ficou salvo. Ele não sabe nada sobre como o serviço funciona por dentro, então continua valendo se a implementação mudar.

## 8. Publicação

O workflow do GitHub Actions faz o build e copia `index.html` para `404.html`. No GitHub Pages, qualquer endereço desconhecido cai no `404.html`, que é o próprio app: é o "fallback" que um site de uma página precisa. O arquivo `public/CNAME` aponta o domínio `madu.dev`.

## Roteiro de leitura

1. `src/app/i18n/idioma.ts`
2. `src/app/pages/portfolio/`
3. `src/app/components/menu/` (ts, html e spec)
4. `src/app/components/projetos/`
5. `src/app/components/dragao/`

## Desafios para evoluir

1. **Tema claro:** um botão de tema guardado no `localStorage`, com a mesma ideia do `IdiomaService`.
2. **Projetos num JSON:** tire a lista de projetos do componente e carregue de `public/projetos.json` com `HttpClient`.
3. **Pausar o dragão:** pare a animação quando a aba fica escondida (`document.visibilityState`) e para quem pede menos movimento.
4. **Mais testes:** confira que a seção ativa do menu muda (simule o `IntersectionObserver`).

## Perguntas para revisar

### 1. Por que trocar o idioma atualiza todos os textos sem nenhum `subscribe`?
- [ ] Porque o Angular recarrega a página
- [x] Porque `tr` lê o signal `atual`, e o Angular sabe quem depende dele
- [ ] Porque o `localStorage` avisa o Angular
- [ ] Porque o `effect` reescreve o HTML

**Explicação:** ler um signal dentro do template cria a dependência; mudar o signal atualiza o que depende dele.

### 2. Para que serve o `DestroyRef.onDestroy` no menu e no dragão?
- [ ] Para apagar o `localStorage`
- [x] Para desligar o observador e a animação quando o componente some, sem vazar memória
- [ ] Para mostrar uma mensagem de despedida
- [ ] Para recarregar o componente

**Explicação:** recursos criados fora do Angular (observadores, laços de animação) precisam ser liberados à mão.

### 3. Qual a diferença entre `: Record<string, Texto>` e `satisfies Record<string, Texto>`?
- [ ] Nenhuma
- [ ] `satisfies` só funciona em testes
- [x] `satisfies` confere o tipo e mantém as chaves exatas do objeto
- [ ] `satisfies` deixa o objeto mutável

**Explicação:** com a anotação de tipo, as chaves viram `string` qualquer; com `satisfies`, `textos.rotlo` vira erro.
