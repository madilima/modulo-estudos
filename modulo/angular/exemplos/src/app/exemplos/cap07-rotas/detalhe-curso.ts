import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Curso } from './cursos';

@Component({
  selector: 'app-detalhe-curso',
  imports: [RouterLink],
  template: `
    <article class="caixa">
      <h3>{{ curso().titulo }}</h3>
      <p>{{ curso().resumo }}</p>
      <p class="suave">
        {{ curso().horas }} horas · nível {{ curso().nivel }} · parâmetro da URL: "{{ slug() }}"
      </p>
      <a routerLink="..">← Voltar para a lista</a>
    </article>
  `,
})
export class DetalheCurso {
  /** Vem do resolver (resolve: { curso: cursoResolver }) */
  readonly curso = input.required<Curso>();
  /** Vem do parâmetro :slug da rota */
  readonly slug = input.required<string>();
}
