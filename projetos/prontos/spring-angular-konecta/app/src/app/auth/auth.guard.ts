import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Páginas da rede social: só para quem está logado com a conta normal.
 * Sem login vai para o login; o admin vai para o painel dele.
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.estaLogado()) {
    authService.sair();
    return router.parseUrl('/login');
  }

  if (authService.ehAdmin()) {
    return router.parseUrl('/admin');
  }
  return true;
};

/** Páginas do painel: só para o administrador. Quem é usuário comum volta para o feed. */
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.estaLogado()) {
    authService.sair();
    return router.parseUrl('/login');
  }

  if (!authService.ehAdmin()) {
    return router.parseUrl('/');
  }
  return true;
};
