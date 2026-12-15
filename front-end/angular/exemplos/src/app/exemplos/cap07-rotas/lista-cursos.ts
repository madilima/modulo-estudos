import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CatalogoCursos } from './cursos';

type Ordem = 'titulo' | 'horas';

@Component({
  selector: 'app-lista-cursos',
  imports: [RouterLink],
  template: `
    <div class="linha">
      Ordenar por:
      <!-- A ordem fica na URL (?ordem=horas): dá para recarregar ou mandar o link -->
      <a [routerLink]="[]" [queryParams]="{ ordem: 'titulo' }">título</a>
      <a [routerLink]="[]" [queryParams]="{ ordem: 'horas' }">horas</a>
      <button type="button" (click)="sortear()">Abrir um curso aleatório (Router.navigate)</button>
    </div>
    <ul>
      @for (curso of cursos(); track curso.slug) {
        <li>
          <a [routerLink]="curso.slug">{{ curso.titulo }}</a> · {{ curso.horas }} h · {{ curso.nivel }}
        </li>
      }
    </ul>
  `,
})
export class ListaCursos {
  private readonly catalogo = inject(CatalogoCursos);
  private readonly router = inject(Router);

  readonly ordem = input<Ordem>('titulo');

  protected readonly cursos = computed(() => {
    const campo = this.ordem();
    // [...lista] copia antes de ordenar: sort() altera o array original
    return [...this.catalogo.listar()].sort((a, b) =>
      campo === 'horas' ? b.horas - a.horas : a.titulo.localeCompare(b.titulo),
    );
  });

  protected sortear() {
    const lista = this.catalogo.listar();
    const curso = lista[Math.floor(Math.random() * lista.length)];
    this.router.navigate(['/cap07-rotas', curso.slug]);
  }
}
