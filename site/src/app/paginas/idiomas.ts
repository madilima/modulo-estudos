import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { DadosService } from '../nucleo/dados.service';
import { plural } from '../nucleo/util';
import { Icone } from '../componentes/icone';
import { Link } from '../componentes/link';
import { CartaoTopico } from '../componentes/pecas';

/**
 * Bônus: Idiomas — as trilhas de línguas estrangeiras (por enquanto, o
 * espanhol). Ficam aqui, fora da lista de trilhas da página inicial, porque
 * não são programação.
 */
@Component({
  selector: 'main[pagina-idiomas]',
  imports: [CartaoTopico, Icone, Link],
  templateUrl: './idiomas.html',
  host: { id: 'conteudo' },
})
export class PaginaIdiomas {
  private readonly dados = inject(DadosService);

  protected readonly trilhas = this.dados.dados.topicos.filter((topico) => topico.area === 'idiomas');
  protected readonly placar = {
    numero: plural(this.trilhas.length, 'idioma'),
    textos: plural(
      this.trilhas.reduce((soma, topico) => soma + topico.materiais.length, 0),
      'texto',
    ),
  };

  constructor() {
    inject(Title).setTitle('Caderno Tech · Bônus: Idiomas');
  }
}
