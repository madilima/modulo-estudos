import { IdiomaTraduzido, corrigir, traduzirTermo } from './glossario';

const MARCA = 'data-glossario';
const DESTAQUES = new Set(['A', 'B', 'DEL', 'EM', 'I', 'STRONG']);

/**
 * Aplica o glossário na página enquanto o tradutor do Google trabalha.
 *
 * Texto original que está no glossário recebe a tradução certa e
 * translate="no", para o Google pular; texto que o Google já traduziu (ele
 * embrulha tudo em <font>) passa pelas correções. Um MutationObserver repete
 * isso no que chega depois, ao trocar de rota.
 *
 * O termo só é protegido quando ocupa o texto inteiro: um translate="no" no
 * meio da frase faz o Google traduzi-la aos pedaços e engolir os espaços.
 */
export class Revisor {
  private idioma: IdiomaTraduzido | null = null;

  /** O português de cada texto trocado, para poder mudar de EN para ES. */
  private readonly trocados = new WeakMap<Text, { original: string; escrito: string }>();

  private readonly observador = new MutationObserver((mudancas) => {
    for (const mudanca of mudancas) {
      if (mudanca.type === 'characterData') this.revisar(mudanca.target);
      else mudanca.addedNodes.forEach((no) => this.revisar(no));
    }
  });

  iniciar(idioma: IdiomaTraduzido): void {
    const primeiraVez = this.idioma === null;
    this.idioma = idioma;
    this.revisar(document.documentElement);
    if (primeiraVez) {
      this.observador.observe(document.documentElement, { childList: true, characterData: true, subtree: true });
    }
  }

  private revisar(raiz: Node): void {
    if (raiz instanceof Text) {
      this.revisarTexto(raiz);
      return;
    }
    // A lista sai pronta antes das trocas: embrulhar um texto mexe na árvore.
    const caminhante = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
    const textos: Text[] = [];
    while (caminhante.nextNode()) textos.push(caminhante.currentNode as Text);
    textos.forEach((texto) => this.revisarTexto(texto));
  }

  private revisarTexto(no: Text): void {
    const pai = no.parentElement;
    if (!pai || !this.idioma || !no.data.trim()) return;
    if (pai.closest('script, style, textarea, svg')) return;

    if (pai.closest('font') || pai.tagName === 'TITLE') {
      const certo = corrigir(no.data, this.idioma);
      if (certo !== no.data) no.data = certo;
      return;
    }

    const protetor = pai.closest('[translate="no"]');
    if (protetor && !protetor.hasAttribute(MARCA)) return;

    if (this.noMeioDaFrase(pai)) return;

    const anterior = this.trocados.get(no);
    const original = anterior && anterior.escrito === no.data ? anterior.original : no.data;
    const termo = traduzirTermo(original, this.idioma);

    if (termo === null) {
      // O Angular pôs outro texto aqui: volta a ser assunto do Google.
      if (anterior) {
        this.trocados.delete(no);
        pai.removeAttribute(MARCA);
        pai.removeAttribute('translate');
      }
      return;
    }

    const escrito = original.match(/^\s*/)![0] + termo + original.match(/\s*$/)![0];
    this.trocados.set(no, { original, escrito });
    if (!anterior) this.proteger(no, pai);
    if (no.data !== escrito) no.data = escrito;
  }

  /** Negrito, itálico ou link cercado de texto: "<strong>Go</strong> é uma linguagem". */
  private noMeioDaFrase(pai: HTMLElement): boolean {
    if (!DESTAQUES.has(pai.tagName) || !pai.parentNode) return false;
    return Array.from(pai.parentNode.childNodes).some((irmao) => irmao instanceof Text && /\p{L}/u.test(irmao.data));
  }

  /** Marca o pai quando o texto está sozinho nele; senão embrulha só o texto. */
  private proteger(no: Text, pai: HTMLElement): void {
    let alvo = pai;
    if (pai.tagName !== 'OPTION' && pai.textContent!.trim() !== no.data.trim()) {
      alvo = document.createElement('span');
      no.replaceWith(alvo);
      alvo.appendChild(no);
    }
    alvo.setAttribute('translate', 'no');
    alvo.setAttribute(MARCA, '');
  }
}
