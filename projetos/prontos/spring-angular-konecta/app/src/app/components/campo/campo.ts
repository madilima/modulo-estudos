import { Component, input } from '@angular/core';

/**
 * Rótulo + campo + mensagem de erro. O <input> é projetado dentro do <label>.
 * Ex.: <app-campo rotulo="E-mail" [erro]="erros['email']"><input name="email" /></app-campo>
 * Estilos ficam em styles.css (classe .campo), pois o input pertence ao componente pai.
 */
@Component({
  selector: 'app-campo',
  host: { class: 'campo', '[class.invalido]': '!!erro()' },
  template: `
    <label>
      <span class="rotulo">
        {{ rotulo() }}
        @if (obrigatorio()) {
          <span class="obrigatorio">*</span>
        }
      </span>
      <ng-content />
    </label>
    @if (erro()) {
      <small class="erro">{{ erro() }}</small>
    }
  `,
})
export class Campo {
  public readonly rotulo = input.required<string>();
  public readonly obrigatorio = input(false);
  public readonly erro = input<string | null | undefined>();
}
