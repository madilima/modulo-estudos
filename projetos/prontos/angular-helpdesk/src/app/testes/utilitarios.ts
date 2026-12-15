// Peças reaproveitadas pelos testes.
import { Provider } from '@angular/core';
import { ARMAZENAMENTO, LATENCIA_API, RELOGIO } from '../compartilhado/tokens';

/** Data fixa: 17/10/2026 às 10h (horário local). */
export const AGORA = new Date(2026, 9, 17, 10, 0);

/** Um localStorage em memória. */
export function armazenamentoFalso() {
  const dados = new Map<string, string>();
  return {
    getItem: (chave: string) => dados.get(chave) ?? null,
    setItem: (chave: string, valor: string) => void dados.set(chave, valor),
    removeItem: (chave: string) => void dados.delete(chave),
  };
}

/** Providers comuns: armazenamento em memória, relógio parado e API sem atraso. */
export function provedoresDeTeste(agora: () => Date = () => AGORA): Provider[] {
  return [
    { provide: ARMAZENAMENTO, useValue: armazenamentoFalso() },
    { provide: RELOGIO, useValue: agora },
    { provide: LATENCIA_API, useValue: 0 },
  ];
}
