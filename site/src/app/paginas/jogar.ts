import { Component, ElementRef, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { DomSanitizer, Title } from '@angular/platform-browser';
import { DadosService } from '../nucleo/dados.service';
import { EstudoService } from '../nucleo/estudo.service';
import { Icone } from '../componentes/icone';
import { Link } from '../componentes/link';
import { BotaoSalvar, CartaoDemo, ICONE_DA_CATEGORIA, Progresso } from '../componentes/pecas';
import { PostIts } from '../componentes/postits';

/**
 * O palco do playground (/jogar/flexbox-miau): abre uma demo do repositório
 * dentro de uma moldura (iframe), com reinício, tela cheia e, no caso do
 * jogo, o progresso acompanhado ao vivo.
 *
 * A demo roda como ela é: os arquivos originais (jogos/, animacoes/…) não são
 * copiados nem alterados — o angular.json só os publica debaixo de "repo/".
 */
@Component({
  selector: 'main[pagina-jogar]',
  imports: [Icone, Link, Progresso, BotaoSalvar, CartaoDemo, PostIts],
  templateUrl: './jogar.html',
  host: { id: 'conteudo' },
})
export class PaginaJogar {
  protected readonly dados = inject(DadosService);
  private readonly estudo = inject(EstudoService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly titulo = inject(Title);

  /** Vem da rota: /jogar/:demo */
  readonly demo = input.required<string>();

  protected readonly icones = ICONE_DA_CATEGORIA;

  private readonly moldura = viewChild<ElementRef<HTMLElement>>('moldura');

  protected readonly ficha = computed(() => this.dados.demo(this.demo()));
  protected readonly categoria = computed(() =>
    this.dados.dados.categoriasDeDemo.find((item) => item.id === this.ficha()?.categoria),
  );
  protected readonly ehJogo = computed(() => this.ficha()?.categoria === 'jogo');

  /** O endereço da demo vem do índice gerado pelo próprio site. */
  protected readonly endereco = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(this.ficha()?.url || 'about:blank'),
  );

  /** Cada "Iniciar"/"Reiniciar" monta a moldura de novo (a chave muda). */
  protected readonly rodada = signal(0);
  protected readonly rodando = signal(false);
  protected readonly status = signal('Carregando');

  protected readonly resolvidos = computed(() => this.estudo.resolvidosNoJogo(this.ficha()?.progresso?.chave));

  /** As próximas da mesma categoria, dando a volta no fim da lista. */
  protected readonly sugestoes = computed(() => {
    const demo = this.ficha();
    if (!demo) return [];
    const mesma = this.dados.dados.demos.filter((item) => item.categoria === demo.categoria);
    const outras = mesma.filter((item) => item.id !== demo.id);
    const posicao = mesma.findIndex((item) => item.id === demo.id);
    return outras.slice(posicao).concat(outras.slice(0, posicao)).slice(0, 3);
  });

  constructor() {
    effect(() => {
      const demo = this.ficha();
      this.titulo.setTitle(demo ? demo.titulo + ' · Playground · Caderno Tech' : 'Demo não encontrada · Caderno Tech');
      // Algumas demos disparam caixas de diálogo ao carregar: essas esperam um clique.
      if (demo && !demo.iniciarComClique) this.carregar();
      else {
        this.rodando.set(false);
        this.status.set('Em espera');
      }
    });
  }

  protected carregar(): void {
    this.status.set('Carregando');
    this.rodando.set(true);
    this.rodada.update((n) => n + 1);
  }

  protected carregou(quadro: HTMLIFrameElement): void {
    this.status.set('Rodando');
    // O teclado vai direto para a demo (o jogo é todo digitado).
    try {
      quadro.contentWindow?.focus();
    } catch {
      /* demo de outra origem: o clique dentro dela resolve */
    }
  }

  protected telaCheia(): void {
    const url = this.ficha()?.url || '';
    const moldura = this.moldura()?.nativeElement;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (moldura?.requestFullscreen) moldura.requestFullscreen().catch(() => window.open(url, '_blank', 'noopener'));
    else window.open(url, '_blank', 'noopener');
  }
}
