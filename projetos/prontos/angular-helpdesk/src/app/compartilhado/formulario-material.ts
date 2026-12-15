import { Provider } from '@angular/core';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';

/**
 * Campos do Material com contorno ("outline") em vez de fundo cinza.
 * Fica nos providers das telas/rotas com formulário, e NÃO no app.config.ts: lá, este import
 * levaria o código do form-field para o bundle inicial (veja "Problemas encontrados" no README).
 */
export const PROVEDORES_FORMULARIO: Provider[] = [
  { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'outline' } },
];
