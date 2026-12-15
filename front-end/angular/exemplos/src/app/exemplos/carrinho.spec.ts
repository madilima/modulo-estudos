import { TestBed } from '@angular/core/testing';
import { Carrinho } from './carrinho';

describe('Carrinho (serviço com signals)', () => {
  let carrinho: Carrinho;

  beforeEach(() => {
    // Cada teste ganha um TestBed novo, então um Carrinho novo
    carrinho = TestBed.inject(Carrinho);
  });

  it('soma a quantidade quando o mesmo produto entra de novo', () => {
    carrinho.adicionar({ id: 1, nome: 'Camiseta', preco: 50 });
    carrinho.adicionar({ id: 1, nome: 'Camiseta', preco: 50 });
    carrinho.adicionar({ id: 2, nome: 'Boné', preco: 30 });

    expect(carrinho.itens().length).toBe(2);
    expect(carrinho.quantidade()).toBe(3);
    expect(carrinho.total()).toBe(130);
  });

  it('remove e esvazia', () => {
    carrinho.adicionar({ id: 1, nome: 'Camiseta', preco: 50 });
    carrinho.adicionar({ id: 2, nome: 'Boné', preco: 30 });
    carrinho.remover(1);
    expect(carrinho.itens().map((i) => i.nome)).toEqual(['Boné']);
    carrinho.esvaziar();
    expect(carrinho.total()).toBe(0);
  });
});
