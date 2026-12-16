import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

/** Rotas que não precisam de login: entrar e criar conta. */
function ehRotaPublica(metodo: string, url: string): boolean {
  const ehLogin = url === '/api/login';
  const ehCadastro = metodo === 'POST' && url === '/api/usuarios';
  return ehLogin || ehCadastro;
}

/** Coloca o token em todas as chamadas para a API. Se a API responder 401, desloga. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.token();

  if (!token || ehRotaPublica(req.method, req.url)) {
    return next(req);
  }

  const reqComToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` },
  });

  return next(reqComToken).pipe(
    catchError((erro: HttpErrorResponse) => {
      if (erro.status === 401) {
        authService.sair();
        router.navigate(['/login']);
      }
      return throwError(() => erro);
    }),
  );
};
