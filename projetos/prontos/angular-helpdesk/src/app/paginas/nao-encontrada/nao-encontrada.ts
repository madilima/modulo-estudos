import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nao-encontrada',
  imports: [MatButton, RouterLink],
  template: `
    <main class="centro">
      <h1>404</h1>
      <p>Esta página não existe.</p>
      <a matButton="filled" routerLink="/">Voltar para o início</a>
    </main>
  `,
  styles: `
    .centro {
      display: grid;
      place-items: center;
      gap: 0.5rem;
      min-height: 80vh;
      text-align: center;
    }
    h1 {
      font: var(--mat-sys-display-large);
      margin: 0;
    }
  `,
})
export default class NaoEncontrada {}
