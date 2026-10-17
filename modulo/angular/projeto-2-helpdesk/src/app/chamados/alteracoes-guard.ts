import { CanDeactivateFn } from '@angular/router';
import { Observable } from 'rxjs';

/** Qualquer componente que queira proteger alterações não salvas implementa isto. */
export interface ComAlteracoes {
  podeSair(): boolean | Observable<boolean>;
}

/** Pergunta antes de sair de uma tela com alterações não salvas. */
export const alteracoesNaoSalvasGuard: CanDeactivateFn<ComAlteracoes> = (componente) => componente.podeSair();
