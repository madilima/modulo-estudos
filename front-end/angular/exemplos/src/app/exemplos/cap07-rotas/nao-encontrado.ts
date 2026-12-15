import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nao-encontrado',
  imports: [RouterLink],
  template: `
    <p class="erro">Curso não encontrado (o resolver redirecionou para cá).</p>
    <a routerLink="/cap07-rotas">Ver todos os cursos</a>
  `,
})
export class NaoEncontrado {}
