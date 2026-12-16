import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Avatar } from '../../components/avatar/avatar';
import { Campo } from '../../components/campo/campo';
import { FotoPerfil } from '../../components/foto-perfil/foto-perfil';
import { Icone } from '../../components/icone/icone';
import { Janela } from '../../components/janela/janela';
import { Polaroid } from '../../components/polaroid/polaroid';
import { PostCard } from '../../components/post-card/post-card';
import { Topo } from '../../components/topo/topo';
import { Post } from '../../models/post';
import { EditarPerfil, PerfilUsuario, UsuarioResumo } from '../../models/usuario';
import { AmizadeService } from '../../services/amizade.service';
import { UsuarioService } from '../../services/usuario.service';
import { errosDosCampos, mensagemDeErro } from '../../shared/erro';
import { calcularIdade, nomeDeExibicao, textoOuNulo } from '../../shared/texto';

const POSTS_POR_PAGINA = 5;
const AMIGOS_POR_PAGINA = 10;

@Component({
  selector: 'app-perfil',
  imports: [FormsModule, DatePipe, RouterLink, Topo, Janela, Campo, FotoPerfil, Avatar, Icone, PostCard, Polaroid],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil implements OnInit {
  private readonly usuarioService = inject(UsuarioService);
  private readonly amizadeService = inject(AmizadeService);
  private readonly route = inject(ActivatedRoute);

  /** Id de quem está logado. */
  public readonly meuId = signal(0);
  public readonly perfil = signal<PerfilUsuario | null>(null);
  public readonly erro = signal<string | null>(null);

  // Diário (posts)
  public readonly posts = signal<Post[]>([]);
  public readonly totalPosts = signal(0);
  public readonly temMaisPosts = signal(false);
  public readonly carregandoPosts = signal(false);

  // Galeria (posts com foto)
  public readonly fotos = signal<Post[]>([]);
  public readonly totalFotos = signal(0);

  // Amigos
  public readonly amigos = signal<UsuarioResumo[]>([]);
  public readonly totalAmigos = signal(0);
  public readonly paginaAmigos = signal(0);
  public readonly totalPaginasAmigos = signal(0);

  // Edição do perfil
  public readonly editando = signal(false);
  public readonly salvando = signal(false);
  public readonly errosEdicao = signal<Record<string, string>>({});
  public edicao: EditarPerfil = { nomeCompleto: '', apelido: '', imagemPerfil: null, descricao: '' };

  // Pedido de amizade
  public readonly solicitacaoEnviada = signal(false);
  public readonly erroAmizade = signal<string | null>(null);

  public readonly nomeDeExibicao = nomeDeExibicao;

  private perfilId = 0;
  private paginaPosts = 0;

  public ngOnInit(): void {
    this.usuarioService.buscarUsuarioLogado().subscribe((eu) => {
      this.meuId.set(eu.id);

      // /perfil mostra o meu perfil; /perfil/5 mostra o perfil do usuário 5.
      this.route.paramMap.subscribe((parametros) => {
        const id = parametros.get('id');
        if (id) {
          this.carregarPerfil(Number(id));
        } else {
          this.carregarPerfil(eu.id);
        }
      });
    });
  }

  public ehMeuPerfil(): boolean {
    return this.perfil()?.id === this.meuId();
  }

  public idade(): number {
    return calcularIdade(this.perfil()!.dataNascimento);
  }

  // ---------- Diário ----------

  public carregarPosts(): void {
    this.carregandoPosts.set(true);

    this.usuarioService.listarPosts(this.perfilId, this.paginaPosts, POSTS_POR_PAGINA).subscribe({
      next: (resposta) => {
        this.posts.set([...this.posts(), ...resposta.content]);
        this.totalPosts.set(resposta.totalElements);
        this.temMaisPosts.set(!resposta.last);
        this.paginaPosts = this.paginaPosts + 1;
        this.carregandoPosts.set(false);
      },
      error: () => this.carregandoPosts.set(false),
    });
  }

  public atualizarPost(postAtualizado: Post): void {
    this.posts.set(this.posts().map((post) => (post.id === postAtualizado.id ? postAtualizado : post)));
  }

  public removerPost(id: number): void {
    this.posts.set(this.posts().filter((post) => post.id !== id));
    this.totalPosts.set(this.totalPosts() - 1);

    // Se o post tinha foto, tira da galeria também.
    const tinhaFoto = this.fotos().some((foto) => foto.id === id);
    if (tinhaFoto) {
      this.fotos.set(this.fotos().filter((foto) => foto.id !== id));
      this.totalFotos.set(this.totalFotos() - 1);
    }
  }

  // ---------- Amigos ----------

  public carregarAmigos(pagina: number): void {
    this.usuarioService.listarAmigos(this.perfilId, pagina, AMIGOS_POR_PAGINA).subscribe((resposta) => {
      this.amigos.set(resposta.content);
      this.totalAmigos.set(resposta.totalElements);
      this.paginaAmigos.set(resposta.number);
      this.totalPaginasAmigos.set(resposta.totalPages);
    });
  }

  public adicionarAmigo(): void {
    this.erroAmizade.set(null);

    this.amizadeService.enviarSolicitacao(this.perfilId).subscribe({
      next: () => this.solicitacaoEnviada.set(true),
      error: (erro: HttpErrorResponse) => {
        this.erroAmizade.set(mensagemDeErro(erro, 'Não foi possível enviar a solicitação.'));
      },
    });
  }

  // ---------- Edição ----------

  public editar(): void {
    const perfil = this.perfil()!;
    this.edicao = {
      nomeCompleto: perfil.nomeCompleto,
      apelido: perfil.apelido ?? '',
      imagemPerfil: perfil.imagemPerfil,
      descricao: perfil.descricao ?? '',
    };
    this.errosEdicao.set({});
    this.editando.set(true);
  }

  public mostrarErroDaFoto(mensagem: string): void {
    this.errosEdicao.set({ imagemPerfil: mensagem });
  }

  public salvar(): void {
    this.salvando.set(true);
    this.errosEdicao.set({});

    const dados: EditarPerfil = {
      nomeCompleto: this.edicao.nomeCompleto.trim(),
      apelido: textoOuNulo(this.edicao.apelido),
      imagemPerfil: textoOuNulo(this.edicao.imagemPerfil),
      descricao: textoOuNulo(this.edicao.descricao),
    };

    this.usuarioService.editarPerfil(dados).subscribe({
      next: (usuario) => {
        this.salvando.set(false);
        this.editando.set(false);
        // Junta os dados novos com o que já tinha (ex.: o campo "amigo").
        this.perfil.set({ ...this.perfil()!, ...usuario });
      },
      error: (erro: HttpErrorResponse) => {
        this.salvando.set(false);
        const erros = errosDosCampos(erro);
        if (Object.keys(erros).length > 0) {
          this.errosEdicao.set(erros);
        } else {
          this.errosEdicao.set({ geral: mensagemDeErro(erro, 'Não foi possível salvar.') });
        }
      },
    });
  }

  // ---------- Carregamento ----------

  private carregarPerfil(id: number): void {
    // Limpa tudo do perfil anterior
    this.perfilId = id;
    this.paginaPosts = 0;
    this.perfil.set(null);
    this.erro.set(null);
    this.posts.set([]);
    this.editando.set(false);
    this.solicitacaoEnviada.set(false);
    this.erroAmizade.set(null);

    this.usuarioService.buscarPerfil(id).subscribe({
      next: (perfil) => this.perfil.set(perfil),
      error: (erro: HttpErrorResponse) => {
        this.erro.set(mensagemDeErro(erro, 'Não foi possível carregar o perfil.'));
      },
    });

    this.usuarioService.listarFotos(id).subscribe((resposta) => {
      this.fotos.set(resposta.content);
      this.totalFotos.set(resposta.totalElements);
    });

    this.carregarAmigos(0);
    this.carregarPosts();
  }
}
