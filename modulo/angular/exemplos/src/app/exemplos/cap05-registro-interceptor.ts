// Capítulo 5: interceptor funcional. Toda requisição do HttpClient passa por aqui.
// Usos comuns: colocar o token de login, mostrar "carregando", tratar erros num lugar só.
// Este só registra método, URL, status e tempo de cada requisição.
import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { tap } from 'rxjs';

export interface RegistroRequisicao {
  metodo: string;
  url: string;
  status: number | string;
  ms: number;
}

@Service()
export class RegistroHttp {
  private readonly _registros = signal<RegistroRequisicao[]>([]);
  readonly registros = this._registros.asReadonly();

  registrar(registro: RegistroRequisicao) {
    // Guarda só as 5 últimas
    this._registros.update((lista) => [registro, ...lista].slice(0, 5));
  }
}

export const registroInterceptor: HttpInterceptorFn = (req, next) => {
  const registro = inject(RegistroHttp);
  const inicio = performance.now();
  const ms = () => Math.round(performance.now() - inicio);

  return next(req).pipe(
    tap({
      next: (evento) => {
        if (evento instanceof HttpResponse) {
          registro.registrar({ metodo: req.method, url: req.urlWithParams, status: evento.status, ms: ms() });
        }
      },
      error: () => registro.registrar({ metodo: req.method, url: req.urlWithParams, status: 'erro', ms: ms() }),
    }),
  );
};
