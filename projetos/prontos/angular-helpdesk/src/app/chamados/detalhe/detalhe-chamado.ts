import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, linkedSignal, signal } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatButtonToggle, MatButtonToggleChange, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { ChamadosApi } from '../../api/chamados-api';
import { Sessao } from '../../auth/sessao';
import { RotuloPipe } from '../../compartilhado/rotulo-pipe';
import { Selo } from '../../compartilhado/selo';
import { prazoSla, slaEstourado } from '../../compartilhado/sla';
import { TempoRelativoPipe } from '../../compartilhado/tempo-relativo-pipe';
import { RELOGIO } from '../../compartilhado/tokens';
import { Chamado, ErroApi, STATUS, StatusChamado } from '../../modelos';

@Component({
  selector: 'app-detalhe-chamado',
  imports: [
    DatePipe,
    RouterLink,
    ReactiveFormsModule,
    MatButton,
    MatButtonToggleGroup,
    MatButtonToggle,
    MatFormField,
    MatLabel,
    MatError,
    MatInput,
    MatIcon,
    MatProgressBar,
    RotuloPipe,
    TempoRelativoPipe,
    Selo,
  ],
  templateUrl: './detalhe-chamado.html',
  styleUrl: './detalhe-chamado.scss',
})
export class DetalheChamado {
  private readonly api = inject(ChamadosApi);
  private readonly avisos = inject(MatSnackBar);
  private readonly relogio = inject(RELOGIO);
  protected readonly sessao = inject(Sessao);

  /** Vem do chamadoResolver (resolve: { chamado: ... }). */
  readonly chamado = input.required<Chamado>();

  /** Começa com o que veio do resolver e é trocado pelas respostas da API depois de cada ação. */
  protected readonly atual = linkedSignal(() => this.chamado());

  protected readonly opcoesStatus = STATUS;
  protected readonly ocupado = signal(false);
  protected readonly prazo = computed(() => prazoSla(this.atual()));
  protected readonly estourado = computed(() => slaEstourado(this.atual(), this.relogio()));
  protected readonly souResponsavel = computed(() => this.atual().responsavelNome === this.sessao.usuario()?.nome);

  // ⚠️ Precisa de um FormGroup + [formGroup] no <form>: sem ele, nenhuma diretiva trata o
  // (ngSubmit) e o navegador faz um envio "de verdade", recarregando a página.
  protected readonly formComentario = new FormGroup({
    texto: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(1000)] }),
  });

  protected assumir() {
    this.executar(this.api.alterar(this.atual().id, { assumir: true }), 'Chamado assumido.');
  }

  protected mudarStatus(evento: MatButtonToggleChange) {
    const status = evento.value as StatusChamado;
    this.executar(this.api.alterar(this.atual().id, { status }), 'Status atualizado.');
  }

  protected comentar(diretiva: FormGroupDirective) {
    if (this.formComentario.invalid) return; // o mat-error aparece sozinho depois do envio
    const texto = this.formComentario.controls.texto.value.trim();
    // resetForm() (da diretiva) também zera o "enviado"; só reset() deixaria o campo vazio em vermelho
    this.executar(this.api.comentar(this.atual().id, texto), 'Comentário enviado.', () => diretiva.resetForm());
  }

  /** Faz a chamada, mostra o "carregando", atualiza o chamado na tela e avisa o resultado. */
  private executar(requisicao: Observable<Chamado>, sucesso: string, depois?: () => void) {
    this.ocupado.set(true);
    requisicao.subscribe({
      next: (atualizado) => {
        this.atual.set(atualizado);
        this.ocupado.set(false);
        this.avisos.open(sucesso, undefined, { duration: 2500 });
        depois?.();
      },
      error: (erro: HttpErrorResponse) => {
        this.ocupado.set(false);
        const mensagem = (erro.error as ErroApi | null)?.mensagem ?? 'Não foi possível salvar.';
        this.avisos.open(mensagem, 'OK', { duration: 5000 });
        // Se a troca de status falhou, o toggle volta para o valor real
        this.atual.set({ ...this.atual() });
      },
    });
  }
}
