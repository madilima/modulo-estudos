import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ComunidadeCard } from '../../components/comunidade-card/comunidade-card';
import { Icone } from '../../components/icone/icone';
import { Janela } from '../../components/janela/janela';
import { Topo } from '../../components/topo/topo';
import { Comunidade } from '../../models/comunidade';
import { ComunidadeService } from '../../services/comunidade.service';
import { mensagemDeErro } from '../../shared/erro';

const POR_PAGINA = 12;

@Component({
  selector: 'app-comunidades',
  imports: [FormsModule, Topo, ComunidadeCard, Icone, Janela],
  templateUrl: './comunidades.html',
  styleUrl: './comunidades.css',
})
export class Comunidades implements OnInit {
  private readonly comunidadeService = inject(ComunidadeService);

  public readonly comunidades = signal<Comunidade[]>([]);
  public readonly total = signal(0);
  public readonly temMais = signal(false);
  public readonly carregando = signal(false);
  public readonly erro = signal<string | null>(null);
  /** Id da comunidade com o botão Entrar/Sair em andamento. */
  public readonly salvandoId = signal<number | null>(null);

  public busca = '';
  private pagina = 0;

  public ngOnInit(): void {
    this.buscar();
  }

  /** Começa a lista de novo com o texto da busca. */
  public buscar(): void {
    this.pagina = 0;
    this.comunidades.set([]);
    this.carregar();
  }

  public carregar(): void {
    this.carregando.set(true);
    this.erro.set(null);

    this.comunidadeService.listar(this.busca.trim(), this.pagina, POR_PAGINA).subscribe({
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

  public entrarOuSair(comunidade: Comunidade): void {
    this.salvandoId.set(comunidade.id);
    this.erro.set(null);

    if (comunidade.membro) {
      this.comunidadeService.sair(comunidade.id).subscribe({
        next: () => {
          this.atualizar({ ...comunidade, membro: false, totalMembros: comunidade.totalMembros - 1 });
        },
        error: (erro: HttpErrorResponse) => this.mostrarErro(erro),
      });
    } else {
      this.comunidadeService.entrar(comunidade.id).subscribe({
        next: (atualizada) => this.atualizar(atualizada),
        error: (erro: HttpErrorResponse) => this.mostrarErro(erro),
      });
    }
  }

  private atualizar(atualizada: Comunidade): void {
    this.salvandoId.set(null);
    this.comunidades.set(this.comunidades().map((c) => (c.id === atualizada.id ? atualizada : c)));
  }

  private mostrarErro(erro: HttpErrorResponse): void {
    this.salvandoId.set(null);
    this.erro.set(mensagemDeErro(erro, 'Não foi possível concluir a ação.'));
  }
}
