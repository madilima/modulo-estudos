import { Component, input } from '@angular/core';

/** Foto com moldura de polaroid e legenda. Ex.: <app-polaroid imagem="..." legenda="..." detalhe="..." /> */
@Component({
  selector: 'app-polaroid',
  template: `
    <img [src]="imagem()" [alt]="legenda()" loading="lazy" />
    <strong>{{ legenda() }}</strong>
    @if (detalhe()) {
      <small>{{ detalhe() }}</small>
    }
  `,
  styles: `
    :host {
      position: relative;
      display: grid;
      gap: 0.2rem;
      padding: 0.6rem 0.6rem 0.8rem;
      background: #fff;
      border: 1px solid var(--borda);
      border-radius: 0.35rem;
      box-shadow: var(--sombra);
      text-align: center;
      transition: transform 0.15s, box-shadow 0.15s;
    }

    /* Fita adesiva */
    :host::before {
      content: '';
      position: absolute;
      top: -0.6rem;
      left: 50%;
      width: 3.5rem;
      height: 1.1rem;
      transform: translateX(-50%) rotate(-2deg);
      background: rgb(255 224 131 / 0.75);
      box-shadow: 0 1px 2px rgb(0 0 0 / 0.06);
    }

    :host(:nth-child(3n + 2))::before {
      background: rgb(255 218 219 / 0.85);
    }

    :host(:nth-child(3n))::before {
      background: rgb(216 226 255 / 0.9);
    }

    :host(:nth-child(odd)) {
      transform: rotate(-1.5deg);
    }

    :host(:nth-child(even)) {
      transform: rotate(1.5deg);
    }

    :host(:hover) {
      transform: rotate(0) scale(1.03);
      box-shadow: var(--sombra-destaque);
    }

    img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 0.2rem;
      margin-bottom: 0.4rem;
    }

    strong,
    small {
      font-family: var(--fonte-mono);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    strong {
      font-size: 0.75rem;
    }

    small {
      font-size: 0.7rem;
      color: var(--texto-fraco);
    }
  `,
})
export class Polaroid {
  public readonly imagem = input.required<string>();
  public readonly legenda = input('');
  public readonly detalhe = input<string | null>();
}
