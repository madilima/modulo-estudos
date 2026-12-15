import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatDialog } from '@angular/material/dialog';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ChamadosApi } from '../../api/chamados-api';
import { confirmar } from '../../compartilhado/confirmar-dialogo';
import { RotuloPipe } from '../../compartilhado/rotulo-pipe';
import { HORAS_SLA } from '../../compartilhado/sla';
import { CATEGORIAS, CategoriaChamado, ErroApi, PRIORIDADES, PrioridadeChamado } from '../../modelos';
import { ComAlteracoes } from '../alteracoes-guard';

@Component({
  selector: 'app-novo-chamado',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormField,
    MatLabel,
    MatHint,
    MatError,
    MatInput,
    MatSelect,
    MatOption,
    MatButton,
    MatButtonToggleGroup,
    MatButtonToggle,
    RotuloPipe,
  ],
  templateUrl: './novo-chamado.html',
  styleUrl: './novo-chamado.scss',
})
export class NovoChamado implements ComAlteracoes {
  private readonly api = inject(ChamadosApi);
  private readonly router = inject(Router);
  private readonly avisos = inject(MatSnackBar);
  private readonly dialogo = inject(MatDialog);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly categorias = CATEGORIAS;
  protected readonly prioridades = PRIORIDADES;
  protected readonly horasSla = HORAS_SLA;

  protected readonly formulario = this.fb.group({
    titulo: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
    // control<T>() deixa o tipo explícito: '' enquanto nada foi escolhido
    categoria: this.fb.control<CategoriaChamado | ''>('', Validators.required),
    prioridade: this.fb.control<PrioridadeChamado>('media'),
    descricao: ['', [Validators.required, Validators.minLength(20), Validators.maxLength(2000)]],
  });

  /** Contadores de caracteres ao vivo (valueChanges -> signal). */
  protected readonly valores = toSignal(this.formulario.valueChanges.pipe(map(() => this.formulario.getRawValue())), {
    initialValue: this.formulario.getRawValue(),
  });

  protected readonly enviando = signal(false);
  protected readonly erroServidor = signal('');
  private salvou = false;

  /** Chamado pelo guard canDeactivate ao tentar sair da página. */
  podeSair() {
    if (this.salvou || !this.formulario.dirty) return true;
    return confirmar(this.dialogo, {
      titulo: 'Descartar o chamado?',
      mensagem: 'Você começou a preencher este chamado. Se sair agora, o que foi digitado será perdido.',
      confirmar: 'Descartar',
      cancelar: 'Continuar editando',
    });
  }

  protected enviar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { titulo, descricao, categoria, prioridade } = this.formulario.getRawValue();
    this.enviando.set(true);
    this.erroServidor.set('');

    this.api.criar({ titulo, descricao, prioridade, categoria: categoria as CategoriaChamado }).subscribe({
      next: (chamado) => {
        this.salvou = true;
        this.avisos.open(`Chamado #${chamado.id} aberto!`, 'OK', { duration: 4000 });
        this.router.navigate(['/chamados', chamado.id]);
      },
      error: (erro: HttpErrorResponse) => {
        const corpo = erro.error as ErroApi | null;
        this.erroServidor.set(corpo?.mensagem ?? 'Não foi possível abrir o chamado.');
        // Erros por campo vindos da API (422) aparecem no próprio campo
        for (const [campo, mensagem] of Object.entries(corpo?.campos ?? {})) {
          this.formulario.get(campo)?.setErrors({ servidor: mensagem });
        }
        this.enviando.set(false);
      },
    });
  }
}
