import { HttpErrorResponse } from '@angular/common/http';

/**
 * Pega a mensagem de erro que a API mandou.
 * Se a API não mandou nenhuma, usa a mensagem padrão.
 */
export function mensagemDeErro(erro: HttpErrorResponse, padrao: string): string {
  if (erro.status === 0) {
    return 'Não foi possível conectar ao servidor. Tente novamente em instantes.';
  }
  return erro.error?.mensagem ?? padrao;
}

/** Erros de validação por campo. Ex.: { email: 'E-mail inválido' } */
export function errosDosCampos(erro: HttpErrorResponse): Record<string, string> {
  return erro.error?.campos ?? {};
}
