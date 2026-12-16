import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ComunidadeCard } from '../../../components/comunidade-card/comunidade-card';
import { Confirmacao } from '../../../components/confirmacao/confirmacao';
import { FormComunidade } from '../../../components/form-comunidade/form-comunidade';
import { Icone } from '../../../components/icone/icone';
import { Janela } from '../../../components/janela/janela';
import { Topo } from '../../../components/topo/topo';
import { Comunidade, SalvarComunidade } from '../../../models/comunidade';
import { AdminService } from '../../../services/admin.service';
import { errosDosCampos, mensagemDeErro } from '../../../shared/erro';

const POR_PAGINA = 12;

/** Página inicial do admin: lista, cria e exclui comunidades. */
@Component({
  selector: 'app-admin-comunidades',
  imports: [FormsModule, RouterLink, Topo, Janela, ComunidadeCard, FormComunidade, Confirmacao, Icone],
  templateUrl: './admin-comunidades.html',
  styleUrls: ['../admin.css', './admin-comunidades.css'],
})
export class AdminComunidades implements OnInit {
  private readonly adminService = inject(AdminService);
  private readonly router = inject(Router);

  public readonly comunidades = signal<Comunidade[]>([]);
  public readonly total = signal(0);
  public readonly temMais = signal(false);
  public readonly carregando = signal(false);
  public readonly erro = signal<string | null>(null);

  public readonly criando = signal(false);
  public readonly salvando = signal(false);
  public readonly errosForm = signal<Record<string, string>>({});

  public readonly excluindo = signal<Comunidade | null>(null);

  public busca = '';
  private pagina = 0;

  public ngOnInit(): void {
    this.buscar();
  }

  public buscar(): void {
    this.pagina = 0;
    this.comunidades.set([]);
    this.carregar();
  }

  public carregar(): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.adminService.listarComunidades(this.busca.trim(), this.pagina, POR_PAGINA).subscribe({
      next: (resposta) => {
        this.comunidades.set([...this.comunidades(), ...resposta.content]);
        this.total.set(resposta.totalElements);
        this.temMais.set(!resposta.last);
        this.pagina = this.pagina + 1;
        this.carregando.set(false);
      },
      error: (erro: HttpErrorResponse) => {
        this.carregando.set(false);
        this.erro.set(mensagemDeErro(erro, 'Não foi possível carregar as comunidades.'));
      },
    });
  }

  public abrirCriacao(): void {
    this.errosForm.set({});
    this.criando.set(true);
  }

  /** Cria e já abre a página da comunidade para adicionar membros. */
  public criar(dados: SalvarComunidade): void {
    this.salvando.set(true);
    this.errosForm.set({});

    this.adminService.criarComunidade(dados).subscribe({
      next: (comunidade) => {
        this.salvando.set(false);
        this.router.navigate(['/admin/comunidades', comunidade.id]);
      },
      error: (erro: HttpErrorResponse) => {
        this.salvando.set(false);
        const erros = errosDosCampos(erro);
        this.errosForm.set(
          Object.keys(erros).length ? erros : { geral: mensagemDeErro(erro, 'Não foi possível criar.') },
        );
      },
    });
  }

  public excluir(): void {
    const comunidade = this.excluindo()!;
    this.excluindo.set(null);

    this.adminService.excluirComunidade(comunidade.id).subscribe({
      next: () => {
        this.comunidades.set(this.comunidades().filter((c) => c.id !== comunidade.id));
        this.total.set(this.total() - 1);
      },
      error: (erro: HttpErrorResponse) => {
        this.erro.set(mensagemDeErro(erro, 'Não foi possível excluir a comunidade.'));
      },
    });
  }
}
