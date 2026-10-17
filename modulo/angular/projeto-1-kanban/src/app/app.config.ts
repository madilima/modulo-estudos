import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideSignalFormsConfig } from '@angular/forms/signals';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    // O Signal Forms não coloca classes CSS nos campos por padrão. Aqui criamos uma:
    // "campo-invalido" aparece quando o campo já foi tocado e tem erro.
    provideSignalFormsConfig({
      classes: {
        'campo-invalido': (campo) => campo.state().touched() && campo.state().invalid(),
      },
    }),
  ],
};
