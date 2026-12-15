import { Component, effect, input, output } from '@angular/core';
import { Tarefa } from '../../modelos';

/** Aviso "Tarefa removida · Desfazer" que some sozinho depois de alguns segundos. */
@Component({
  selector: 'app-aviso-desfazer',
  template: `
    <div class="aviso" role="status">
      <span>Tarefa "{{ tarefa().titulo }}" removida.</span>
      <button type="button" (click)="desfazer.emit()">Desfazer</button>
      <button type="button" class="fechar" aria-label="Fechar aviso" (click)="fechar.emit()">✕</button>
    </div>
  `,
  styles: `
    .aviso {
      position: fixed;
      left: 50%;
      bottom: 1rem;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      gap: 0.6rem;
      background: var(--texto);
      color: var(--fundo);
      padding: 0.6rem 0.8rem 0.6rem 1rem;
      border-radius: 8px;
      box-shadow: 0 8px 24px rgb(0 0 0 / 0.25);
      max-width: calc(100vw - 2rem);
      z-index: 5;
    }
    button {
      background: transparent;
      color: inherit;
      border-color: currentColor;
    }
    .fechar {
      border: none;
    }
  `,
})
export class AvisoDesfazer {
  readonly tarefa = input.required<Tarefa>();
  readonly segundos = input(6);
  readonly desfazer = output<void>();
  readonly fechar = output<void>();

  constructor() {
    // Um relógio por tarefa removida. onCleanup cancela o anterior se outra tarefa for removida antes.
    effect((onCleanup) => {
      this.tarefa(); // lê o signal para o effect rodar de novo quando a tarefa mudar
      const relogio = setTimeout(() => this.fechar.emit(), this.segundos() * 1000);
      onCleanup(() => clearTimeout(relogio));
    });
  }
}
