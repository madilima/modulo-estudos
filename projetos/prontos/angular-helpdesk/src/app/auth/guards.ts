import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Sessao } from './sessao';

/** Só deixa entrar quem está logado. Os outros vão para o login, lembrando para onde iam. */
export const autenticadoGuard: CanActivateFn = (_rota, estado) => {
  if (inject(Sessao).logado()) return true;
  return inject(Router).createUrlTree(['/entrar'], { queryParams: { voltarPara: estado.url } });
};

/** A tela de login é só para quem NÃO está logado. */
export const visitanteGuard: CanActivateFn = () =>
  inject(Sessao).logado() ? inject(Router).createUrlTree(['/painel']) : true;
