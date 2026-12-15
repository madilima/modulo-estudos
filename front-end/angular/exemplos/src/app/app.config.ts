import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localePt from '@angular/common/locales/pt';
import {
  ApplicationConfig,
  DEFAULT_CURRENCY_CODE,
  LOCALE_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideSignalFormsConfig } from '@angular/forms/signals';
import { NG_STATUS_CLASSES } from '@angular/forms/signals/compat';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { registroInterceptor } from './exemplos/cap05-registro-interceptor';

// Datas, números e moeda no formato brasileiro (pipes date, number, currency...)
registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding: parâmetros da rota chegam nos componentes como input()
    provideRouter(routes, withComponentInputBinding()),
    // O HttpClient já vem pronto; provideHttpClient só é necessário para configurar (aqui, um interceptor)
    provideHttpClient(withInterceptors([registroInterceptor])),
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    { provide: DEFAULT_CURRENCY_CODE, useValue: 'BRL' },
    // Faz o Signal Forms colocar as mesmas classes do Reactive Forms (ng-invalid, ng-touched...)
    provideSignalFormsConfig({ classes: NG_STATUS_CLASSES }),
  ],
};
