import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Mensagem } from '../../models/mensagem';
import { UsuarioResumo } from '../../models/usuario';
import { MensagemService } from '../../services/mensagem.service';
import { UsuarioService } from '../../services/usuario.service';
import { errosDosCampos, mensagemDeErro } from '../../shared/erro';
import { nomeDeExibicao } from '../../shared/texto';
import { Avatar } from '../avatar/avatar';
import { Icone } from '../icone/icone';
import { Janela } from '../janela/janela';

const MENSAGENS_POR_PAGINA = 5;

/** Card com as últimas mensagens e um formulário para mandar mensagem a um amigo ou a quem já conversou. */
@Component({
  selector: 'app-mensagens',
  imports: [FormsModule, DatePipe, RouterLink, Avatar, Icone, Janela],
  templateUrl: './mensagens.html',
  styleUrl: './mensagens.css',
})
export class Mensagens implements OnInit {
  private readonly mensagemService = inject(MensagemService);
  private readonly usuarioService = inject(UsuarioService);

  /** Id do usuário logado, para saber quais mensagens foram enviadas por ele. */
  public readonly usuarioId = input.required<number>();

  public readonly mensagens = signal<Mensagem[]>([]);
  public readonly amigos = signal<UsuarioResumo[]>([]);
  public readonly temMais = signal(false);
  public readonly enviando = signal(false);
  public readonly erro = signal<string | null>(null);

  public destinatarioId: number | null = null;
  public texto = '';

  public readonly nomeDeExibicao = nomeDeExibicao;

  /** Opções do "Enviar para": os amigos e as pessoas das mensagens, sem repetir. */
  public readonly destinatarios = computed(() => {
    const pessoas = [...this.amigos()];
    for (const mensagem of this.mensagens()) {
      const outra = this.outraPessoa(mensagem);
      if (!pessoas.some((pessoa) => pessoa.id === outra.id)) {
        pessoas.push(outra);
      }
    }
    return pessoas;
  });

  private pagina = 0;

  public ngOnInit(): void {
    this.carregarMensagens();

    this.usuarioService.listarAmigos(this.usuarioId(), 0, 100).subscribe((resposta) => {
      this.amigos.set(resposta.content);
    });
  }

  public enviadaPorMim(mensagem: Mensagem): boolean {
    return mensagem.remetente.id === this.usuarioId();
  }

  /** A outra pessoa da conversa (quem não sou eu). */
  public outraPessoa(mensagem: Mensagem): UsuarioResumo {
    if (this.enviadaPorMim(mensagem)) {
      return mensagem.destinatario;
    }
    return mensagem.remetente;
  }

  public responder(mensagem: Mensagem, campo: HTMLInputElement): void {
    this.destinatarioId = mensagem.remetente.id;
    campo.focus();
  }

  public carregarMensagens(): void {
    this.mensagemService.listarTodas(this.pagina, MENSAGENS_POR_PAGINA).subscribe((resposta) => {
      this.mensagens.set([...this.mensagens(), ...resposta.content]);
      this.temMais.set(!resposta.last);
      this.pagina = this.pagina + 1;
    });
  }

  public enviar(): void {
    const conteudo = this.texto.trim();
    if (!this.destinatarioId || !conteudo) {
      return;
    }

    this.erro.set(null);
    this.enviando.set(true);

    this.mensagemService.enviar(this.destinatarioId, conteudo).subscribe({
      next: (mensagem) => {
        this.enviando.set(false);
        this.texto = '';
        this.mensagens.set([mensagem, ...this.mensagens()]);
      },
      error: (erro: HttpErrorResponse) => {
        this.enviando.set(false);
        const erroDoCampo = errosDosCampos(erro)['conteudo'];
        this.erro.set(erroDoCampo ?? mensagemDeErro(erro, 'Não foi possível enviar a mensagem.'));
      },
    });
  }
}
