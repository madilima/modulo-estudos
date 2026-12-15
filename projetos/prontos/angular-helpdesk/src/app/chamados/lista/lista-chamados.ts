import { httpResource } from '@angular/common/http';
import { Component, computed, inject, input, linkedSignal, numberAttribute } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatSort, MatSortHeader, Sort } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { Router, RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged, skip } from 'rxjs';
import { Sessao } from '../../auth/sessao';
import { RotuloPipe } from '../../compartilhado/rotulo-pipe';
import { Selo } from '../../compartilhado/selo';
import { slaEstourado } from '../../compartilhado/sla';
import { RELOGIO } from '../../compartilhado/tokens';
import { TempoRelativoPipe } from '../../compartilhado/tempo-relativo-pipe';
import { ChamadoResumo, PaginaChamados, PRIORIDADES, STATUS } from '../../modelos';

/**
 * Lista com filtros, ordenação e paginação. TODO o estado da tela fica na URL
 * (?status=aberto&pagina=2...): dá para recarregar, voltar e mandar o link para alguém.
 * Os query params chegam como input() (withComponentInputBinding).
 */
@Component({
  selector: 'app-lista-chamados',
  imports: [
    RouterLink,
    MatTableModule,
    MatSort,
    MatSortHeader,
    MatPaginator,
    MatFormField,
    MatLabel,
    MatPrefix,
    MatInput,
    MatSelect,
    MatOption,
    MatIcon,
    MatButton,
    MatProgressBar,
    RotuloPipe,
    TempoRelativoPipe,
    Selo,
  ],
  templateUrl: './lista-chamados.html',
  styleUrl: './lista-chamados.scss',
})
export class ListaChamados {
  private readonly router = inject(Router);
  private readonly agora = inject(RELOGIO);
  protected readonly sessao = inject(Sessao);

  // ----- Estado vindo da URL -----
  readonly status = input<string>();
  readonly prioridade = input<string>();
  readonly busca = input<string>();
  readonly pagina = input(1, { transform: (v: unknown) => numberAttribute(v, 1) });
  readonly tamanho = input(10, { transform: (v: unknown) => numberAttribute(v, 10) });
  readonly ordenar = input<string>('atualizadoEm');
  readonly direcao = input<'asc' | 'desc'>('desc');

  protected readonly opcoesStatus = STATUS;
  protected readonly opcoesPrioridade = PRIORIDADES;
  protected readonly colunas = ['id', 'titulo', 'status', 'prioridade', 'solicitante', 'atualizadoEm'];

  // ----- Dados: a requisição é refeita sozinha quando qualquer input muda -----
  protected readonly resultado = httpResource<PaginaChamados>(() => ({
    url: '/api/chamados',
    params: {
      ...(this.status() ? { status: this.status()! } : {}),
      ...(this.prioridade() ? { prioridade: this.prioridade()! } : {}),
      ...(this.busca() ? { busca: this.busca()! } : {}),
      pagina: this.pagina(),
      tamanho: this.tamanho(),
      ordenar: this.ordenar(),
      direcao: this.direcao(),
    },
  }));

  /** Mantém a última página na tela enquanto a próxima carrega (sem "piscar" vazio). */
  protected readonly ultimaPagina = linkedSignal<PaginaChamados | undefined, PaginaChamados | undefined>({
    source: () => (this.resultado.hasValue() ? this.resultado.value() : undefined),
    computation: (nova, anterior) => nova ?? anterior?.value,
  });
  protected readonly linhas = computed(() => this.ultimaPagina()?.itens ?? []);
  protected readonly total = computed(() => this.ultimaPagina()?.total ?? 0);
  protected readonly temFiltro = computed(() => Boolean(this.status() || this.prioridade() || this.busca()));

  // ----- Busca: o campo muda na hora, mas a URL só depois de 400 ms sem digitar -----
  protected readonly textoBusca = linkedSignal(() => this.busca() ?? '');

  constructor() {
    toObservable(this.textoBusca)
      .pipe(skip(1), debounceTime(400), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((texto) => this.navegar({ busca: texto.trim() || null, pagina: null }));
  }

  protected aoDigitar(evento: Event) {
    this.textoBusca.set((evento.target as HTMLInputElement).value);
  }

  protected estourado(chamado: ChamadoResumo) {
    return slaEstourado(chamado, this.agora());
  }

  protected filtrar(campo: 'status' | 'prioridade', valor: string | null) {
    this.navegar({ [campo]: valor || null, pagina: null });
  }

  protected ordenarPor(ordem: Sort) {
    this.navegar({
      ordenar: ordem.direction ? ordem.active : null,
      direcao: ordem.direction || null,
      pagina: null,
    });
  }

  protected mudarPagina(evento: PageEvent) {
    this.navegar({ pagina: evento.pageIndex + 1, tamanho: evento.pageSize });
  }

  protected limparFiltros() {
    this.router.navigate([], { queryParams: {} });
  }

  /** Atualiza só os query params informados (null remove o parâmetro da URL). */
  private navegar(params: Record<string, string | number | null>) {
    this.router.navigate([], { queryParams: params, queryParamsHandling: 'merge' });
  }
}
