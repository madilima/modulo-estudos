import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Post, Visibilidade } from '../../models/post';
import { PostService } from '../../services/post.service';
import { errosDosCampos, mensagemDeErro } from '../../shared/erro';
import { nomeDeExibicao } from '../../shared/texto';
import { Avatar } from '../avatar/avatar';
import { Confirmacao } from '../confirmacao/confirmacao';
import { Icone } from '../icone/icone';
import { Janela } from '../janela/janela';
import { Tag } from '../tag/tag';

/**
 * Mostra um post com curtidas e comentários.
 * Quando o post muda, avisa a página pelo (alterado). Quando é excluído, pelo (excluido).
 */
@Component({
  selector: 'app-post-card',
  imports: [FormsModule, DatePipe, RouterLink, Avatar, Confirmacao, Janela, Icone, Tag],
  templateUrl: './post-card.html',
  styleUrl: './post-card.css',
})
export class PostCard {
  private readonly postService = inject(PostService);

  public readonly post = input.required<Post>();
  public readonly usuarioId = input.required<number>();
  public readonly alterado = output<Post>();
  public readonly excluido = output<number>();

  public readonly souAutor = computed(() => this.post().autor.id === this.usuarioId());
  public readonly carregando = signal(false);
  public readonly erro = signal<string | null>(null);
  public readonly confirmandoExclusao = signal(false);

  public comentario = '';

  public readonly nomeDeExibicao = nomeDeExibicao;

  public curtir(): void {
    const post = this.post();
    const requisicao = post.curtidoPorMim
      ? this.postService.descurtir(post.id)
      : this.postService.curtir(post.id);

    this.iniciarCarregamento();
    requisicao.subscribe({
      next: (postAtualizado) => {
        this.carregando.set(false);
        this.alterado.emit(postAtualizado);
      },
      error: (erro: HttpErrorResponse) => this.mostrarErro(erro),
    });
  }

  public alterarVisibilidade(visibilidade: Visibilidade): void {
    this.iniciarCarregamento();
    this.postService.alterarVisibilidade(this.post().id, visibilidade).subscribe({
      next: (postAtualizado) => {
        this.carregando.set(false);
        this.alterado.emit(postAtualizado);
      },
      error: (erro: HttpErrorResponse) => this.mostrarErro(erro),
    });
  }

  /** Chamado quando a pessoa confirma no card de confirmação. */
  public excluir(): void {
    const id = this.post().id;
    this.confirmandoExclusao.set(false);

    this.iniciarCarregamento();
    this.postService.excluir(id).subscribe({
      next: () => {
        this.carregando.set(false);
        this.excluido.emit(id);
      },
      error: (erro: HttpErrorResponse) => this.mostrarErro(erro),
    });
  }

  public comentar(): void {
    const conteudo = this.comentario.trim();
    if (!conteudo) {
      return;
    }

    this.iniciarCarregamento();
    this.postService.comentar(this.post().id, conteudo).subscribe({
      next: (novoComentario) => {
        this.carregando.set(false);
        this.comentario = '';

        const post = this.post();
        this.alterado.emit({ ...post, comentarios: [...post.comentarios, novoComentario] });
      },
      error: (erro: HttpErrorResponse) => this.mostrarErro(erro),
    });
  }

  private iniciarCarregamento(): void {
    this.erro.set(null);
    this.carregando.set(true);
  }

  private mostrarErro(erro: HttpErrorResponse): void {
    this.carregando.set(false);
    const erroDoCampo = errosDosCampos(erro)['conteudo'];
    this.erro.set(erroDoCampo ?? mensagemDeErro(erro, 'Não foi possível concluir a ação.'));
  }
}
