import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { map, Observable } from 'rxjs';

export interface DadosConfirmacao {
  titulo: string;
  mensagem: string;
  confirmar: string;
  cancelar?: string;
}

/** Caixa de confirmação reutilizável (MatDialog). Os dados chegam por MAT_DIALOG_DATA. */
@Component({
  selector: 'app-confirmar-dialogo',
  imports: [MatDialogModule, MatButton],
  template: `
    <h2 mat-dialog-title>{{ dados.titulo }}</h2>
    <mat-dialog-content>{{ dados.mensagem }}</mat-dialog-content>
    <mat-dialog-actions align="end">
      <button matButton [mat-dialog-close]="false">{{ dados.cancelar ?? 'Cancelar' }}</button>
      <button matButton="filled" [mat-dialog-close]="true" cdkFocusInitial>{{ dados.confirmar }}</button>
    </mat-dialog-actions>
  `,
})
export class ConfirmarDialogo {
  protected readonly dados = inject<DadosConfirmacao>(MAT_DIALOG_DATA);
}

/** Abre a confirmação e devolve true/false quando ela fecha (Esc ou clique fora = false). */
export function confirmar(dialogo: MatDialog, dados: DadosConfirmacao): Observable<boolean> {
  return dialogo
    .open(ConfirmarDialogo, { data: dados, width: '26rem' })
    .afterClosed()
    .pipe(map((resposta) => resposta === true));
}
