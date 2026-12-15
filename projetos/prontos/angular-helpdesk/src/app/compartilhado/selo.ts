import { Component, input } from '@angular/core';
import { PrioridadeChamado, StatusChamado } from '../modelos';
import { RotuloPipe } from './rotulo-pipe';

/** Etiqueta colorida de status ou prioridade. O texto sempre aparece (a cor sozinha não basta). */
@Component({
  selector: 'app-selo',
  imports: [RotuloPipe],
  template: `{{ valor() | rotulo: tipo() }}`,
  host: {
    '[attr.data-tipo]': 'tipo()',
    '[attr.data-valor]': 'valor()',
  },
  styles: `
    :host {
      display: inline-block;
      padding: 0.1rem 0.6rem;
      border-radius: 999px;
      font: var(--mat-sys-label-medium);
      white-space: nowrap;
      background: var(--fundo-selo, var(--mat-sys-surface-container-high));
      color: var(--texto-selo, var(--mat-sys-on-surface));
    }
    :host([data-valor='aberto']) {
      --fundo-selo: light-dark(#dbeafe, #1e3a8a);
      --texto-selo: light-dark(#1e3a8a, #dbeafe);
    }
    :host([data-valor='em-andamento']) {
      --fundo-selo: light-dark(#fef3c7, #78350f);
      --texto-selo: light-dark(#78350f, #fef3c7);
    }
    :host([data-valor='aguardando-cliente']) {
      --fundo-selo: light-dark(#ede9fe, #4c1d95);
      --texto-selo: light-dark(#4c1d95, #ede9fe);
    }
    :host([data-valor='resolvido']) {
      --fundo-selo: light-dark(#dcfce7, #14532d);
      --texto-selo: light-dark(#14532d, #dcfce7);
    }
    :host([data-valor='urgente']) {
      --fundo-selo: light-dark(#fee2e2, #7f1d1d);
      --texto-selo: light-dark(#7f1d1d, #fee2e2);
    }
    :host([data-valor='alta']) {
      --fundo-selo: light-dark(#ffedd5, #7c2d12);
      --texto-selo: light-dark(#7c2d12, #ffedd5);
    }
  `,
})
export class Selo {
  readonly valor = input.required<StatusChamado | PrioridadeChamado>();
  readonly tipo = input.required<'status' | 'prioridade'>();
}
