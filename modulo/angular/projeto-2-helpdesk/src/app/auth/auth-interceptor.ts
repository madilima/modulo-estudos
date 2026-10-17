import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Sessao } from './sessao';

/** Coloca "Authorization: Bearer <token>" em toda chamada à nossa API (menos no login). */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Sessao).token();
  if (!token || !req.url.startsWith('/api/') || req.url === '/api/login') return next(req);

  // Requisições são IMUTÁVEIS: clone() cria uma cópia com o cabeçalho a mais
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
