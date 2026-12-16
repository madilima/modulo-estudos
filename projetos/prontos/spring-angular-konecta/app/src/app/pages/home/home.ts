import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AnexarFoto } from '../../components/anexar-foto/anexar-foto';
import { Avatar } from '../../components/avatar/avatar';
import { Icone } from '../../components/icone/icone';
import { Janela } from '../../components/janela/janela';
import { Mensagens } from '../../components/mensagens/mensagens';
import { PostCard } from '../../components/post-card/post-card';
import { Tag } from '../../components/tag/tag';
import { Topo } from '../../components/topo/topo';
import { SolicitacaoAmizade } from '../../models/amizade';
import { Post, TagEmAlta, Visibilidade } from '../../models/post';
import { Usuario } from '../../models/usuario';
import { AmizadeService } from '../../services/amizade.service';
import { PostService } from '../../services/post.service';
import { UsuarioService } from '../../services/usuario.service';
import { errosDosCampos, mensagemDeErro } from '../../shared/erro';
import { separarTags } from '../../shared/texto';

const POSTS_POR_PAGINA = 10;

interface FormularioPost {
  conteudo: string;
  imagem: string | null;
  tags: string;
  visibilidade: Visibilidade;
}

function formularioVazio(): FormularioPost {
  return { conteudo: '', imagem: null, tags: '', visibilidade: 'PUBLICO' };
}

@Component({
  selector: 'app-home',
  imports: [FormsModule, DatePipe, RouterLink, AnexarFoto, Avatar, Icone, Janela, Mensagens, PostCard, Tag, Topo],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly usuarioService = inject(UsuarioService);
  private readonly amizadeService = inject(AmizadeService);
  private readonly postService = inject(PostService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  public readonly usuario = signal<Usuario | null>(null);

  // Solicitações de amizade
  public readonly solicitacoes = signal<SolicitacaoAmizade[]>([]);
  public readonly respondendo = signal(false);
  public readonly erroSolicitacao = signal<string | null>(null);

  // Feed
  public readonly posts = signal<Post[]>([]);
  public readonly temMaisPosts = signal(false);
  public readonly carregandoFeed = signal(false);
  public readonly erroFeed = signal<string | null>(null);
  /** Tag que está filtrando o feed (vem da URL: /?tag=café). */
  public readonly tag = signal<string | null>(null);
  public readonly tagsEmAlta = signal<TagEmAlta[]>([]);

  // Novo post
  public novoPost = formularioVazio();
  public readonly publicando = signal(false);
  public readonly erroPost = signal<string | null>(null);

  private pagina = 0;

  public ngOnInit(): void {
    this.usuarioService.buscarUsuarioLogado().subscribe((usuario) => this.usuario.set(usuario));
    this.carregarSolicitacoes();
    this.carregarTagsEmAlta();

    // Toda vez que a tag da URL muda, recarrega o feed do começo.
    this.route.queryParamMap.subscribe((parametros) => {
      this.tag.set(parametros.get('tag'));
      window.scrollTo({ top: 0 });
      this.recarregarFeed();
    });
  }

  // ---------- Solicitações de amizade ----------

  public aceitar(solicitacao: SolicitacaoAmizade): void {
    this.erroSolicitacao.set(null);
    this.respondendo.set(true);

    this.amizadeService.aceitar(solicitacao.id).subscribe({
      next: () => {
        this.respondendo.set(false);
        this.tirarSolicitacaoDaLista(solicitacao.id);
        // O novo amigo pode ter posts privados, que agora aparecem no feed.
        this.recarregarFeed();
      },
      error: (erro: HttpErrorResponse) => this.mostrarErroSolicitacao(erro),
    });
  }

  public recusar(solicitacao: SolicitacaoAmizade): void {
    this.erroSolicitacao.set(null);
    this.respondendo.set(true);

    this.amizadeService.recusar(solicitacao.id).subscribe({
      next: () => {
        this.respondendo.set(false);
        this.tirarSolicitacaoDaLista(solicitacao.id);
      },
      error: (erro: HttpErrorResponse) => this.mostrarErroSolicitacao(erro),
    });
  }

  private carregarSolicitacoes(): void {
    this.amizadeService.listarSolicitacoes().subscribe((lista) => this.solicitacoes.set(lista));
  }

  private tirarSolicitacaoDaLista(id: number): void {
    this.solicitacoes.set(this.solicitacoes().filter((solicitacao) => solicitacao.id !== id));
  }

  private mostrarErroSolicitacao(erro: HttpErrorResponse): void {
    this.respondendo.set(false);
    this.erroSolicitacao.set(mensagemDeErro(erro, 'Não foi possível responder à solicitação.'));

    // 404 = ela já foi respondida (em outra aba, por exemplo). Atualiza a lista.
    if (erro.status === 404) {
      this.carregarSolicitacoes();
    }
  }

  // ---------- Feed ----------

  public verTodosOsPosts(): void {
    this.router.navigate(['/']);
  }

  public carregarPosts(): void {
    this.carregandoFeed.set(true);
    this.erroFeed.set(null);

    this.postService.listarFeed(this.pagina, POSTS_POR_PAGINA, this.tag()).subscribe({
      next: (resposta) => {
        // Não repete posts que já estão na tela.
        const novos = resposta.content.filter((post) => !this.estaNaTela(post.id));
        this.posts.set([...this.posts(), ...novos]);
        this.temMaisPosts.set(!resposta.last);
        this.pagina = this.pagina + 1;
        this.carregandoFeed.set(false);
      },
      error: () => {
        this.carregandoFeed.set(false);
        this.erroFeed.set('Não foi possível carregar os posts.');
      },
    });
  }

  public atualizarPost(postAtualizado: Post): void {
    this.posts.set(this.posts().map((post) => (post.id === postAtualizado.id ? postAtualizado : post)));
  }

  public removerPost(id: number): void {
    this.posts.set(this.posts().filter((post) => post.id !== id));
    this.carregarTagsEmAlta();
  }

  private recarregarFeed(): void {
    this.posts.set([]);
    this.pagina = 0;
    this.carregarPosts();
  }

  private estaNaTela(id: number): boolean {
    return this.posts().some((post) => post.id === id);
  }

  private carregarTagsEmAlta(): void {
    this.postService.listarTagsEmAlta().subscribe((tags) => this.tagsEmAlta.set(tags));
  }

  // ---------- Novo post ----------

  public trocarVisibilidade(): void {
    if (this.novoPost.visibilidade === 'PUBLICO') {
      this.novoPost.visibilidade = 'PRIVADO';
    } else {
      this.novoPost.visibilidade = 'PUBLICO';
    }
  }

  public publicar(): void {
    const conteudo = this.novoPost.conteudo.trim();
    if (!conteudo) {
      return;
    }

    this.erroPost.set(null);
    this.publicando.set(true);

    const post = {
      conteudo: conteudo,
      visibilidade: this.novoPost.visibilidade,
      imagem: this.novoPost.imagem,
      tags: separarTags(this.novoPost.tags),
    };

    this.postService.publicar(post).subscribe({
      next: (postCriado) => {
        this.publicando.set(false);
        this.novoPost = formularioVazio();
        this.carregarTagsEmAlta();

        // Só mostra no feed se não tiver filtro, ou se o post tiver a tag do filtro.
        const tag = this.tag();
        if (!tag || postCriado.tags.includes(tag)) {
          this.posts.set([postCriado, ...this.posts()]);
        }
      },
      error: (erro: HttpErrorResponse) => {
        this.publicando.set(false);
        this.erroPost.set(this.erroDoPost(erro));
      },
    });
  }

  /** A API pode mandar o erro no conteúdo, na imagem ou nas tags (tags[0], tags[1]...). */
  private erroDoPost(erro: HttpErrorResponse): string {
    const erros = errosDosCampos(erro);
    for (const campo of Object.keys(erros)) {
      if (campo === 'conteudo' || campo === 'imagem' || campo.startsWith('tags')) {
        return erros[campo];
      }
    }
    return mensagemDeErro(erro, 'Não foi possível publicar.');
  }
}
