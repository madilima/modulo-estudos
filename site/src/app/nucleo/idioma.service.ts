import { Injectable, signal } from '@angular/core';
import type { Revisor } from './revisor';

export type Idioma = 'pt' | 'en' | 'es';

export const IDIOMAS: { id: Idioma; sigla: string; nome: string }[] = [
  { id: 'pt', sigla: 'PT', nome: 'Português' },
  { id: 'en', sigla: 'EN', nome: 'English' },
  { id: 'es', sigla: 'ES', nome: 'Español' },
];

const CHAVE = 'estudos:idioma';
const SCRIPT = 'https://translate.google.com/translate_a/element.js?cb=iniciarTradutorDoCaderno';

/**
 * Tradução automática pelo tradutor do Google; só os termos que ele erra são
 * escritos à mão, em glossario.ts, e aplicados pelo Revisor.
 * O site é escrito em português; escolher EN ou ES carrega o script do
 * Google, que traduz a página inteira (inclusive o que chega depois, ao
 * trocar de rota). Código, teclas e nomes de arquivo ficam de fora porque
 * levam translate="no".
 *
 * O Google decide o idioma pelo cookie googtrans ("/pt/en"). Voltar ao
 * português apaga o cookie e recarrega: é o único jeito confiável de
 * desfazer a tradução.
 */
@Injectable({ providedIn: 'root' })
export class IdiomaService {
  readonly atual = signal<Idioma>(this.salvo() || 'pt');

  private carregado = false;
  private revisor: Revisor | null = null;

  constructor() {
    const idioma = this.atual();
    if (idioma !== 'pt') this.traduzir(idioma);
  }

  escolher(idioma: Idioma): void {
    if (idioma === this.atual()) return;

    if (idioma === 'pt') {
      this.guardar(null);
      this.apagarCookie();
      window.location.reload();
      return;
    }

    this.guardar(idioma);
    this.atual.set(idioma);
    this.traduzir(idioma);
  }

  private async traduzir(idioma: Exclude<Idioma, 'pt'>): Promise<void> {
    // Antes do Google: o que está no glossário já chega protegido. Vem sob
    // demanda porque quem lê em português não precisa dele; se falhar, a
    // tradução segue sem as correções.
    try {
      this.revisor ??= new (await import('./revisor')).Revisor();
      if (this.atual() !== idioma) return;
      this.revisor.iniciar(idioma);
    } catch (erro) {
      console.warn('Glossário da tradução indisponível', erro);
    }

    document.cookie = 'googtrans=/pt/' + idioma + '; path=/';

    // Script já na página: basta trocar o idioma no seletor (escondido) do Google.
    const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
    if (combo) {
      combo.value = idioma;
      combo.dispatchEvent(new Event('change'));
      return;
    }

    if (this.carregado) return;
    this.carregado = true;

    const janela = window as unknown as Record<string, unknown>;
    janela['iniciarTradutorDoCaderno'] = () => {
      const google = janela['google'] as {
        translate: { TranslateElement: new (opcoes: object, id: string) => unknown };
      };
      new google.translate.TranslateElement(
        { pageLanguage: 'pt', includedLanguages: 'en,es', autoDisplay: false },
        'tradutor-google',
      );
    };

    const alvo = document.createElement('div');
    alvo.id = 'tradutor-google';
    alvo.hidden = true;
    document.body.appendChild(alvo);

    const script = document.createElement('script');
    script.src = SCRIPT;
    script.async = true;
    document.body.appendChild(script);
  }

  private apagarCookie(): void {
    const expirado = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    const host = window.location.hostname;
    document.cookie = expirado;
    document.cookie = expirado + '; domain=' + host;
    document.cookie = expirado + '; domain=.' + host;
  }

  private salvo(): Idioma | null {
    try {
      const valor = window.localStorage.getItem(CHAVE);
      return valor === 'en' || valor === 'es' ? valor : null;
    } catch {
      return null;
    }
  }

  private guardar(idioma: Idioma | null): void {
    try {
      if (idioma) window.localStorage.setItem(CHAVE, idioma);
      else window.localStorage.removeItem(CHAVE);
    } catch {
      /* sem armazenamento a escolha vale só para esta visita */
    }
  }
}
