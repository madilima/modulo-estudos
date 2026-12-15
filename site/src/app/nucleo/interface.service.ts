import { Injectable, signal } from '@angular/core';

export type Cortina = 'busca' | 'salvos' | null;

/**
 * Estado da moldura que qualquer página pode mexer: o aviso rápido no pé da
 * tela, a cortina aberta (busca ou salvos) e o modo foco da leitura.
 */
@Injectable({ providedIn: 'root' })
export class InterfaceService {
  readonly aviso = signal<string | null>(null);
  readonly cortina = signal<Cortina>(null);
  readonly modoFoco = signal(false);

  private relogio = 0;

  /** Mostra uma mensagem curta no pé da tela por alguns segundos. */
  avisar(mensagem: string): void {
    clearTimeout(this.relogio);
    this.aviso.set(mensagem);
    this.relogio = window.setTimeout(() => this.aviso.set(null), 2200);
  }

  abrir(qual: Exclude<Cortina, null>): void {
    this.cortina.set(qual);
  }

  fechar(): void {
    this.cortina.set(null);
  }
}
