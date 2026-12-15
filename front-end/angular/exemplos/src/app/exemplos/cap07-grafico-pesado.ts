import { Component, computed, input } from '@angular/core';

/**
 * Um componente "pesado" de mentira (imagine uma biblioteca de gráficos de 300 kB).
 * Como só é usado dentro de @defer, o build coloca este código num arquivo .js separado.
 */
@Component({
  selector: 'app-grafico-pesado',
  template: `
    <svg [attr.viewBox]="'0 0 ' + largura + ' 120'" role="img" aria-label="Vendas por mês">
      @for (barra of barras(); track barra.mes) {
        <rect
          [attr.x]="barra.x"
          [attr.y]="120 - barra.altura"
          [attr.width]="28"
          [attr.height]="barra.altura"
          rx="3"
        />
        <text [attr.x]="barra.x + 14" y="118" text-anchor="middle">{{ barra.mes }}</text>
      }
    </svg>
  `,
  styles: `
    svg {
      width: 100%;
      max-width: 28rem;
    }
    rect {
      fill: var(--destaque);
    }
    text {
      font-size: 9px;
      fill: var(--destaque-texto);
    }
  `,
})
export class GraficoPesado {
  readonly valores = input<number[]>([30, 55, 42, 80, 65, 95]);
  protected readonly largura = 6 * 36;
  private readonly meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun'];

  protected readonly barras = computed(() => {
    const maior = Math.max(...this.valores());
    return this.valores().map((valor, i) => ({
      mes: this.meses[i] ?? String(i + 1),
      x: i * 36 + 4,
      altura: Math.round((valor / maior) * 100),
    }));
  });
}
