// Capítulo 5: um serviço que guarda estado (um "store" com signals).
// @Service() (Angular 22) cria um serviço único para o app inteiro, como @Injectable({ providedIn: 'root' }).
import { computed, InjectionToken, Service, signal } from '@angular/core';

export interface ItemCarrinho {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
}

/** Configuração injetável. O factory define o valor padrão (dá para trocar em providers). */
export const CONFIG_LOJA = new InjectionToken<{ freteGratisAcima: number }>('CONFIG_LOJA', {
  factory: () => ({ freteGratisAcima: 200 }),
});

@Service()
export class Carrinho {
  // O signal "de verdade" é privado: só o serviço altera
  private readonly _itens = signal<ItemCarrinho[]>([]);

  // Para fora, só leitura
  readonly itens = this._itens.asReadonly();
  readonly quantidade = computed(() => this._itens().reduce((soma, i) => soma + i.quantidade, 0));
  readonly total = computed(() =>
    this._itens().reduce((soma, i) => soma + i.preco * i.quantidade, 0),
  );

  adicionar(produto: Omit<ItemCarrinho, 'quantidade'>) {
    this._itens.update((itens) => {
      const existente = itens.find((i) => i.id === produto.id);
      if (existente) {
        return itens.map((i) => (i.id === produto.id ? { ...i, quantidade: i.quantidade + 1 } : i));
      }
      return [...itens, { ...produto, quantidade: 1 }];
    });
  }

  remover(id: number) {
    this._itens.update((itens) => itens.filter((i) => i.id !== id));
  }

  esvaziar() {
    this._itens.set([]);
  }
}
