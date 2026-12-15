import { Component, ElementRef, computed, inject, viewChild } from '@angular/core';
import { EstudoService } from '../nucleo/estudo.service';
import { InterfaceService } from '../nucleo/interface.service';
import { Salvo } from '../nucleo/tipos';
import { Icone } from '../componentes/icone';
import { Link } from '../componentes/link';
import { Sigla } from '../componentes/pecas';

/** O painel lateral com os textos, trechos e demos guardados para depois. */
@Component({
  selector: 'aside[salvos]',
  imports: [Icone, Link, Sigla],
  host: { class: 'painel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Itens salvos' },
  template: `
    <div class="painel__cabeca">
      <h2 class="cartao__titulo"><svg icone="marcador"></svg>Salvos · {{ itens().length }}</h2>
      <button #fechar type="button" class="botao-icone" aria-label="Fechar" (click)="ui.fechar()">
        <svg icone="fechar"></svg>
      </button>
    </div>
    <div class="painel__corpo">
      @for (item of itens(); track item.salvo.tipo + item.salvo.id) {
        <div class="item-salvo">
          @if (item.ficha.sigla; as sigla) {
            <span [sigla]="sigla" [pequena]="true"></span>
          } @else {
            <span class="caixa-icone"><svg icone="jogo"></svg></span>
          }
          <span class="item-salvo__texto">
            <a class="item-salvo__titulo" [link]="item.ficha.link" (click)="ui.fechar()">{{ item.ficha.titulo }}</a>
            <span class="rotulo">{{ item.ficha.sub }}</span>
          </span>
          <button
            type="button"
            class="item-salvo__remover"
            [attr.aria-label]="'Remover ' + item.ficha.titulo + ' dos salvos'"
            (click)="remover(item.salvo)"
          >
            <svg icone="lixeira"></svg>
          </button>
        </div>
      } @empty {
        <div class="vazio">
          <strong>Nada salvo ainda</strong>
          <span class="texto-pequeno">
            Use o botão “Salvar” em um texto, trecho de código ou demo para encontrá-lo aqui depois. Fica guardado
            só neste navegador.
          </span>
        </div>
      }
    </div>
  `,
})
export class Salvos {
  protected readonly ui = inject(InterfaceService);
  private readonly estudo = inject(EstudoService);

  private readonly botaoFechar = viewChild.required<ElementRef<HTMLButtonElement>>('fechar');

  protected readonly itens = computed(() =>
    this.estudo
      .salvos()
      .map((salvo) => ({ salvo, ficha: this.estudo.descreverSalvo(salvo)! }))
      .filter((item) => item.ficha),
  );

  constructor() {
    setTimeout(() => this.botaoFechar().nativeElement.focus());
  }

  protected remover(item: Salvo): void {
    this.estudo.alternarSalvo(item.tipo, item.id);
  }
}
