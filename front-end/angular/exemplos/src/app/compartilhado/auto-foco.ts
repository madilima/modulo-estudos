import { afterNextRender, Directive, ElementRef, inject } from '@angular/core';

/** Coloca o foco no elemento assim que ele aparece na tela. Uso: <input appAutoFoco /> */
@Directive({ selector: '[appAutoFoco]' })
export class AutoFoco {
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    // afterNextRender: espera o elemento existir de verdade no DOM (e só roda no navegador)
    afterNextRender(() => this.elemento.nativeElement.focus());
  }
}
