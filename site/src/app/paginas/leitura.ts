import {
  Component,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { DadosService } from '../nucleo/dados.service';
import { EstudoService } from '../nucleo/estudo.service';
import { InterfaceService } from '../nucleo/interface.service';
import { BlocoDeCodigo, Convertido, EntradaIndice, converter } from '../nucleo/markdown';
import { copiar, duracao } from '../nucleo/util';
import { Icone } from '../componentes/icone';
import { HtmlConfiavel, Link, cliqueEspecial } from '../componentes/link';
import { BotaoSalvar, Progresso, Sigla } from '../componentes/pecas';
import { PostIts } from '../componentes/postits';

type Estado = { tipo: 'carregando' } | { tipo: 'erro' } | { tipo: 'pronto'; convertido: Convertido };

/**
 * Leitura de um texto de estudo (/leitura/<apelido>), com sumário, barra de
 * progresso da rolagem, modo foco, notas do texto e "marcar como lido".
 *
 * O texto não vem no índice: cada um mora em dados/conteudo/<apelido>.json e
 * só é buscado quando alguém abre a leitura.
 */
@Component({
  selector: 'main[pagina-leitura]',
  imports: [Icone, Link, HtmlConfiavel, Progresso, Sigla, BotaoSalvar, PostIts],
  templateUrl: './leitura.html',
  host: {
    id: 'conteudo',
    '(window:scroll)': 'agendarRolagem()',
    '(document:keydown.escape)': 'sairDoFoco()',
  },
})
export class PaginaLeitura {
  protected readonly dados = inject(DadosService);
  protected readonly estudo = inject(EstudoService);
  protected readonly ui = inject(InterfaceService);
  private readonly router = inject(Router);
  private readonly titulo = inject(Title);

  /** Vem da rota: /leitura/:apelido */
  readonly apelido = input.required<string>();

  protected readonly duracao = duracao;

  private readonly artigo = viewChild<ElementRef<HTMLElement>>('artigo');
  private readonly sumario = viewChild<ElementRef<HTMLElement>>('sumario');

  protected readonly ficha = computed(() => this.dados.leitura(this.apelido()));
  protected readonly topico = computed(() => this.dados.topico(this.ficha()?.topico));
  private readonly posicao = computed(
    () => this.topico()?.materiais.findIndex((material) => material.apelido === this.apelido()) ?? -1,
  );
  protected readonly anterior = computed(() => this.topico()?.materiais[this.posicao() - 1] || null);
  protected readonly proxima = computed(() => this.topico()?.materiais[this.posicao() + 1] || null);
  protected readonly lugar = computed(() => this.posicao() + 1 + ' de ' + (this.topico()?.materiais.length || 0));

  protected readonly lida = computed(() => this.estudo.lida(this.apelido()));
  protected readonly andamento = computed(() => {
    const topico = this.topico();
    return topico ? this.estudo.progresso(topico) : { feitas: 0, total: 0, pct: 0 };
  });
  protected readonly github = computed(() => this.dados.github(this.ficha()?.caminho || ''));

  protected readonly estado = signal<Estado>({ tipo: 'carregando' });
  private codigos: BlocoDeCodigo[] = [];

  /** O sumário: o primeiro título costuma ser o do documento, já no cabeçalho. */
  protected readonly sumarioItens = computed(() => {
    const estado = this.estado();
    if (estado.tipo !== 'pronto') return { itens: [] as (EntradaIndice & { nivelVisual: number })[], menor: 2 };

    const entradas = estado.convertido.indice.filter((item, i) => !(i === 0 && item.nivel === 1));
    const menor = entradas.reduce((nivel, item) => Math.min(nivel, item.nivel), 6);
    const itens = entradas
      .filter((item) => item.nivel <= menor + 1)
      .map((item) => ({ ...item, nivelVisual: item.nivel === menor ? 2 : 3 }));
    return { itens, menor };
  });

  protected readonly ativo = signal<string | null>(null);
  protected readonly percorrido = signal(0);
  private agendado = false;

  constructor() {
    // Texto novo (inclusive ao seguir para o próximo): busca, converte e registra a visita.
    effect(() => {
      const apelido = this.apelido();
      const ficha = this.ficha();

      this.titulo.setTitle(ficha ? ficha.titulo + ' · Caderno Tech' : 'Texto não encontrado · Caderno Tech');
      if (!ficha) return;

      untracked(() => {
        this.estudo.registrarVisita(apelido);
        this.estado.set({ tipo: 'carregando' });
        this.ativo.set(null);
      });

      this.dados.conteudo(apelido).then(
        (conteudo) => {
          if (this.apelido() !== apelido) return;
          const convertido = converter(conteudo.markdown, { imagens: conteudo.imagens, links: conteudo.links });
          this.codigos = convertido.codigos;
          this.estado.set({ tipo: 'pronto', convertido });
        },
        () => this.estado.set({ tipo: 'erro' }),
      );
    });

    // Com o texto na tela: vai até a âncora do endereço (#secao), se houver.
    afterRenderEffect(() => {
      if (this.estado().tipo !== 'pronto') return;
      const ancora = decodeURIComponent(window.location.hash.slice(1));
      const alvo = ancora ? document.getElementById(ancora) : null;
      if (alvo) alvo.scrollIntoView();
      else if (!ancora) window.scrollTo({ top: 0 });
      this.atualizarRolagem();
    });

    inject(DestroyRef).onDestroy(() => this.ui.modoFoco.set(false));
  }

  // --- ações ------------------------------------------------------------------------

  protected alternarLida(): void {
    const lida = this.estudo.alternarLida(this.apelido());
    this.ui.avisar(lida ? 'Marcado como lido' : 'Desmarcado');
  }

  protected alternarFoco(): void {
    this.ui.modoFoco.update((valor) => !valor);
  }

  protected sairDoFoco(): void {
    if (this.ui.modoFoco() && !this.ui.cortina()) this.ui.modoFoco.set(false);
  }

  protected irPara(evento: Event, apelido: string): void {
    evento.preventDefault();
    const alvo = document.getElementById(apelido);
    if (!alvo) return;
    alvo.scrollIntoView();
    history.replaceState(history.state, '', window.location.pathname + window.location.search + '#' + apelido);
  }

  /**
   * Cliques dentro do texto convertido: botões dos blocos de código (copiar e
   * rodar), âncoras do próprio texto e links para outros textos do caderno.
   */
  protected async cliqueNoArtigo(evento: MouseEvent): Promise<void> {
    const alvo = evento.target as HTMLElement;

    const botao = alvo.closest<HTMLButtonElement>('.janela--leitura [data-acao]');
    if (botao) {
      const indice = Number(botao.closest<HTMLElement>('[data-codigo]')?.dataset['codigo']);
      const bloco = this.codigos[indice];
      if (!bloco) return;

      if (botao.dataset['acao'] === 'copiar') {
        const deuCerto = await copiar(bloco.codigo);
        botao.textContent = deuCerto ? 'Copiado' : 'Não deu';
        botao.classList.add('is-feito');
        setTimeout(() => {
          botao.textContent = 'Copiar';
          botao.classList.remove('is-feito');
        }, 1600);
      }

      if (botao.dataset['acao'] === 'rodar') {
        this.router.navigate(['/laboratorio'], { queryParams: { de: this.apelido(), c: bloco.codigo } });
      }
      return;
    }

    const link = alvo.closest<HTMLAnchorElement>('a[href]');
    if (!link || cliqueEspecial(evento) || link.target === '_blank') return;

    const href = link.getAttribute('href') || '';
    if (href.startsWith('#')) {
      this.irPara(evento, decodeURIComponent(href.slice(1)));
    } else if (!/^[a-z][a-z0-9+.-]*:/i.test(href)) {
      // Link para outro texto do caderno (o gerador escreve "leitura/<apelido>").
      evento.preventDefault();
      this.router.navigateByUrl('/' + href.replace(/^\.?\//, ''));
    }
  }

  // --- rolagem: barra de progresso e item ativo do sumário ---------------------------

  protected agendarRolagem(): void {
    if (this.agendado) return;
    this.agendado = true;
    requestAnimationFrame(() => {
      this.agendado = false;
      this.atualizarRolagem();
    });
  }

  private atualizarRolagem(): void {
    const artigo = this.artigo()?.nativeElement;
    if (!artigo) return;

    const caixa = artigo.getBoundingClientRect();
    this.percorrido.set(Math.min(1, Math.max(0, (window.innerHeight * 0.5 - caixa.top) / Math.max(1, caixa.height))));

    // O título ativo é o último que já passou do topo da área de leitura.
    let ativo: string | null = null;
    for (const item of this.sumarioItens().itens) {
      const titulo = document.getElementById(item.apelido);
      if (titulo && titulo.getBoundingClientRect().top <= 140) ativo = item.apelido;
    }
    this.ativo.set(ativo);

    const sumario = this.sumario()?.nativeElement;
    const link = ativo ? sumario?.querySelector<HTMLElement>('[aria-current="true"]') : null;
    if (sumario && link) {
      const fora =
        link.offsetTop < sumario.scrollTop || link.offsetTop > sumario.scrollTop + sumario.clientHeight - 40;
      if (fora) sumario.scrollTop = link.offsetTop - sumario.clientHeight / 2;
    }
  }
}
