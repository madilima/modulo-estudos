import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError, retry, throwError, timer } from 'rxjs';
import { ErroApi } from '../modelos';
import { Sessao } from './sessao';

/**
 * Tratamento de erros num lugar só:
 * - GET que falhou por instabilidade (5xx ou sem conexão) é repetido até 2 vezes;
 * - 401 fora do login = sessão expirou: volta para a tela de login;
 * - 5xx e falta de conexão viram um aviso na tela.
 * O erro continua sendo repassado, para quem chamou decidir o que fazer também.
 */
export const erroInterceptor: HttpInterceptorFn = (req, next) => {
  const sessao = inject(Sessao);
  const avisos = inject(MatSnackBar);

  return next(req).pipe(
    retry({
      count: req.method === 'GET' ? 2 : 0,
      delay: (erro: HttpErrorResponse, tentativa) =>
        erro.status >= 500 || erro.status === 0 ? timer(tentativa * 300) : throwError(() => erro),
    }),
    catchError((erro: HttpErrorResponse) => {
      if (erro.status === 401 && req.url !== '/api/login' && sessao.logado()) {
        sessao.sair('expirou');
      } else if (erro.status >= 500 || erro.status === 0) {
        const mensagem = (erro.error as ErroApi | null)?.mensagem ?? 'Sem conexão com o servidor.';
        avisos.open(`Falha de comunicação: ${mensagem}`, 'OK', { duration: 5000 });
      }
      return throwError(() => erro);
    }),
  );
};
