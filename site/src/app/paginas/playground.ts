import { Component, computed, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { DadosService } from '../nucleo/dados.service';
import { EstudoService } from '../nucleo/estudo.service';
import * as Realce from '../nucleo/realce';
import { plural } from '../nucleo/util';
import { Gato, Icone } from '../componentes/icone';
import { HtmlConfiavel, Link } from '../componentes/link';
import { CartaoDemo, ICONE_DA_CATEGORIA, Progresso } from '../componentes/pecas';

// A cena é uma resposta de verdade do jogo: o CSS ao lado é o que deixa os
// gatos exatamente onde estão desenhados.
const CSS_DA_CENA = '#tapete {\n  display: flex;\n  justify-content: space-around;\n  align-items: flex-end;\n}';

/**
 * Playground Interativo — vitrine do que roda dentro do site: o jogo em
 * destaque, a entrada do laboratório de JavaScript e a galeria de demos
 * separada por categoria.
 */
@Component({
  selector: 'main[pagina-playground]',
  imports: [Icone, Gato, Link, HtmlConfiavel, Progresso, CartaoDemo],
  templateUrl: './playground.html',
  host: { id: 'conteudo' },
})
export class PaginaPlayground {
  protected readonly dados = inject(DadosService);
  private readonly estudo = inject(EstudoService);

  protected readonly icones = ICONE_DA_CATEGORIA;
  protected readonly jogo = this.dados.jogo;
  protected readonly resolvidos = computed(() => this.estudo.resolvidosNoJogo(this.jogo?.progresso?.chave));
  protected readonly cena =
    '<div class="janela__barra"><span class="janela__esquerda"><span class="janela__luzes"><i></i><i></i><i></i></span>' +
    '<span class="janela__titulo" translate="no">nivel-07.css</span></span></div>' +
    Realce.bloco(CSS_DA_CENA, 'css', { numeros: false });

  private readonly demos = this.dados.dados.demos;
  private readonly categoriasDeDemo = this.dados.dados.categoriasDeDemo;

  protected readonly placar = {
    numero: plural(this.demos.length, 'demo'),
    sub: this.categoriasDeDemo.length + ' categorias · 1 laboratório',
  };

  protected readonly laboratorio = (() => {
    const exemplos = this.dados.laboratorio;
    const origens = new Set(exemplos.map((exemplo) => exemplo.leitura));
    return { exemplos: plural(exemplos.length, 'exemplo'), resumos: plural(origens.size, 'resumo') };
  })();

  protected readonly categoria = signal('todas');

  protected readonly opcoes = [{ id: 'todas', titulo: 'Tudo' }, ...this.categoriasDeDemo].map((opcao) => ({
    ...opcao,
    total: opcao.id === 'todas' ? this.demos.length : this.demos.filter((demo) => demo.categoria === opcao.id).length,
  }));

  protected readonly galeria = computed(() =>
    this.categoriasDeDemo
      .filter((item) => this.categoria() === 'todas' || item.id === this.categoria())
      .map((item) => ({ ...item, demos: this.demos.filter((demo) => demo.categoria === item.id) })),
  );

  constructor() {
    inject(Title).setTitle('Caderno Tech · Playground Interativo');
  }
}
