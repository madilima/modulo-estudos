import { Injectable, signal } from '@angular/core';

export type Tema = 'claro' | 'escuro';

const CHAVE = 'estudos:tema';
const COR_DA_BARRA: Record<Tema, string> = { claro: '#f2dcee', escuro: '#000e26' };

/**
 * Claro ou escuro. O primeiro tema é aplicado por um script curto no <head>
 * do index.html, antes da primeira pintura (senão quem usa o tema escuro veria
 * um clarão branco); este serviço assume a partir daí. Sem escolha salva, o
 * site acompanha a preferência do sistema.
 */
@Injectable({ providedIn: 'root' })
export class TemaService {
  private readonly sistema = window.matchMedia('(prefers-color-scheme: dark)');

  readonly atual = signal<Tema>(this.salvo() || (this.sistema.matches ? 'escuro' : 'claro'));

  constructor() {
    this.aplicar(this.atual());
    this.sistema.addEventListener('change', () => {
      if (!this.salvo()) this.aplicar(this.sistema.matches ? 'escuro' : 'claro');
    });
  }

  alternar(): void {
    const novo: Tema = this.atual() === 'escuro' ? 'claro' : 'escuro';
    try {
      window.localStorage.setItem(CHAVE, novo);
    } catch {
      /* sem armazenamento o tema vale só para esta visita */
    }
    this.aplicar(novo);
  }

  private salvo(): Tema | null {
    try {
      const valor = window.localStorage.getItem(CHAVE);
      return valor === 'claro' || valor === 'escuro' ? valor : null;
    } catch {
      return null;
    }
  }

  private aplicar(tema: Tema): void {
    document.documentElement.dataset['tema'] = tema;
    const barra = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (barra) barra.content = COR_DA_BARRA[tema];
    this.atual.set(tema);
  }
}
