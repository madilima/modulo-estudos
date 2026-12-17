import { Component, ElementRef, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NgTemplateOutlet } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { DadosService } from './nucleo/dados.service';
import { EstudoService } from './nucleo/estudo.service';
import { InterfaceService } from './nucleo/interface.service';
import { TemaService } from './nucleo/tema.service';
import { IDIOMAS, Idioma, IdiomaService } from './nucleo/idioma.service';
import { dataBr, plural, rolarPara } from './nucleo/util';
import { Icone } from './componentes/icone';
import { Link } from './componentes/link';
import { Busca } from './layout/busca';
import { Salvos } from './layout/salvos';
import { SECOES, secaoDoEndereco } from './layout/secoes';

/**
 * A moldura comum a todas as páginas: trilho lateral, topo, rodapé, busca
 * (Ctrl K ou /), painel de salvos e o aviso rápido. Cada página entra no
 * <router-outlet> como um <main> próprio.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgTemplateOutlet, Icone, Link, Busca, Salvos],
  templateUrl: './app.html',
  host: {
    '(document:keydown)': 'teclado($event)',
  },
})
export class App {
  private readonly router = inject(Router);
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly dados = inject(DadosService);
  protected readonly estudo = inject(EstudoService);
  protected readonly tema = inject(TemaService);
  protected readonly idioma = inject(IdiomaService);
  protected readonly idiomas = IDIOMAS;
  protected readonly siglaAtual = computed(() => IDIOMAS.find((opcao) => opcao.id === this.idioma.atual())!.sigla);
  protected readonly ui = inject(InterfaceService);

  protected readonly nome = 'Caderno Tech';
  protected readonly perfil = this.dados.dados.perfil;
  protected readonly secoes = SECOES(this.dados.jogo);
  protected readonly atualizadoEm = dataBr(this.dados.dados.geradoEm);
  protected readonly ano = this.dados.dados.geradoEm.slice(0, 4);

  private readonly endereco = toSignal(
    this.router.events.pipe(
      filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd),
      map((evento) => evento.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly secaoAtual = computed(() =>
    this.ehDeIdioma(this.endereco()) ? 'idiomas' : secaoDoEndereco(this.endereco(), this.dados.jogo),
  );

  /** Trilhas e leituras de idioma acendem "Bônus: Idiomas" no menu, não "Tópicos de Estudo". */
  private ehDeIdioma(url: string): boolean {
    const partes = url.split(/[?#]/)[0].match(/^\/(trilha|leitura)\/([^/]+)/);
    if (!partes) return false;
    const id = decodeURIComponent(partes[2]);
    const trilha = partes[1] === 'trilha' ? id : this.dados.leitura(id)?.topico;
    return this.dados.topico(trilha)?.area === 'idiomas';
  }

  protected readonly escuro = computed(() => this.tema.atual() === 'escuro');
  protected readonly totalSalvos = computed(() => this.estudo.salvos().length);
  protected readonly diasSeguidos = computed(() => plural(this.estudo.sequencia(), 'dia'));
  protected readonly diasNaSemana = computed(() => this.estudo.semana().filter((dia) => dia.total > 0).length);

  protected readonly linguagens = this.dados.dados.linguagens;
  protected readonly totalTrechos = this.dados.dados.trechos.length;
  protected readonly totalTrilhas = this.dados.dados.topicos.length;
  protected readonly trilhasMaiores = this.dados.dados.topicos
    .slice()
    .sort((a, b) => b.materiais.length - a.materiais.length)
    .slice(0, 5);

  /** Quem tinha o foco antes de a cortina abrir, para devolver ao fechar. */
  private focoAnterior: HTMLElement | null = null;
  protected readonly cortinaAberta = signal(false);

  constructor() {
    // Navegou: fecha a cortina (o clique num resultado da busca, por exemplo).
    this.router.events.pipe(filter((evento) => evento instanceof NavigationEnd)).subscribe(() => this.ui.fechar());

    effect(() => {
      const aberta = this.ui.cortina() !== null;
      if (aberta && !this.cortinaAberta()) this.focoAnterior = document.activeElement as HTMLElement | null;
      if (!aberta && this.cortinaAberta()) this.focoAnterior?.focus?.();
      this.cortinaAberta.set(aberta);
      document.body.style.overflow = aberta ? 'hidden' : '';
    });

    effect(() => {
      document.body.classList.toggle('modo-foco', this.ui.modoFoco());
    });
  }

  protected escolherIdioma(evento: Event): void {
    this.idioma.escolher((evento.target as HTMLSelectElement).value as Idioma);
  }

  protected pularParaConteudo(evento: Event): void {
    evento.preventDefault();
    const principal = document.getElementById('conteudo');
    principal?.setAttribute('tabindex', '-1');
    principal?.focus();
    rolarPara('conteudo');
  }

  /** Clicar fora do conteúdo da cortina fecha. */
  protected cliqueNaCortina(evento: MouseEvent): void {
    if (evento.target === evento.currentTarget) this.ui.fechar();
  }

  protected teclado(evento: KeyboardEvent): void {
    if (evento.key === 'Escape' && this.ui.cortina()) {
      this.ui.fechar();
      return;
    }

    this.prenderFoco(evento);

    const alvo = evento.target as HTMLElement;
    const digitando = /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName) || alvo.isContentEditable;

    if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'k') {
      evento.preventDefault();
      this.ui.abrir('busca');
    } else if (evento.key === '/' && !digitando && !this.ui.cortina()) {
      evento.preventDefault();
      this.ui.abrir('busca');
    }
  }

  /** Mantém o Tab circulando dentro do diálogo aberto. */
  private prenderFoco(evento: KeyboardEvent): void {
    if (!this.ui.cortina() || evento.key !== 'Tab') return;

    const cortina = this.elemento.nativeElement.querySelector('.cortina');
    if (!cortina) return;

    const focaveis = Array.from(cortina.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input'));
    if (focaveis.length === 0) return;

    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];

    if (evento.shiftKey && document.activeElement === primeiro) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primeiro.focus();
    }
  }
}
