import { HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ChamadosApi } from '../api/chamados-api';
import { Chamado, ErroApi } from '../modelos';

/** Busca o chamado antes de abrir a página. Se não existir (404) ou for de outra pessoa (403), volta para a lista. */
export const chamadoResolver: ResolveFn<Chamado> = (rota) => {
  const router = inject(Router);
  const avisos = inject(MatSnackBar);

  return inject(ChamadosApi)
    .buscar(Number(rota.paramMap.get('id')))
    .pipe(
      catchError((erro: HttpErrorResponse) => {
        const mensagem = (erro.error as ErroApi | null)?.mensagem ?? 'Não foi possível abrir o chamado.';
        avisos.open(mensagem, 'OK', { duration: 5000 });
        return of(new RedirectCommand(router.parseUrl('/chamados')));
      }),
    );
};
