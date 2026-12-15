import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatProgressBar } from '@angular/material/progress-bar';
import { Router } from '@angular/router';
import { USUARIOS_TESTE } from '../../api/dados-iniciais';
import { PROVEDORES_FORMULARIO } from '../../compartilhado/formulario-material';
import { Sessao } from '../../auth/sessao';
import { ErroApi } from '../../modelos';

@Component({
  selector: 'app-entrar',
  imports: [
    ReactiveFormsModule,
    MatCard,
    MatCardContent,
    MatFormField,
    MatLabel,
    MatError,
    MatInput,
    MatSuffix,
    MatButton,
    MatIconButton,
    MatIcon,
    MatProgressBar,
  ],
  // providers no componente: só esta tela (e o que estiver dentro dela) recebe esta configuração
  providers: PROVEDORES_FORMULARIO,
  templateUrl: './entrar.html',
  styleUrl: './entrar.scss',
})
export default class Entrar {
  private readonly sessao = inject(Sessao);
  private readonly router = inject(Router);

  /** Query params: ?voltarPara=/chamados/3 e ?motivo=expirou */
  readonly voltarPara = input<string>();
  readonly motivo = input<string>();

  protected readonly formulario = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required],
  });

  protected readonly enviando = signal(false);
  protected readonly erro = signal('');
  protected readonly mostrarSenha = signal(false);

  /** Contas de teste (só existem no backend falso). */
  protected readonly contasTeste = USUARIOS_TESTE.filter((u) => u.id === 1 || u.id === 3);

  protected preencher(email: string, senha: string) {
    this.formulario.setValue({ email, senha });
    this.erro.set('');
  }

  protected entrar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { email, senha } = this.formulario.getRawValue();
    this.enviando.set(true);
    this.erro.set('');

    this.sessao.entrar(email, senha).subscribe({
      next: () => this.router.navigateByUrl(this.voltarPara() || '/painel'),
      error: (erro: HttpErrorResponse) => {
        this.erro.set((erro.error as ErroApi | null)?.mensagem ?? 'Não foi possível entrar.');
        this.enviando.set(false);
      },
    });
  }
}
