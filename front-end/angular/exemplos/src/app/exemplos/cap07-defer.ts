// Capítulo 7: @defer carrega um pedaço da tela (e o código dele) só quando for preciso.
// Rode "npm run build" e repare num arquivo .js separado para o cap07-grafico-pesado.
import { Component, signal } from '@angular/core';
import { GraficoPesado } from './cap07-grafico-pesado';

@Component({
  selector: 'app-defer',
  imports: [GraficoPesado],
  template: `
    <section class="caixa">
      <h3>on interaction: carrega ao clicar</h3>
      @defer (on interaction) {
        <app-grafico-pesado />
      } @placeholder {
        <button type="button">Mostrar gráfico de vendas</button>
      } @loading (minimum 500ms) {
        <p class="suave">Carregando o gráfico...</p>
      }
    </section>

    <section class="caixa">
      <h3>when: carrega quando a condição fica verdadeira</h3>
      <label>
        <input type="checkbox" [checked]="mostrar()" (change)="mostrar.set(!mostrar())" />
        Mostrar relatório
      </label>
      @defer (when mostrar()) {
        <app-grafico-pesado [valores]="[10, 20, 15, 40, 35, 50]" />
      } @placeholder {
        <p class="suave">O relatório ainda não foi carregado.</p>
      }
      <p class="suave">
        Desmarque e marque de novo: depois de carregado, o bloco não volta ao placeholder. Para
        esconder, use um &#64;if por fora.
      </p>
    </section>

    <div class="espaco">⬇️ Role a página até o fim</div>

    <section class="caixa">
      <h3>on viewport: carrega quando aparece na tela</h3>
      @defer (on viewport; prefetch on idle) {
        <app-grafico-pesado [valores]="[70, 40, 90, 20, 60, 30]" />
      } @placeholder {
        <p class="suave">Este espaço vai virar um gráfico quando você rolar até aqui.</p>
      }
    </section>
  `,
  styles: `
    .espaco {
      min-height: 70vh;
      display: grid;
      place-items: center;
      color: var(--suave);
    }
  `,
})
export default class Defer {
  protected readonly mostrar = signal(false);
}
