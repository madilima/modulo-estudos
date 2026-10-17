import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessaoDemo } from './cursos';

/**
 * Guard funcional: decide se a rota pode abrir.
 * true = pode; um UrlTree = "vá para outra rota no lugar desta".
 */
export const adminGuard: CanActivateFn = (_rota, estado) => {
  if (inject(SessaoDemo).logado()) return true;
  return inject(Router).createUrlTree(['/cap07-rotas'], {
    queryParams: { aviso: 'entre-primeiro', voltarPara: estado.url },
  });
};
