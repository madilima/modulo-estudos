import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Avatar } from '../../../components/avatar/avatar';
import { CabecalhoComunidade } from '../../../components/cabecalho-comunidade/cabecalho-comunidade';
import { Confirmacao } from '../../../components/confirmacao/confirmacao';
import { FormComunidade } from '../../../components/form-comunidade/form-comunidade';
import { Icone } from '../../../components/icone/icone';
import { Janela } from '../../../components/janela/janela';
import { Topo } from '../../../components/topo/topo';
import { Comunidade, SalvarComunidade } from '../../../models/comunidade';
import { Post } from '../../../models/post';
import { UsuarioAdmin, UsuarioResumo } from '../../../models/usuario';
import { AdminService } from '../../../services/admin.service';
import { errosDosCampos, mensagemDeErro } from '../../../shared/erro';
import { nomeDeExibicao } from '../../../shared/texto';

const POSTS_POR_PAGINA = 10;
const MEMBROS_POR_PAGINA = 20;

/** O que está esperando confirmação no card de confirmação. */
type Confirmando =
  | { tipo: 'comunidade' }
  | { tipo: 'membro'; membro: UsuarioResumo }
  | { tipo: 'post'; post: Post };

/** Gerenciar uma comunidade: header (nome, foto, capa), membros e publicações. */
@Component({
  selector: 'app-admin-comunidade',
  imports: [FormsModule, DatePipe, RouterLink, Topo, Janela, CabecalhoComunidade, FormComunidade, Avatar, Icone, Confirmacao],
  templateUrl: './admin-comunidade.html',
  styleUrls: ['../admin.css', './admin-comunidade.css'],
})
export class AdminComunidade implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  public readonly comunidade = signal<Comunidade | null>(null);
  public readonly erro = signal<string | null>(null);
  public readonly aviso = signal<string | null>(null);
  public readonly confirmando = signal<Confirmando | null>(null);

  // Edição do header
  public readonly editando = signal(false);
  public readonly salvando = signal(false);
  public readonly errosForm = signal<Record<string, string>>({});

  // Membros
  public readonly membros = signal<UsuarioResumo[]>([]);
  public readonly paginaMembros = signal(0);
  public readonly totalPaginasMembros = signal(0);

  // Adicionar membro
  public buscaUsuario = '';
  public readonly resultados = signal<UsuarioAdmin[] | null>(null);
  public readonly adicionandoId = signal<number | null>(null);

  // Posts
  public readonly posts = signal<Post[]>([]);
  public readonly totalPosts = signal(0);
  public readonly temMaisPosts = signal(false);
  public readonly carregandoPosts = signal(false);

  public readonly nomeDeExibicao = nomeDeExibicao;

  private comunidadeId = 0;
  private paginaPosts = 0;

  public ngOnInit(): void {
    this.route.paramMap.subscribe((parametros) => this.carregar(Number(parametros.get('id'))));
  }

  public dadosDoForm(c: Comunidade): SalvarComunidade {
    return { nome: c.nome, descricao: c.descricao, imagem: c.imagem, capa: c.capa };
  }

  // ---------- Header ----------

  public abrirEdicao(): void {
    this.errosForm.set({});
    this.editando.set(true);
  }

  public salvar(dados: SalvarComunidade): void {
    this.salvando.set(true);
    this.errosForm.set({});

    this.adminService.editarComunidade(this.comunidadeId, dados).subscribe({
      next: (comunidade) => {
        this.salvando.set(false);
        this.editando.set(false);
        this.comunidade.set(comunidade);
        this.mostrarAviso('Comunidade atualizada.');
      },
      error: (erro: HttpErrorResponse) => {
        this.salvando.set(false);
        const erros = errosDosCampos(erro);
        this.errosForm.set(
          Object.keys(erros).length ? erros : { geral: mensagemDeErro(erro, 'Não foi possível salvar.') },
        );
      },
    });
  }

  // ---------- Membros ----------

  public carregarMembros(pagina: number): void {
    this.adminService.listarMembros(this.comunidadeId, pagina, MEMBROS_POR_PAGINA).subscribe((resposta) => {
      this.membros.set(resposta.content);
      this.paginaMembros.set(resposta.number);
      this.totalPaginasMembros.set(resposta.totalPages);
    });
  }

  public buscarUsuarios(): void {
    const busca = this.buscaUsuario.trim();
    if (!busca) {
      this.resultados.set(null);
      return;
    }

    this.adminService.listarUsuarios(busca, 0, 6).subscribe({
      next: (resposta) => this.resultados.set(resposta.content),
      error: (erro: HttpErrorResponse) => this.erro.set(mensagemDeErro(erro, 'Não foi possível buscar.')),
    });
  }

  public adicionar(usuario: UsuarioAdmin): void {
    this.adicionandoId.set(usuario.id);
    this.erro.set(null);

    this.adminService.adicionarMembro(this.comunidadeId, usuario.id).subscribe({
      next: () => {
        this.adicionandoId.set(null);
        // Tira da lista quem acabou de entrar; se não sobrar ninguém, fecha a lista.
        const restantes = (this.resultados() ?? []).filter((u) => u.id !== usuario.id);
        this.resultados.set(restantes.length ? restantes : null);
        this.alterarTotalMembros(+1);
        this.carregarMembros(this.paginaMembros());
        this.mostrarAviso(usuario.nomeCompleto + ' entrou na comunidade.');
      },
      error: (erro: HttpErrorResponse) => {
        this.adicionandoId.set(null);
        this.erro.set(mensagemDeErro(erro, 'Não foi possível adicionar.'));
      },
    });
  }

  // ---------- Posts ----------

  public carregarPosts(): void {
    this.carregandoPosts.set(true);

    this.adminService.listarPosts(this.comunidadeId, this.paginaPosts, POSTS_POR_PAGINA).subscribe({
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

  // ---------- Confirmações (excluir comunidade, remover membro, excluir post) ----------

  public mensagemConfirmacao(c: Confirmando): string {
    if (c.tipo === 'comunidade') {
      return 'Excluir ' + this.comunidade()!.nome + '? Todas as publicações e a lista de membros serão apagadas. Não dá para desfazer.';
    }
    if (c.tipo === 'membro') {
      return 'Remover ' + c.membro.nomeCompleto + ' da comunidade? As publicações dessa pessoa continuam.';
    }
    return 'Excluir a publicação de ' + c.post.autor.nomeCompleto + '? As curtidas e comentários também serão apagados.';
  }

  public tituloConfirmacao(c: Confirmando): string {
    return { comunidade: 'Excluir comunidade', membro: 'Remover membro', post: 'Excluir publicação' }[c.tipo];
  }

  public confirmar(): void {
    const c = this.confirmando()!;
    this.confirmando.set(null);
    this.erro.set(null);

    if (c.tipo === 'comunidade') {
      this.adminService.excluirComunidade(this.comunidadeId).subscribe({
        next: () => this.router.navigate(['/admin']),
        error: (erro: HttpErrorResponse) => this.erro.set(mensagemDeErro(erro, 'Não foi possível excluir.')),
      });
    } else if (c.tipo === 'membro') {
      this.adminService.removerMembro(this.comunidadeId, c.membro.id).subscribe({
        next: () => {
          this.membros.set(this.membros().filter((m) => m.id !== c.membro.id));
          this.alterarTotalMembros(-1);
          this.mostrarAviso(c.membro.nomeCompleto + ' saiu da comunidade.');
        },
        error: (erro: HttpErrorResponse) => this.erro.set(mensagemDeErro(erro, 'Não foi possível remover.')),
      });
    } else {
      this.adminService.excluirPost(c.post.id).subscribe({
        next: () => {
          this.posts.set(this.posts().filter((p) => p.id !== c.post.id));
          this.totalPosts.set(this.totalPosts() - 1);
          this.mostrarAviso('Publicação excluída.');
        },
        error: (erro: HttpErrorResponse) => this.erro.set(mensagemDeErro(erro, 'Não foi possível excluir.')),
      });
    }
  }

  // ---------- Carregamento ----------

  private carregar(id: number): void {
    this.comunidadeId = id;
    this.paginaPosts = 0;
    this.comunidade.set(null);
    this.posts.set([]);
    this.erro.set(null);
    this.editando.set(false);
    this.resultados.set(null);
    this.buscaUsuario = '';

    this.adminService.buscarComunidade(id).subscribe({
      next: (comunidade) => {
        this.comunidade.set(comunidade);
        this.carregarMembros(0);
        this.carregarPosts();
      },
      error: (erro: HttpErrorResponse) => {
        this.erro.set(mensagemDeErro(erro, 'Não foi possível carregar a comunidade.'));
      },
    });
  }

  private alterarTotalMembros(diferenca: number): void {
    const comunidade = this.comunidade()!;
    this.comunidade.set({ ...comunidade, totalMembros: comunidade.totalMembros + diferenca });
  }

  private mostrarAviso(texto: string): void {
    this.aviso.set(texto);
    setTimeout(() => {
      if (this.aviso() === texto) {
        this.aviso.set(null);
      }
    }, 3000);
  }
}
