import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Avatar } from '../../../components/avatar/avatar';
import { Confirmacao } from '../../../components/confirmacao/confirmacao';
import { Icone } from '../../../components/icone/icone';
import { Janela } from '../../../components/janela/janela';
import { Topo } from '../../../components/topo/topo';
import { Permissoes, UsuarioAdmin } from '../../../models/usuario';
import { AdminService } from '../../../services/admin.service';
import { mensagemDeErro } from '../../../shared/erro';

const POR_PAGINA = 10;

/** As 4 permissões que o admin liga e desliga. */
const PERMISSOES: { campo: keyof Permissoes; rotulo: string; icone: string }[] = [
  { campo: 'permitePostar', rotulo: 'Postar', icone: 'edit_note' },
  { campo: 'permiteCurtir', rotulo: 'Curtir', icone: 'favorite' },
  { campo: 'permiteComentar', rotulo: 'Comentar', icone: 'chat_bubble' },
  { campo: 'permiteSolicitarAmizade', rotulo: 'Pedir amizade', icone: 'person_add' },
];

@Component({
  selector: 'app-admin-usuarios',
  imports: [FormsModule, Topo, Avatar, Icone, Confirmacao, Janela],
  templateUrl: './admin-usuarios.html',
  styleUrls: ['../admin.css', './admin-usuarios.css'],
})
export class AdminUsuarios implements OnInit {
  private readonly adminService = inject(AdminService);

  public readonly permissoes = PERMISSOES;

  public readonly usuarios = signal<UsuarioAdmin[]>([]);
  public readonly total = signal(0);
  public readonly pagina = signal(0);
  public readonly totalPaginas = signal(0);
  public readonly carregando = signal(false);
  public readonly erro = signal<string | null>(null);
  public readonly salvandoId = signal<number | null>(null);
  public readonly excluindo = signal<UsuarioAdmin | null>(null);

  public busca = '';

  public ngOnInit(): void {
    this.carregar(0);
  }

  public carregar(pagina: number): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.adminService.listarUsuarios(this.busca.trim(), pagina, POR_PAGINA).subscribe({
      next: (resposta) => {
        this.usuarios.set(resposta.content);
        this.total.set(resposta.totalElements);
        this.pagina.set(resposta.number);
        this.totalPaginas.set(resposta.totalPages);
        this.carregando.set(false);
      },
      error: (erro: HttpErrorResponse) => {
        this.carregando.set(false);
        this.erro.set(mensagemDeErro(erro, 'Não foi possível carregar os usuários.'));
      },
    });
  }

  public alternar(usuario: UsuarioAdmin, campo: keyof Permissoes): void {
    const permissoes: Permissoes = {
      permitePostar: usuario.permitePostar,
      permiteCurtir: usuario.permiteCurtir,
      permiteComentar: usuario.permiteComentar,
      permiteSolicitarAmizade: usuario.permiteSolicitarAmizade,
    };
    permissoes[campo] = !permissoes[campo];

    this.salvandoId.set(usuario.id);
    this.erro.set(null);

    this.adminService.alterarPermissoes(usuario.id, permissoes).subscribe({
      next: (atualizado) => {
        this.salvandoId.set(null);
        this.usuarios.set(this.usuarios().map((u) => (u.id === atualizado.id ? atualizado : u)));
      },
      error: (erro: HttpErrorResponse) => {
        this.salvandoId.set(null);
        this.erro.set(mensagemDeErro(erro, 'Não foi possível alterar a permissão.'));
      },
    });
  }

  public excluir(): void {
    const usuario = this.excluindo()!;
    this.excluindo.set(null);

    this.adminService.excluirUsuario(usuario.id).subscribe({
      next: () => {
        // Se era o último da página, volta uma página.
        const pagina = this.usuarios().length === 1 && this.pagina() > 0 ? this.pagina() - 1 : this.pagina();
        this.carregar(pagina);
      },
      error: (erro: HttpErrorResponse) => {
        this.erro.set(mensagemDeErro(erro, 'Não foi possível excluir o usuário.'));
      },
    });
  }
}
