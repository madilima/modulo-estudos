import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Pares fundo/texto: azul, rosa, amarelo e cinza, como os chips do Diário Pixelado. */
const CORES = [
  { fundo: 'var(--primaria-clara)', texto: 'var(--primaria-escura)' },
  { fundo: 'var(--rosa)', texto: 'var(--rosa-escuro)' },
  { fundo: 'var(--amarelo)', texto: 'var(--amarelo-escuro)' },
  { fundo: 'var(--superficie-media)', texto: 'var(--texto-suave)' },
];

/** Chip "#tag" que leva ao feed filtrado por ela. A cor vem do nome, então cada tag tem sempre a mesma. */
@Component({
  selector: 'app-tag',
  imports: [RouterLink],
  template: `
    <a
      routerLink="/"
      [queryParams]="{ tag: nome() }"
      [style.background]="cor().fundo"
      [style.color]="cor().texto"
      >#{{ nome() }}</a
    >
  `,
  styles: `
    a {
      display: inline-block;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.01em;
      text-decoration: none;
      padding: 0.2rem 0.75rem;
      border-radius: 999px;
    }

    a:hover {
      text-decoration: none;
    }
  `,
})
export class Tag {
  public readonly nome = input.required<string>();

  /** Soma os códigos das letras e usa o resultado para escolher uma das cores. */
  public readonly cor = computed(() => {
    let soma = 0;
    for (const letra of this.nome()) {
      soma += letra.charCodeAt(0);
    }
    return CORES[soma % CORES.length];
  });
}
