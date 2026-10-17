import { InjectionToken } from '@angular/core';

/**
 * Onde o quadro é salvo. Por padrão, o localStorage do navegador.
 * Nos testes, trocamos por um objeto em memória (providers: [{ provide: ARMAZENAMENTO, useValue: ... }]).
 */
export const ARMAZENAMENTO = new InjectionToken<Pick<Storage, 'getItem' | 'setItem'>>('ARMAZENAMENTO', {
  factory: () => localStorage,
});

/** "Que horas são?" injetável: nos testes, fixamos uma data para os prazos não mudarem. */
export const RELOGIO = new InjectionToken<() => Date>('RELOGIO', {
  factory: () => () => new Date(),
});
