import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localePt from '@angular/common/locales/pt';
import {
  ApplicationConfig,
  inject,
  LOCALE_ID,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { backendFalsoInterceptor } from './api/backend-falso-interceptor';
import { routes } from './app.routes';
import { authInterceptor } from './auth/auth-interceptor';
import { erroInterceptor } from './auth/erro-interceptor';
import { Sessao } from './auth/sessao';
import { TituloHelpdesk } from './compartilhado/titulo-strategy';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    // A ORDEM importa: a requisição passa por auth -> erro -> backend falso (o "servidor"),
    // e a resposta volta no caminho inverso.
    provideHttpClient(withInterceptors([authInterceptor, erroInterceptor, backendFalsoInterceptor])),
    // Antes da primeira tela: se havia token salvo, descobre quem é o usuário
    provideAppInitializer(() => inject(Sessao).restaurar()),
    { provide: LOCALE_ID, useValue: 'pt-BR' },
    { provide: TitleStrategy, useClass: TituloHelpdesk },
  ],
};
