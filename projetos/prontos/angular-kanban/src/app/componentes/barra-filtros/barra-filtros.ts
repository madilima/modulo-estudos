import { Component, computed, model } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Filtros, FILTROS_VAZIOS, PRIORIDADES } from '../../modelos';

/**
 * Filtros do quadro. model() faz o two-way binding com o pai: <app-barra-filtros [(filtros)]="filtros" />
 * E como model() é um signal gravável, o Signal Forms trabalha direto em cima dele.
 */
@Component({
  selector: 'app-barra-filtros',
  imports: [FormField],
  templateUrl: './barra-filtros.html',
  styleUrl: './barra-filtros.css',
})
export class BarraFiltros {
  readonly filtros = model.required<Filtros>();
  protected readonly campos = form(this.filtros);
  protected readonly prioridades = PRIORIDADES;

  protected readonly ativos = computed(() => {
    const f = this.filtros();
    return f.texto !== '' || f.prioridade !== 'todas' || f.soAtrasadas;
  });

  protected limpar() {
    this.filtros.set({ ...FILTROS_VAZIOS });
  }
}
