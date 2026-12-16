import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { IdiomaService, Texto } from '../../i18n/idioma';

interface LinkDoMenu {
  id: string;
  nome: Texto;
}

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
  host: { '(document:keydown.escape)': 'fecharMenu()' },
})
export class Menu {
  protected readonly idioma = inject(IdiomaService);

  // Mesma ordem das seções da página
  protected readonly links: LinkDoMenu[] = [
    { id: 'sobre', nome: { en: 'About', pt: 'Sobre' } },
    { id: 'experiencia', nome: { en: 'Experience', pt: 'Experiência' } },
    { id: 'projetos', nome: { en: 'Projects', pt: 'Projetos' } },
    { id: 'educacao', nome: { en: 'Education', pt: 'Formação' } },
    { id: 'contato', nome: { en: 'Contact', pt: 'Contato' } },
  ];

  protected readonly textos = {
    navegacao: { en: 'Main navigation', pt: 'Navegação principal' },
    abrir: { en: 'Open menu', pt: 'Abrir menu' },
    fechar: { en: 'Close menu', pt: 'Fechar menu' },
    idioma: { en: 'Language', pt: 'Idioma' },
  } satisfies Record<string, Texto>;

  protected readonly secaoAtiva = signal('sobre');
  protected readonly menuAberto = signal(false);

  constructor() {
    let observador: IntersectionObserver | undefined;

    // Acende no menu a seção que está passando pelo meio da tela
    // (o jsdom dos testes não tem IntersectionObserver)
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;

      observador = new IntersectionObserver(
        (entradas) => {
          for (const entrada of entradas) {
            if (entrada.isIntersecting) this.secaoAtiva.set(entrada.target.id);
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );

      for (const link of this.links) {
        const secao = document.getElementById(link.id);
        if (secao) observador.observe(secao);
      }
    });

    inject(DestroyRef).onDestroy(() => observador?.disconnect());
  }

  protected alternarMenu() {
    this.menuAberto.update((aberto) => !aberto);
  }

  protected fecharMenu() {
    this.menuAberto.set(false);
  }
}
