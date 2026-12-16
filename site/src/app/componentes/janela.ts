import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { DadosService } from '../nucleo/dados.service';
import { Trecho } from '../nucleo/tipos';
import * as Realce from '../nucleo/realce';
import { copiar, plural } from '../nucleo/util';
import { Icone } from './icone';
import { HtmlConfiavel } from './link';

// Acima disto a janela de código nasce recolhida.
const LINHAS_VISIVEIS = 22;

/** Troca o rótulo de um botão por alguns instantes ("Copiar" → "Copiado"). */
export function confirmar(rotulo: { set(valor: string): void }, texto: string, original = 'Copiar'): void {
  rotulo.set(texto);
  setTimeout(() => rotulo.set(original), 1600);
}

/**
 * Um trecho de código desenhado como janela de terminal:
 *
 *     <figure [janela]="trecho" [amostra]="9" compacta [rodape]="false">
 *
 * amostra   número de linhas: mostra só o começo, sem botão de expandir
 * compacta  barra enxuta: só o nome do arquivo e o botão de copiar
 * rodape    false esconde a faixa com o arquivo de origem
 * alta      sombra maior (janela em destaque)
 * titulo    texto da barra (por padrão, o nome do arquivo)
 */
@Component({
  selector: 'figure[janela]',
  imports: [Icone, HtmlConfiavel],
  host: {
    class: 'janela',
    '[class.janela--alta]': 'alta()',
    '[class.is-recolhida]': 'longa() && recolhida()',
    '[attr.data-longa]': "longa() ? '' : null",
    '[attr.data-trecho]': 'janela().id',
  },
  template: `
    <figcaption class="janela__barra">
      <span class="janela__esquerda">
        @if (!compacta()) {
          <span class="janela__luzes" aria-hidden="true"><i></i><i></i><i></i></span>
        }
        <span class="janela__titulo" translate="no">{{ titulo() || arquivo() }}</span>
      </span>
      <span class="janela__acoes">
        @if (!compacta()) {
          <span class="etiqueta etiqueta--neutro">{{ rotulo() }}</span>
        }
        <button type="button" class="janela__botao" [class.is-feito]="copiado() !== 'Copiar'" (click)="copiarCodigo()">
          <svg icone="copiar"></svg><span>{{ copiado() }}</span>
        </button>
      </span>
    </figcaption>
    <div class="janela__corpo" [innerHTML]="corpo() | html"></div>
    @if (longa()) {
      <button type="button" class="janela__expandir" [attr.aria-expanded]="!recolhida()" (click)="alternar()">
        {{ recolhida() ? 'Mostrar as ' + janela().linhas + ' linhas' : 'Recolher' }}
      </button>
    }
    @if (rodape()) {
      <div class="janela__rodape">
        @if (pe()) {
          <span class="do-dia__nota"><ng-content select="[nota]" /></span>
          <ng-content />
        } @else {
          <a class="caminho-arquivo" [href]="github()" target="_blank" rel="noopener" title="Abrir o arquivo no GitHub">{{
            janela().arquivo
          }}</a>
          <span class="fileira" style="--vao: 0.5rem">
            <span>{{ janela().referencia }} · {{ linhas() }}</span>
          </span>
        }
      </div>
    }
  `,
})
export class Janela {
  private readonly dados = inject(DadosService);
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly janela = input.required<Trecho>();
  readonly amostra = input<number | null>(null);
  readonly compacta = input(false, { transform: (valor: boolean | '') => valor !== false });
  readonly alta = input(false, { transform: (valor: boolean | '') => valor !== false });
  readonly rodape = input(true);
  readonly titulo = input('');
  /** Rodapé próprio (projetado): usado pelo "trecho do dia". */
  readonly pe = input(false, { transform: (valor: boolean | '') => valor !== false });

  protected readonly recolhida = signal(true);
  protected readonly copiado = signal('Copiar');

  protected readonly arquivo = computed(() => this.janela().arquivo.split('/').pop() || '');
  protected readonly rotulo = computed(() => Realce.rotulo(this.janela().linguagem));
  protected readonly linhas = computed(() => plural(this.janela().linhas, 'linha'));
  protected readonly github = computed(() => this.dados.github(this.janela().arquivo));
  protected readonly longa = computed(() => !this.amostra() && this.janela().linhas > LINHAS_VISIVEIS + 6);

  protected readonly corpo = computed(() => {
    const amostra = this.amostra();
    return Realce.bloco(
      this.dados.codigoDe(this.janela().id),
      this.janela().linguagem,
      amostra ? { limite: amostra } : null,
    );
  });

  protected async copiarCodigo(): Promise<void> {
    const deuCerto = await copiar(this.dados.codigoDe(this.janela().id));
    confirmar(this.copiado, deuCerto ? 'Copiado' : 'Não deu');
  }

  protected alternar(): void {
    this.recolhida.update((valor) => !valor);
    if (this.recolhida()) this.elemento.nativeElement.scrollIntoView({ block: 'nearest' });
  }
}
