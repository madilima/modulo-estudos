import { Injectable, effect, signal } from '@angular/core';

export type Idioma = 'en' | 'pt';

/** Um texto nas duas versões: { en: 'Projects', pt: 'Projetos' } */
export type Texto = Record<Idioma, string>;

// Chave nova: a antiga guardava o idioma automaticamente em toda visita (inclusive o inglês
// que vinha do navegador), então ela é ignorada e apagada para que todos comecem em português.
const CHAVE = 'portfolio-idioma-escolhido';
const CHAVE_ANTIGA = 'portfolio-idioma';

const TITULO: Texto = {
  en: 'Maria Pereira | Portfolio',
  pt: 'Maria Pereira | Portfólio',
};

const DESCRICAO: Texto = {
  en: 'Maria Pereira, full stack developer focused on the back end: Java, Spring Boot, SQL and Angular.',
  pt: 'Maria Pereira, desenvolvedora full stack com foco em back-end: Java, Spring Boot, SQL e Angular.',
};

/**
 * Idioma do site. Começa em português; só fica salvo no navegador quando
 * a pessoa escolhe um idioma no menu.
 */
@Injectable({ providedIn: 'root' })
export class IdiomaService {
  readonly atual = signal<Idioma>(idiomaInicial());

  constructor() {
    // Mantém o atributo lang da página, o título da aba e a descrição no idioma atual.
    effect(() => {
      const idioma = this.atual();
      document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en';
      document.title = TITULO[idioma];
      document.querySelector('meta[name="description"]')?.setAttribute('content', DESCRICAO[idioma]);
    });
  }

  /** Troca o idioma por escolha da pessoa e guarda essa escolha para as próximas visitas. */
  definir(idioma: Idioma) {
    this.atual.set(idioma);
    try {
      localStorage.setItem(CHAVE, idioma);
    } catch {
      // navegação privada pode bloquear o localStorage; o site segue funcionando
    }
  }

  /** Devolve a versão do texto no idioma atual. Lê o signal, então o template se atualiza sozinho. */
  tr(texto: Texto): string {
    return texto[this.atual()];
  }
}

function idiomaInicial(): Idioma {
  try {
    localStorage.removeItem(CHAVE_ANTIGA);
    const salvo = localStorage.getItem(CHAVE);
    if (salvo === 'en' || salvo === 'pt') return salvo;
  } catch {
    // sem acesso ao localStorage: começa em português
  }
  return 'pt';
}
