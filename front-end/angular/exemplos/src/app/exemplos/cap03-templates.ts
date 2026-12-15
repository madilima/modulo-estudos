// Capítulo 3: a sintaxe dos templates.
// O HTML fica em cap03-templates.html; aqui ficam os dados e as funções que ele usa.
import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

type Categoria = 'livro' | 'curso' | 'acessorio';

interface Produto {
  id: number;
  nome: string;
  preco: number;
  estoque: number;
  categoria: Categoria;
}

@Component({
  selector: 'app-templates',
  imports: [CurrencyPipe],
  templateUrl: './cap03-templates.html',
  styles: `
    .esgotado {
      text-decoration: line-through;
      color: var(--suave);
    }
    .barra {
      height: 10px;
      background: var(--destaque);
      border-radius: 5px;
      transition: width 0.3s;
    }
    .fundo-barra {
      background: var(--borda);
      border-radius: 5px;
      max-width: 20rem;
    }
    li.primeiro {
      font-weight: 600;
    }
  `,
})
export default class Templates {
  protected readonly produtos = signal<Produto[]>([
    { id: 1, nome: 'Livro de TypeScript', preco: 89.9, estoque: 12, categoria: 'livro' },
    { id: 2, nome: 'Curso de Angular', preco: 249, estoque: 0, categoria: 'curso' },
    { id: 3, nome: 'Teclado mecânico', preco: 399.5, estoque: 3, categoria: 'acessorio' },
    { id: 4, nome: 'Livro de RxJS', preco: 64, estoque: 7, categoria: 'livro' },
  ]);

  protected readonly filtro = signal('');
  protected readonly mostrarEsgotados = signal(true);
  protected readonly progresso = signal(40);
  protected readonly categoria = signal<Categoria>('livro');
  protected readonly ultimaTecla = signal('');

  protected readonly visiveis = computed(() => {
    const texto = this.filtro().toLowerCase();
    return this.produtos().filter(
      (p) => p.nome.toLowerCase().includes(texto) && (this.mostrarEsgotados() || p.estoque > 0),
    );
  });

  protected readonly maisCaro = computed(() =>
    this.produtos().reduce((maior, p) => (p.preco > maior.preco ? p : maior)),
  );

  protected aoDigitar(evento: Event) {
    // $event é o evento do DOM; o "as" diz ao TypeScript que o alvo é um <input>
    this.filtro.set((evento.target as HTMLInputElement).value);
  }

  protected avancar() {
    this.progresso.update((valor) => (valor >= 100 ? 0 : valor + 20));
  }
}
