import { Component, input } from '@angular/core';

/** Ícone do Material Symbols. Ex.: <app-icone nome="favorite" [preenchido]="true" /> */
@Component({
  selector: 'app-icone',
  template: `{{ nome() }}`,
  host: { 'aria-hidden': 'true', '[class.preenchido]': 'preenchido()' },
  styles: `
    :host {
      font-family: 'Material Symbols Outlined';
      font-size: 1.15em;
      line-height: 1;
      font-weight: normal;
      font-style: normal;
      letter-spacing: normal;
      text-transform: none;
      white-space: nowrap;
      direction: ltr;
      font-feature-settings: 'liga';
      user-select: none;
    }

    :host(.preenchido) {
      font-variation-settings: 'FILL' 1;
    }
  `,
})
export class Icone {
  public readonly nome = input.required<string>();
  public readonly preenchido = input(false);
}
