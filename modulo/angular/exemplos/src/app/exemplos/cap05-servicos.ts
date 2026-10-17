// Capítulo 5: serviços e injeção de dependência (DI).
// - Vitrine e ResumoCarrinho não se conhecem, mas injetam o MESMO Carrinho (um só para o app).
// - Contador local: "providers" no componente cria uma instância NOVA para cada componente.
import { CurrencyPipe } from '@angular/common';
import { Component, inject, Service, signal } from '@angular/core';
import { Carrinho, CONFIG_LOJA } from './carrinho';

@Component({
  selector: 'app-vitrine',
  imports: [CurrencyPipe],
  template: `
    <h3>Vitrine</h3>
    @for (produto of produtos; track produto.id) {
      <div class="linha produto">
        <span>{{ produto.nome }} · {{ produto.preco | currency }}</span>
        <button type="button" (click)="carrinho.adicionar(produto)">Adicionar</button>
      </div>
    }
  `,
  styles: `
    .produto {
      justify-content: space-between;
      padding: 0.2rem 0;
    }
  `,
})
export class Vitrine {
  // inject(): pede ao Angular a instância do serviço
  protected readonly carrinho = inject(Carrinho);

  protected readonly produtos = [
    { id: 1, nome: 'Camiseta', preco: 59.9 },
    { id: 2, nome: 'Boné', preco: 45 },
    { id: 3, nome: 'Tênis', preco: 279.9 },
  ];
}

@Component({
  selector: 'app-resumo-carrinho',
  imports: [CurrencyPipe],
  template: `
    <h3>Carrinho ({{ carrinho.quantidade() }})</h3>
    <ul>
      @for (item of carrinho.itens(); track item.id) {
        <li>
          {{ item.quantidade }}× {{ item.nome }} = {{ item.preco * item.quantidade | currency }}
          <button type="button" [attr.aria-label]="'Remover ' + item.nome" (click)="carrinho.remover(item.id)">
            ✕
          </button>
        </li>
      } @empty {
        <li class="suave">Vazio</li>
      }
    </ul>
    <p>
      Total: <strong>{{ carrinho.total() | currency }}</strong>
    </p>
    @if (carrinho.total() >= config.freteGratisAcima) {
      <p class="ok">Frete grátis!</p>
    } @else {
      <p class="suave">
        Faltam {{ config.freteGratisAcima - carrinho.total() | currency }} para o frete grátis.
      </p>
    }
  `,
})
export class ResumoCarrinho {
  protected readonly carrinho = inject(Carrinho);
  protected readonly config = inject(CONFIG_LOJA);
}

/** autoProvided: false -> não existe "para o app todo"; precisa estar em algum providers. */
@Service({ autoProvided: false })
export class ContadorLocal {
  readonly valor = signal(0);
}

@Component({
  selector: 'app-painel-local',
  // Cada <app-painel-local> ganha o seu próprio ContadorLocal
  providers: [ContadorLocal],
  template: `
    <button type="button" (click)="contador.valor.update((v) => v + 1)">
      Cliques neste painel: {{ contador.valor() }}
    </button>
  `,
})
export class PainelLocal {
  protected readonly contador = inject(ContadorLocal);
}

@Component({
  selector: 'app-servicos',
  imports: [Vitrine, ResumoCarrinho, PainelLocal],
  template: `
    <div class="duas-colunas">
      <div class="caixa"><app-vitrine /></div>
      <div class="caixa"><app-resumo-carrinho /></div>
    </div>
    <p class="suave">
      Saia deste exemplo e volte: o carrinho continua cheio, porque o serviço vive enquanto o app
      estiver aberto.
    </p>

    <div class="caixa">
      <h3>Instâncias separadas (providers no componente)</h3>
      <div class="linha">
        <app-painel-local />
        <app-painel-local />
      </div>
    </div>
  `,
  styles: `
    .duas-colunas {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1rem;
    }
  `,
})
export default class Servicos {}
