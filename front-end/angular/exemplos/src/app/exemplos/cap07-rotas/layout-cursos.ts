import { Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SessaoDemo } from './cursos';

/** Rota "pai": o menu fica fixo e as rotas filhas aparecem no <router-outlet> de dentro. */
@Component({
  selector: 'app-layout-cursos',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="linha caixa" aria-label="Cursos">
      <a routerLink="./" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">Cursos</a>
      <a routerLink="angular" routerLinkActive="ativo">Angular</a>
      <a routerLink="nao-existe">Curso inexistente</a>
      <a routerLink="admin" routerLinkActive="ativo">Área restrita</a>
      <span class="espaco"></span>
      <label class="inline">
        <input type="checkbox" [checked]="sessao.logado()" (change)="sessao.logado.set(!sessao.logado())" />
        Estou logada(o)
      </label>
    </nav>

    @if (aviso() === 'entre-primeiro') {
      <p class="erro" role="alert">
        O guard bloqueou {{ voltarPara() }}. Marque "Estou logada(o)" e tente de novo.
      </p>
    }

    <router-outlet />
  `,
  styles: `
    nav a.ativo {
      font-weight: 700;
      text-decoration: none;
    }
    .espaco {
      flex: 1;
    }
    label.inline {
      margin: 0;
    }
  `,
})
export class LayoutCursos {
  protected readonly sessao = inject(SessaoDemo);
  // Query params também chegam como input(): ?aviso=...&voltarPara=...
  readonly aviso = input<string>();
  readonly voltarPara = input<string>();
}
