import { Component, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DadosService } from '../nucleo/dados.service';
import { InterfaceService } from '../nucleo/interface.service';
import * as Realce from '../nucleo/realce';
import { escapar } from '../nucleo/realce';
import { normalizar } from '../nucleo/util';
import { Icone } from '../componentes/icone';
import { HtmlConfiavel, Link } from '../componentes/link';
import { ICONE_DA_CATEGORIA } from '../componentes/pecas';
import { SECOES } from './secoes';

interface ItemDeBusca {
  grupo: string;
  titulo: string;
  sub: string;
  extra: string;
  link: string;
  icone: string;
  noTitulo: string;
  noResto: string;
}

const ORDEM_DOS_GRUPOS = ['Trilhas', 'Textos', 'Trechos de código', 'Playground'];
const LIMITE_POR_GRUPO = 6;

/** A busca do site (Ctrl K ou /): trilhas, textos, trechos e demos de uma vez. */
@Component({
  selector: 'div[busca]',
  imports: [Icone, Link, HtmlConfiavel],
  host: {
    class: 'busca',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-label': 'Buscar no site',
    '(keydown)': 'tecla($event)',
  },
  template: `
    <div class="busca__campo">
      <svg icone="busca"></svg>
      <input
        #campo
        type="search"
        placeholder="Buscar trilhas, textos, trechos e demos…"
        autocomplete="off"
        spellcheck="false"
        aria-label="Buscar"
        aria-controls="busca-resultados"
        (input)="consulta.set(campo.value)"
      />
      <button type="button" class="tecla" (click)="ui.fechar()">Esc</button>
    </div>
    <div #lista class="busca__resultados" id="busca-resultados" role="listbox">
      @if (!consulta().trim()) {
        <div class="rotulo busca__grupo">Atalhos</div>
        @for (secao of secoes; track secao.id; let i = $index) {
          <a class="busca__item" role="option" [link]="secao.link" [attr.aria-selected]="i === selecionado()">
            <span class="caixa-icone"><svg [icone]="secao.icone"></svg></span>
            <span class="busca__item-texto"><span class="busca__item-titulo">{{ secao.titulo }}</span></span>
          </a>
        }
      } @else if (achados().length === 0) {
        <p class="busca__vazio">Nada encontrado para “{{ consulta().trim() }}”.</p>
      } @else {
        @for (grupo of grupos(); track grupo.nome) {
          <div class="rotulo busca__grupo">{{ grupo.nome }} · {{ grupo.total }}</div>
          @for (item of grupo.itens; track item.link) {
            <a class="busca__item" role="option" [link]="item.link" [attr.aria-selected]="item === visiveis()[selecionado()]">
              <span class="caixa-icone caixa-icone--neutro"><svg [icone]="item.icone"></svg></span>
              <span class="busca__item-texto">
                <span class="busca__item-titulo" [innerHTML]="destacar(item.titulo) | html"></span>
                <span class="busca__item-sub">{{ item.sub }}</span>
              </span>
            </a>
          }
        }
      }
    </div>
    <div class="busca__pe">
      <span><kbd translate="no">↑</kbd> <kbd translate="no">↓</kbd> navegar</span>
      <span><kbd translate="no">Enter</kbd> abrir</span>
      <span>{{ total() }}</span>
    </div>
  `,
})
export class Busca {
  protected readonly ui = inject(InterfaceService);
  private readonly dados = inject(DadosService);
  private readonly router = inject(Router);

  private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');
  private readonly lista = viewChild.required<ElementRef<HTMLElement>>('lista');

  protected readonly secoes = SECOES(this.dados.jogo);
  protected readonly consulta = signal('');
  protected readonly selecionado = signal(0);

  /** O índice é montado na primeira busca: abrir o site não paga por ele. */
  private indice: ItemDeBusca[] | null = null;

  protected readonly achados = computed(() => this.procurar(this.consulta()));

  protected readonly grupos = computed(() =>
    ORDEM_DOS_GRUPOS.map((nome) => {
      const doGrupo = this.achados().filter((item) => item.grupo === nome);
      return { nome, total: doGrupo.length, itens: doGrupo.slice(0, LIMITE_POR_GRUPO) };
    }).filter((grupo) => grupo.total > 0),
  );

  /** Os itens na ordem em que aparecem na tela (para as setas). */
  protected readonly visiveis = computed(() => this.grupos().flatMap((grupo) => grupo.itens));

  protected readonly total = computed(() => {
    if (!this.consulta().trim()) return '';
    const n = this.achados().length;
    return n + (n === 1 ? ' resultado' : ' resultados');
  });

  constructor() {
    effect(() => {
      this.consulta();
      this.selecionado.set(0);
    });
    setTimeout(() => this.campo().nativeElement.focus());
  }

  private montarIndice(): ItemDeBusca[] {
    if (this.indice) return this.indice;

    const itens: Omit<ItemDeBusca, 'noTitulo' | 'noResto'>[] = [];
    const { topicos, trechos, demos } = this.dados.dados;

    topicos.forEach((topico) => {
      itens.push({
        grupo: 'Trilhas',
        titulo: topico.titulo,
        sub: topico.subtitulo,
        extra: topico.destaques.join(' '),
        link: '/trilha/' + topico.id,
        icone: 'trilha',
      });
      topico.materiais.forEach((material) => {
        itens.push({
          grupo: 'Textos',
          titulo: material.titulo,
          sub: topico.titulo + ' · ' + material.grupo,
          extra: material.resumo,
          link: '/leitura/' + material.apelido,
          icone: material.formato === 'notebook' ? 'grafico' : 'livro',
        });
      });
    });

    trechos.forEach((trecho) => {
      itens.push({
        grupo: 'Trechos de código',
        titulo: trecho.titulo,
        sub: Realce.rotulo(trecho.linguagem) + ' · ' + trecho.arquivo.split('/').pop(),
        extra: trecho.nota,
        link: '/snippets?s=' + encodeURIComponent(trecho.id),
        icone: 'chaves',
      });
    });

    demos.forEach((demo) => {
      itens.push({
        grupo: 'Playground',
        titulo: demo.titulo,
        sub: demo.tecnologias.join(' · '),
        extra: demo.descricao,
        link: '/jogar/' + demo.id,
        icone: ICONE_DA_CATEGORIA[demo.categoria] || 'play',
      });
    });

    this.indice = itens.map((item) => ({
      ...item,
      noTitulo: normalizar(item.titulo),
      noResto: normalizar(item.sub + ' ' + item.extra),
    }));
    return this.indice;
  }

  private procurar(consulta: string): ItemDeBusca[] {
    const termos = normalizar(consulta).split(/\s+/).filter(Boolean);
    if (termos.length === 0) return [];

    return this.montarIndice()
      .map((item) => {
        let pontos = 0;
        for (const termo of termos) {
          const noTitulo = item.noTitulo.indexOf(termo);
          if (noTitulo === 0) pontos += 6;
          else if (noTitulo > 0) pontos += item.noTitulo[noTitulo - 1] === ' ' ? 4 : 3;
          else if (item.noResto.indexOf(termo) !== -1) pontos += 1;
          else return null; // todos os termos precisam aparecer
        }
        if (item.grupo === 'Trilhas') pontos += 2;
        return { item, pontos };
      })
      .filter((achado): achado is { item: ItemDeBusca; pontos: number } => achado !== null)
      .sort((a, b) => b.pontos - a.pontos || a.item.titulo.localeCompare(b.item.titulo, 'pt-BR'))
      .map((achado) => achado.item);
  }

  /** Marca no título os pedaços que casaram com a busca. */
  protected destacar(titulo: string): string {
    const termos = normalizar(this.consulta()).split(/\s+/).filter(Boolean);
    const base = normalizar(titulo);

    // A normalização pode mudar o tamanho do texto (ligaduras, por exemplo);
    // nesse caso raro, o título vai sem destaque em vez de destacar errado.
    if (base.length !== titulo.length) return escapar(titulo);

    const marcas = new Array<boolean>(titulo.length).fill(false);
    termos.forEach((termo) => {
      let de = base.indexOf(termo);
      while (de !== -1) {
        for (let i = de; i < de + termo.length; i++) marcas[i] = true;
        de = base.indexOf(termo, de + termo.length);
      }
    });

    let html = '';
    let aberto = false;
    for (let i = 0; i < titulo.length; i++) {
      if (marcas[i] && !aberto) html += '<mark>';
      if (!marcas[i] && aberto) html += '</mark>';
      aberto = marcas[i];
      html += escapar(titulo[i]);
    }
    return html + (aberto ? '</mark>' : '');
  }

  protected tecla(evento: KeyboardEvent): void {
    const total = this.consulta().trim() ? this.visiveis().length : this.secoes.length;
    if (total === 0) return;

    if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
      evento.preventDefault();
      const passo = evento.key === 'ArrowDown' ? 1 : -1;
      this.selecionado.set((this.selecionado() + passo + total) % total);
      setTimeout(() =>
        this.lista().nativeElement.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' }),
      );
    } else if (evento.key === 'Enter' && document.activeElement === this.campo().nativeElement) {
      const alvo = this.consulta().trim() ? this.visiveis()[this.selecionado()]?.link : this.secoes[this.selecionado()]?.link;
      if (alvo) {
        this.ui.fechar();
        this.router.navigateByUrl(alvo);
      }
    }
  }
}
