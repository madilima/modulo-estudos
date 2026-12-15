// Interceptor que faz o papel do servidor: toda requisição para /api/... é respondida aqui,
// sem sair do navegador. Os componentes e serviços usam o HttpClient normalmente:
// para trocar por uma API de verdade, basta tirar este interceptor do app.config.ts.
import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { mergeMap, of, throwError, timer } from 'rxjs';
import { LATENCIA_API } from '../compartilhado/tokens';
import { BancoFalso, RespostaFalsa } from './banco-falso';

/** Liga/desliga a "instabilidade" (40% das requisições falham com 503), para testar erros e retry. */
@Service()
export class ConfiguracaoApiFalsa {
  readonly instavel = signal(false);
}

export const backendFalsoInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('/api/')) return next(req);

  const banco = inject(BancoFalso);
  const latencia = inject(LATENCIA_API);
  const configuracao = inject(ConfiguracaoApiFalsa);

  const url = new URL(req.urlWithParams, 'http://api.falsa');
  const token = req.headers.get('Authorization')?.replace(/^Bearer\s+/, '') ?? null;

  // ⚠️ Tudo acontece DENTRO do timer, ou seja, só quando alguém se inscreve (subscribe).
  // Assim o "servidor" se comporta como uma requisição HTTP de verdade:
  // - sem subscribe, nada é enviado (Observables do HttpClient são "frios");
  // - cada nova tentativa do retry() é processada de novo (e pode dar certo desta vez).
  return timer(latencia).pipe(
    mergeMap(() => {
      const resposta: RespostaFalsa =
        configuracao.instavel() && Math.random() < 0.4
          ? { status: 503, corpo: { mensagem: 'Serviço indisponível (instabilidade simulada).' } }
          : banco.tratar(req.method, url.pathname, url.searchParams, req.body, token);

      // structuredClone: quem chamou recebe uma CÓPIA, como aconteceria com um JSON vindo da rede
      const corpo = structuredClone(resposta.corpo);
      return resposta.status < 400
        ? of(new HttpResponse({ status: resposta.status, body: corpo, url: req.url }))
        : throwError(() => new HttpErrorResponse({ status: resposta.status, error: corpo, url: req.url }));
    }),
  );
};
