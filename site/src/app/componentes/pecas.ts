/**
 * Peças de interface que aparecem em mais de uma página. Os seletores são de
 * atributo (`<span sigla>`, `<div progresso>`…) para o HTML final ficar igual
 * ao que o CSS do protótipo Lumina espera, sem elementos a mais no caminho.
 */
import { Component, computed, inject, input } from '@angular/core';
import { DadosService } from '../nucleo/dados.service';
import { EstudoService } from '../nucleo/estudo.service';
import { InterfaceService } from '../nucleo/interface.service';
import { Demo, Material, Topico, TipoSalvo } from '../nucleo/tipos';
import { duracao, plural } from '../nucleo/util';
import { Icone } from './icone';
import { Link } from './link';

const COR_DA_AREA: Record<string, string> = {
  frontend: '',
  web: '',
  backend: 'sigla--roxo',
  dados: 'sigla--rosa',
  fundamentos: 'sigla--neutro',
  extras: 'sigla--vinho',
};

export const ICONE_DA_CATEGORIA: Record<string, string> = {
  jogo: 'jogo',
  animacao: 'brilho',
  'mini-app': 'calculadora',
  pagina: 'janela',
};

// ---------------------------------------------------------------------------
// Sigla: a "moeda" de uma trilha ou linguagem
// ---------------------------------------------------------------------------

@Component({
  selector: 'span[sigla]',
  template: '{{ sigla().sigla }}',
  host: {
    translate: 'no',
    'aria-hidden': 'true',
    '[class]': 'classes()',
  },
})
export class Sigla {
  readonly sigla = input.required<{ sigla: string; area?: string; categoria?: string }>();
  readonly pequena = input(false);

  protected readonly classes = computed(() => {
    const item = this.sigla();
    const classes = ['sigla', COR_DA_AREA[item.area || item.categoria || ''] || ''];
    if (item.sigla.length > 2) classes.push('sigla--longa');
    if (this.pequena()) classes.push('sigla--pequena');
    return classes.join(' ').trim();
  });
}

// ---------------------------------------------------------------------------
// Barra de progresso
// ---------------------------------------------------------------------------

@Component({
  selector: 'div[progresso]',
  host: { class: 'progresso' },
  template: `
    <div class="progresso__legenda">
      <span>{{ legenda() }}</span><strong>{{ pct() }}%</strong>
    </div>
    <div
      class="progresso__trilho"
      role="progressbar"
      aria-valuemin="0"
      aria-valuemax="100"
      [attr.aria-valuenow]="pct()"
      [attr.aria-label]="rotulo() || 'Progresso de leitura'"
    >
      <div
        class="progresso__barra"
        [attr.data-vazio]="pct() === 0 ? '' : null"
        [attr.data-cheio]="pct() === 100 ? '' : null"
        [style.width.%]="pct()"
      ></div>
    </div>
  `,
})
export class Progresso {
  readonly progresso = input.required<{ feitas: number; total: number }>();
  readonly rotulo = input<string>('');

  protected readonly pct = computed(() => {
    const { feitas, total } = this.progresso();
    return total ? Math.round((feitas / total) * 100) : 0;
  });

  protected readonly legenda = computed(
    () => this.rotulo() || this.progresso().feitas + ' de ' + this.progresso().total + ' lidos',
  );
}

// ---------------------------------------------------------------------------
// Botão de salvar (textos, trechos e demos)
// ---------------------------------------------------------------------------

@Component({
  selector: 'button[salvar]',
  imports: [Icone],
  host: {
    type: 'button',
    '[class]': "(classe() || 'botao botao--pequeno') + (salvo() ? ' is-ativo' : '')",
    '[attr.aria-pressed]': 'salvo()',
    '(click)': 'alternar($event)',
  },
  template: `<svg icone="marcador"></svg><span>{{ salvo() ? 'Salvo' : 'Salvar' }}</span>`,
})
export class BotaoSalvar {
  private readonly estudo = inject(EstudoService);
  private readonly ui = inject(InterfaceService);

  readonly salvar = input.required<TipoSalvo>();
  readonly item = input.required<string>();
  readonly classe = input('');

  protected readonly salvo = computed(() => this.estudo.salvo(this.salvar(), this.item()));

  protected alternar(evento: Event): void {
    evento.preventDefault();
    const agora = this.estudo.alternarSalvo(this.salvar(), this.item());
    this.ui.avisar(agora ? 'Guardado nos seus salvos' : 'Removido dos salvos');
  }
}

// ---------------------------------------------------------------------------
// Linha de um texto de estudo (listas de leitura)
//
//     <a [linhaLeitura]="material" [link]="'/leitura/' + material.apelido">
// ---------------------------------------------------------------------------

@Component({
  selector: 'a[linhaLeitura]',
  imports: [Icone],
  host: {
    class: 'leitura-linha',
    '[class.is-lida]': 'lida()',
  },
  template: `
    <span class="leitura-linha__marca" aria-hidden="true">
      @if (lida()) {
        <svg icone="check"></svg>
      }
    </span>
    <span class="leitura-linha__texto">
      <span class="leitura-linha__titulo">{{ linhaLeitura().titulo }}</span>
      @if (comResumo() && linhaLeitura().resumo) {
        <span class="leitura-linha__resumo">{{ linhaLeitura().resumo }}</span>
      }
    </span>
    <span class="leitura-linha__meta">
      @if (trilha(); as trilha) {
        <span class="etiqueta etiqueta--fina">{{ trilha.titulo }}</span>
      }
      @if (linhaLeitura().formato === 'notebook') {
        <span class="etiqueta etiqueta--lilas">Notebook</span>
      }
      <span class="leitura-linha__tempo">{{ tempo() }}</span>
      <svg icone="seta-direita"></svg>
    </span>
    @if (lida()) {
      <span class="so-leitor">(lido)</span>
    }
  `,
})
export class LinhaLeitura {
  private readonly estudo = inject(EstudoService);
  private readonly dados = inject(DadosService);

  readonly linhaLeitura = input.required<Material & { topico?: string }>();
  readonly comResumo = input(true);
  readonly mostrarTrilha = input(false);

  protected readonly lida = computed(() => this.estudo.lida(this.linhaLeitura().apelido));
  protected readonly tempo = computed(() => duracao(this.linhaLeitura().minutos));
  protected readonly trilha = computed(() =>
    this.mostrarTrilha() ? this.dados.topico(this.linhaLeitura().topico) : null,
  );
}

// ---------------------------------------------------------------------------
// Cartão de trilha
// ---------------------------------------------------------------------------

// As curvas da capa: a mesma ideia de gráfico de movimento, em três desenhos.
const CURVAS = [
  'M-5 74C25 74 30 24 58 24s30 46 56 46 26-52 51-52',
  'M-5 62C20 20 40 20 62 46s40 34 58 4 28-30 45-26',
  'M-5 30C20 30 28 78 56 78s30-58 58-58 30 40 51 40',
];

@Component({
  selector: 'article[cartaoTopico]',
  imports: [Icone, Link],
  host: {
    class: 'trilha',
    '[attr.data-area]': 'cartaoTopico().area',
  },
  template: `
    <span class="capa" [attr.data-area]="cartaoTopico().area" aria-hidden="true">
      <svg viewBox="0 0 160 100" preserveAspectRatio="none">
        <path [attr.d]="curva() + 'V105H-5Z'" />
        <path [attr.d]="curva()" />
      </svg>
      <span class="capa__sigla" translate="no">{{ cartaoTopico().sigla }}</span>
    </span>
    <div class="trilha__corpo">
      <div class="trilha__topo">
        <h3 class="titulo-cartao"><a [link]="endereco()">{{ cartaoTopico().titulo }}</a></h3>
        <span class="pilula">{{ textos() }}</span>
      </div>
      <p class="trilha__descricao">{{ cartaoTopico().descricao }}</p>
      <div class="trilha__pe">
        <span class="texto-pequeno">
          <strong>{{ area() }}</strong> ·
          {{ andamento().feitas > 0 ? andamento().feitas + ' de ' + andamento().total + ' lidos' : cartaoTopico().subtitulo }}
        </span>
        <span class="trilha__progresso" aria-hidden="true"><i [style.width.%]="andamento().pct"></i></span>
        <a class="botao-redondo" [link]="endereco()" [attr.aria-label]="acao() + ' ' + cartaoTopico().titulo">
          <svg icone="seta-direita"></svg>
        </a>
      </div>
    </div>
  `,
})
export class CartaoTopico {
  private readonly estudo = inject(EstudoService);
  private readonly dados = inject(DadosService);

  readonly cartaoTopico = input.required<Topico>();

  protected readonly endereco = computed(() => '/trilha/' + this.cartaoTopico().id);
  protected readonly curva = computed(() => CURVAS[Number(this.cartaoTopico().numero) % CURVAS.length]);
  protected readonly textos = computed(() => plural(this.cartaoTopico().materiais.length, 'texto'));
  protected readonly andamento = computed(() => this.estudo.progresso(this.cartaoTopico()));
  protected readonly area = computed(() => {
    const area = this.dados.dados.areas.find((item) => item.id === this.cartaoTopico().area);
    return area ? area.titulo : this.cartaoTopico().area;
  });
  protected readonly acao = computed(() => {
    const andamento = this.andamento();
    const proxima = this.estudo.proxima(this.cartaoTopico());
    if (andamento.feitas > 0 && proxima) return 'Continuar';
    if (andamento.total > 0 && !proxima) return 'Revisar';
    return 'Abrir';
  });
}

// ---------------------------------------------------------------------------
// Cartão de demo (playground)
//
//     <a [cartaoDemo]="demo" [link]="'/jogar/' + demo.id">
// ---------------------------------------------------------------------------

@Component({
  selector: 'a[cartaoDemo]',
  imports: [Icone],
  host: {
    class: 'cartao cartao--link demo',
    '[attr.data-categoria]': 'cartaoDemo().categoria',
  },
  template: `
    <div class="demo__capa" aria-hidden="true">
      <svg [icone]="iconeDaCategoria()"></svg>
      <span class="demo__play"><svg icone="play"></svg></span>
    </div>
    <div class="cartao__corpo">
      <h3 class="titulo-cartao">{{ cartaoDemo().titulo }}</h3>
      <p class="texto-pequeno">{{ cartaoDemo().descricao }}</p>
      <div class="fileira demo__tecnologias" style="--vao: 0.375rem">
        @for (nome of cartaoDemo().tecnologias; track nome) {
          <span class="etiqueta etiqueta--fina">{{ nome }}</span>
        }
      </div>
    </div>
  `,
})
export class CartaoDemo {
  readonly cartaoDemo = input.required<Demo>();

  protected readonly iconeDaCategoria = computed(() => ICONE_DA_CATEGORIA[this.cartaoDemo().categoria] || 'play');
}
