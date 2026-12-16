import { Component, ElementRef, afterNextRender, input, output, viewChild } from '@angular/core';
import { Icone } from '../icone/icone';
import { Janela } from '../janela/janela';

/**
 * Card de confirmação que abre por cima da tela (usa <dialog>: Esc e clique fora cancelam).
 * Uso: @if (confirmando()) { <app-confirmacao titulo="..." mensagem="..." (confirmar)="..." (cancelar)="..." /> }
 */
@Component({
  selector: 'app-confirmacao',
  imports: [Icone, Janela],
  template: `
    <dialog #dialogo (cancel)="$event.preventDefault(); cancelar.emit()" (click)="cliqueFora($event)">
      <app-janela [titulo]="titulo()" icone="warning" cor="rosa" [destaque]="true">
        <p class="mensagem">{{ mensagem() }}</p>
        <div class="botoes">
          <button type="button" class="botao claro" autofocus (click)="cancelar.emit()">Cancelar</button>
          <button type="button" class="botao" (click)="confirmar.emit()">
            <app-icone [nome]="iconeConfirmar()" /> {{ textoConfirmar() }}
          </button>
        </div>
      </app-janela>
    </dialog>
  `,
  styles: `
    dialog {
      width: min(26rem, calc(100vw - 2rem));
      padding: 0;
      border: 0;
      background: transparent;
      overflow: visible;
    }

    dialog::backdrop {
      background: rgb(17 24 39 / 0.3);
      backdrop-filter: blur(4px);
    }

    .mensagem {
      margin: 0 0 1.25rem;
    }

    .botoes .botao:not(.claro) {
      background: var(--secundaria);
    }

    .botoes {
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
    }
  `,
})
export class Confirmacao {
  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  public readonly titulo = input.required<string>();
  public readonly mensagem = input.required<string>();
  public readonly textoConfirmar = input('Excluir');
  public readonly iconeConfirmar = input('delete');
  public readonly confirmar = output<void>();
  public readonly cancelar = output<void>();

  constructor() {
    // Abre o <dialog> assim que ele aparece na tela.
    afterNextRender(() => this.dialogo().nativeElement.showModal());
  }

  /** Clicar no fundo escuro (fora do card) também cancela. */
  public cliqueFora(evento: MouseEvent): void {
    if (evento.target === this.dialogo().nativeElement) {
      this.cancelar.emit();
    }
  }
}
