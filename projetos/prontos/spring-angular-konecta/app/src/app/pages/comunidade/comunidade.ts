import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AnexarFoto } from '../../components/anexar-foto/anexar-foto';
import { Avatar } from '../../components/avatar/avatar';
import { CabecalhoComunidade } from '../../components/cabecalho-comunidade/cabecalho-comunidade';
import { Confirmacao } from '../../components/confirmacao/confirmacao';
import { Icone } from '../../components/icone/icone';
import { Janela } from '../../components/janela/janela';
import { PostCard } from '../../components/post-card/post-card';
import { Topo } from '../../components/topo/topo';
import { Comunidade as DadosComunidade } from '../../models/comunidade';
import { Post } from '../../models/post';
import { UsuarioResumo } from '../../models/usuario';
import { ComunidadeService } from '../../services/comunidade.service';
import { UsuarioService } from '../../services/usuario.service';
import { errosDosCampos, mensagemDeErro } from '../../shared/erro';
import { nomeDeExibicao, separarTags } from '../../shared/texto';

const POSTS_POR_PAGINA = 10;
const MEMBROS_POR_PAGINA = 12;

interface FormularioPost {
  conteudo: string;
  tags: string;
  imagem: string | null;
}

function formularioVazio(): FormularioPost {
  return { conteudo: '', tags: '', imagem: null };
}

@Component({
  selector: 'app-comunidade',
  imports: [FormsModule, RouterLink, Topo, Janela, CabecalhoComunidade, PostCard, Avatar, Icone, AnexarFoto, Confirmacao],
  templateUrl: './comunidade.html',
  styleUrl: './comunidade.css',
})
export class Comunidade implements OnInit {
  private readonly comunidadeService = inject(ComunidadeService);
  private readonly usuarioService = inject(UsuarioService);
  private readonly route = inject(ActivatedRoute);

  public readonly meuId = signal(0);
  public readonly comunidade = signal<DadosComunidade | null>(null);
  public readonly erro = signal<string | null>(null);
  public readonly salvandoMembro = signal(false);
  public readonly confirmandoSaida = signal(false);

  // Posts
  public readonly posts = signal<Post[]>([]);
  public readonly temMaisPosts = signal(false);
  public readonly carregandoPosts = signal(false);

  // Novo post
  public novoPost = formularioVazio();
  public readonly publicando = signal(false);
  public readonly erroPost = signal<string | null>(null);

  // Membros
  public readonly membros = signal<UsuarioResumo[]>([]);
  public readonly paginaMembros = signal(0);
  public readonly totalPaginasMembros = signal(0);

  public readonly nomeDeExibicao = nomeDeExibicao;

  private comunidadeId = 0;
  private paginaPosts = 0;

  public ngOnInit(): void {
    this.usuarioService.buscarUsuarioLogado().subscribe((eu) => this.meuId.set(eu.id));

    this.route.paramMap.subscribe((parametros) => this.carregar(Number(parametros.get('id'))));
  }

  // ---------- Entrar e sair ----------

  public entrar(): void {
    this.salvandoMembro.set(true);
    this.erro.set(null);

    this.comunidadeService.entrar(this.comunidadeId).subscribe({
      next: (comunidade) => {
        this.salvandoMembro.set(false);
        this.comunidade.set(comunidade);
        this.carregarMembros(0);
      },
      error: (erro: HttpErrorResponse) => this.mostrarErro(erro),
    });
  }

  public sair(): void {
    this.confirmandoSaida.set(false);
    this.salvandoMembro.set(true);
    this.erro.set(null);

    this.comunidadeService.sair(this.comunidadeId).subscribe({
      next: () => {
        this.salvandoMembro.set(false);
        const comunidade = this.comunidade()!;
        this.comunidade.set({ ...comunidade, membro: false, totalMembros: comunidade.totalMembros - 1 });
        this.carregarMembros(0);
      },
      error: (erro: HttpErrorResponse) => this.mostrarErro(erro),
    });
  }

  // ---------- Posts ----------

  public carregarPosts(): void {
    this.carregandoPosts.set(true);

    this.comunidadeService.listarPosts(this.comunidadeId, this.paginaPosts, POSTS_POR_PAGINA).subscribe({
      next: (resposta) => {
        this.posts.set([...this.posts(), ...resposta.content]);
        this.temMaisPosts.set(!resposta.last);
        this.paginaPosts = this.paginaPosts + 1;
        this.carregandoPosts.set(false);
      },
      error: () => this.carregandoPosts.set(false),
    });
  }

  public publicar(): void {
    const conteudo = this.novoPost.conteudo.trim();
    if (!conteudo) {
      return;
    }

    this.publicando.set(true);
    this.erroPost.set(null);

    const post = {
      conteudo,
      visibilidade: 'PUBLICO' as const,
      imagem: this.novoPost.imagem,
      tags: separarTags(this.novoPost.tags),
    };

    this.comunidadeService.publicar(this.comunidadeId, post).subscribe({
      next: (novo) => {
        this.publicando.set(false);
        this.novoPost = formularioVazio();
        this.posts.set([novo, ...this.posts()]);
      },
      error: (erro: HttpErrorResponse) => {
        this.publicando.set(false);
        const erros = errosDosCampos(erro);
        const primeiroErro = Object.values(erros)[0];
        this.erroPost.set(primeiroErro ?? mensagemDeErro(erro, 'Não foi possível publicar.'));
      },
    });
  }

  public atualizarPost(postAtualizado: Post): void {
    this.posts.set(this.posts().map((post) => (post.id === postAtualizado.id ? postAtualizado : post)));
  }

  public removerPost(id: number): void {
    this.posts.set(this.posts().filter((post) => post.id !== id));
  }

  // ---------- Membros ----------

  public carregarMembros(pagina: number): void {
    this.comunidadeService.listarMembros(this.comunidadeId, pagina, MEMBROS_POR_PAGINA).subscribe((resposta) => {
      this.membros.set(resposta.content);
      this.paginaMembros.set(resposta.number);
      this.totalPaginasMembros.set(resposta.totalPages);
    });
  }

  // ---------- Carregamento ----------

  private carregar(id: number): void {
    this.comunidadeId = id;
    this.paginaPosts = 0;
    this.comunidade.set(null);
    this.erro.set(null);
    this.posts.set([]);
    this.novoPost = formularioVazio();

    this.comunidadeService.buscar(id).subscribe({
      next: (comunidade) => {
        this.comunidade.set(comunidade);
        this.carregarPosts();
        this.carregarMembros(0);
      },
      error: (erro: HttpErrorResponse) => {
        this.erro.set(mensagemDeErro(erro, 'Não foi possível carregar a comunidade.'));
      },
    });
  }

  private mostrarErro(erro: HttpErrorResponse): void {
    this.salvandoMembro.set(false);
    this.erro.set(mensagemDeErro(erro, 'Não foi possível concluir a ação.'));
  }
}
