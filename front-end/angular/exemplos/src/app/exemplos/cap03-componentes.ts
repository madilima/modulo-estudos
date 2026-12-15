// Capítulo 3: comunicação entre componentes.
//   pai -> filho: input()        filho -> pai: output()        nos dois sentidos: model()
//   conteúdo "de fora" para dentro do filho: <ng-content>
// Num projeto de verdade, cada componente fica no seu próprio arquivo. Aqui estão juntos para facilitar a leitura.
import { CurrencyPipe } from '@angular/common';
import { booleanAttribute, Component, computed, input, model, output, signal } from '@angular/core';

export interface Produto {
  id: number;
  nome: string;
  preco: number;
}

/** Caixa com título. O conteúdo vem de quem usa o componente (projeção de conteúdo). */
@Component({
  selector: 'app-cartao',
  template: `
    <header>
      <ng-content select="[titulo]" />
    </header>
    <ng-content />
  `,
  styles: `
    :host {
      display: block;
      border: 1px solid var(--borda);
      border-radius: 8px;
      padding: 0.8rem 1rem;
      background: var(--painel);
    }
    header {
      font-weight: 600;
      margin-bottom: 0.4rem;
    }
  `,
})
export class Cartao {}

/** Estrelas de 1 a 5. model() cria um input que o próprio componente também pode alterar. */
@Component({
  selector: 'app-avaliacao',
  template: `
    @for (estrela of estrelas; track estrela) {
      <button
        type="button"
        class="estrela"
        [class.cheia]="estrela <= nota()"
        [attr.aria-label]="estrela + ' estrela(s)'"
        [attr.aria-pressed]="estrela === nota()"
        (click)="nota.set(estrela)"
      >
        ★
      </button>
    }
  `,
  styles: `
    .estrela {
      border: none;
      background: none;
      font-size: 1.3rem;
      padding: 0 2px;
      color: var(--borda);
    }
    .estrela.cheia {
      color: #f59e0b;
    }
  `,
})
export class Avaliacao {
  readonly nota = model(0);
  protected readonly estrelas = [1, 2, 3, 4, 5];
}

/** Card de produto: recebe dados por input() e avisa o pai por output(). */
@Component({
  selector: 'app-produto-card',
  imports: [CurrencyPipe, Avaliacao],
  template: `
    <strong>{{ produto().nome }}</strong>
    <span>{{ produto().preco | currency }}</span>
    <app-avaliacao [(nota)]="nota" />
    <button type="button" (click)="adicionar.emit(produto())">Adicionar</button>
  `,
  // host: classes e atributos no próprio elemento <app-produto-card>
  host: {
    '[class.destaque]': 'destaque()',
    role: 'group',
    '[attr.aria-label]': 'produto().nome',
  },
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      padding: 0.8rem;
      border: 1px solid var(--borda);
      border-radius: 8px;
      background: var(--painel);
    }
    :host(.destaque) {
      border: 2px solid var(--destaque);
    }
  `,
})
export class ProdutoCard {
  /** Obrigatório: o template do pai não compila sem ele. */
  readonly produto = input.required<Produto>();
  /** Opcional, com valor padrão. booleanAttribute permite escrever só <app-produto-card destaque />. */
  readonly destaque = input(false, { transform: booleanAttribute });
  /** Evento para o pai. */
  readonly adicionar = output<Produto>();

  protected readonly nota = signal(0);
}

@Component({
  selector: 'app-componentes',
  imports: [Cartao, ProdutoCard, Avaliacao, CurrencyPipe],
  template: `
    <app-cartao>
      <span titulo>Projeção de conteúdo (ng-content)</span>
      <p>Este parágrafo foi escrito no componente pai e "projetado" dentro do app-cartao.</p>
    </app-cartao>

    <h3 style="margin-top: 1.2rem">input() e output()</h3>
    <div class="grade">
      @for (produto of produtos; track produto.id) {
        <app-produto-card
          [produto]="produto"
          [destaque]="produto.preco > 300"
          (adicionar)="aoAdicionar($event)"
        />
      }
    </div>

    <p>
      Carrinho: {{ carrinho().length }} item(ns), total {{ total() | currency }}
      @if (carrinho().length) {
        <button type="button" (click)="carrinho.set([])">Esvaziar</button>
      }
    </p>

    <h3>model() e two-way binding [( )]</h3>
    <app-cartao>
      <span titulo>Sua nota para o material: {{ notaMaterial() }}</span>
      <app-avaliacao [(nota)]="notaMaterial" />
      <button type="button" (click)="notaMaterial.set(0)">Zerar (o pai também altera)</button>
    </app-cartao>
  `,
  styles: `
    .grade {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 0.8rem;
    }
  `,
})
export default class Componentes {
  protected readonly produtos: Produto[] = [
    { id: 1, nome: 'Caneca', preco: 39.9 },
    { id: 2, nome: 'Fone de ouvido', preco: 349 },
    { id: 3, nome: 'Mochila', preco: 189.9 },
  ];

  protected readonly carrinho = signal<Produto[]>([]);
  protected readonly total = computed(() => this.carrinho().reduce((soma, p) => soma + p.preco, 0));
  protected readonly notaMaterial = signal(4);

  protected aoAdicionar(produto: Produto) {
    this.carrinho.update((itens) => [...itens, produto]);
  }
}
