import { Directive, input, signal } from '@angular/core';

/**
 * Diretiva de atributo: muda a cor de fundo do elemento ao passar o mouse ou focar.
 * Uso: <p appDestaque>...</p> ou <p appDestaque="lightblue">...</p>
 */
@Directive({
  selector: '[appDestaque]',
  host: {
    '(mouseenter)': 'ativo.set(true)',
    '(mouseleave)': 'ativo.set(false)',
    '(focusin)': 'ativo.set(true)',
    '(focusout)': 'ativo.set(false)',
    '[style.background-color]': "ativo() ? (cor() || '#fde68a') : null",
    '[style.color]': "ativo() ? '#0f172a' : null",
    '[style.transition]': "'background-color 0.2s'",
  },
})
export class Destaque {
  /** O valor do próprio atributo vira a cor (alias). */
  readonly cor = input('', { alias: 'appDestaque' });
  protected readonly ativo = signal(false);
}
