import { InjectionToken } from '@angular/core';

/** Onde salvar dados no navegador (localStorage). Nos testes, um Map em memória. */
export const ARMAZENAMENTO = new InjectionToken<Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>>(
  'ARMAZENAMENTO',
  { factory: () => localStorage },
);

/** "Que horas são?" injetável, para os testes controlarem o tempo. */
export const RELOGIO = new InjectionToken<() => Date>('RELOGIO', { factory: () => () => new Date() });

/** Atraso simulado da API falsa, em milissegundos (0 nos testes). */
export const LATENCIA_API = new InjectionToken<number>('LATENCIA_API', { factory: () => 400 });
