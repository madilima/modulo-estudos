import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { DadosService } from '../nucleo/dados.service';
import * as Realce from '../nucleo/realce';
import { Trecho } from '../nucleo/tipos';
import { normalizar, plural, rolarPara } from '../nucleo/util';
import { Icone } from '../componentes/icone';
import { Janela } from '../componentes/janela';
import { Link } from '../componentes/link';
import { BotaoSalvar } from '../componentes/pecas';

const POR_PAGINA = 8;

const TIPOS = [
  { id: '', titulo: 'Todos' },
  { id: 'trecho', titulo: 'Recortes' },
  { id: 'arquivo', titulo: 'Arquivos completos' },
];

const ORDENS: Record<string, (a: Trecho, b: Trecho) => number> = {
  curtos: (a, b) => a.linhas - b.linhas,
  longos: (a, b) => b.linhas - a.linhas,
  az: (a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR', { numeric: true }),
};

interface Estado {
  ling: string[];
  t: string;
  tipo: string;
  q: string;
  ordem: string;
  p: number;
  s: string;
}

/**
 * Snippets & Exemplos — o catálogo de todos os trechos de código, com filtros
 * combináveis. O estado dos filtros mora na URL, então qualquer recorte pode
 * ser compartilhado:
 *
 *     /snippets?ling=java,go&t=java&tipo=arquivo&q=stream&ordem=curtos&p=2
 *     /snippets?s=<id>        abre direto em um trecho
 */
@Component({
  selector: 'main[pagina-snippets]',
  imports: [Icone, Link, Janela, BotaoSalvar],
  templateUrl: './snippets.html',
  host: { id: 'conteudo' },
})
export class PaginaSnippets {
  protected readonly dados = inject(DadosService);
  private readonly router = inject(Router);
  private readonly rota = inject(ActivatedRoute);

  protected readonly tipos = TIPOS;
  protected readonly plural = plural;
  protected readonly rotulo = Realce.rotulo;

  private readonly trechos = this.dados.dados.trechos;
  protected readonly totalCatalogado = plural(this.trechos.length, 'trecho catalogado', 'trechos catalogados');

  /** Linguagens na ordem do catálogo; as que só existem nos trechos vêm depois. */
  private readonly linguagens = this.dados.dados.linguagens
    .map((linguagem) => linguagem.id)
    .concat(
      this.trechos
        .map((trecho) => trecho.linguagem)
        .filter((id, indice, lista) => lista.indexOf(id) === indice && !this.dados.linguagem(id)),
    );

  private readonly topicosComTrechos = this.dados.dados.topicos.filter((topico) => topico.totalTrechos > 0);
  private readonly ordemDoTopico = new Map(this.dados.dados.topicos.map((topico, indice) => [topico.id, indice]));
  private readonly palheiro = new Map(
    this.trechos.map((trecho) => [trecho.id, normalizar([trecho.titulo, trecho.nota, trecho.arquivo].join(' '))]),
  );

  /** No celular os filtros começam fechados para a lista aparecer primeiro. */
  protected readonly filtrosAbertos = window.matchMedia('(min-width: 72rem)').matches;

  // --- estado ↔ URL ---------------------------------------------------------------------

  private readonly consulta = toSignal(this.rota.queryParamMap, { requireSync: true });

  protected readonly estado = computed<Estado>(() => {
    const c = this.consulta();
    return {
      ling: (c.get('ling') || '').split(',').filter((id) => this.linguagens.includes(id)),
      t: this.dados.topico(c.get('t')) ? (c.get('t') as string) : '',
      tipo: TIPOS.some((tipo) => tipo.id === c.get('tipo')) ? (c.get('tipo') as string) : '',
      q: c.get('q') || '',
      ordem: ORDENS[c.get('ordem') || ''] ? (c.get('ordem') as string) : 'trilha',
      p: Math.max(1, parseInt(c.get('p') || '', 10) || 1),
      s: this.dados.trecho(c.get('s')) ? (c.get('s') as string) : '',
    };
  });

  /** O que está escrito no campo (a URL só muda depois de uma pausa na digitação). */
  protected readonly textoDigitado = signal(this.estado().q);
  private espera = 0;

  private mudar(parcial: Partial<Estado>, opcoes: { subir?: boolean } = {}): void {
    const novo = { ...this.estado(), ...parcial };
    const params: Record<string, string> = {};

    if (novo.s) params['s'] = novo.s;
    if (novo.ling.length) params['ling'] = novo.ling.join(',');
    if (novo.t) params['t'] = novo.t;
    if (novo.tipo) params['tipo'] = novo.tipo;
    if (novo.q.trim()) params['q'] = novo.q.trim();
    if (novo.ordem !== 'trilha') params['ordem'] = novo.ordem;
    if (novo.p > 1) params['p'] = String(novo.p);

    this.router.navigate([], { relativeTo: this.rota, queryParams: params, replaceUrl: true }).then(() => {
      if (opcoes.subir) rolarPara('lista-snippets');
    });
  }

  /** Qualquer mudança de filtro volta para a primeira página e sai do modo "um trecho". */
  private filtrar(parcial: Partial<Estado>): void {
    this.mudar({ ...parcial, p: 1, s: '' });
  }

  // --- filtro e ordenação -----------------------------------------------------------------

  /** Aplica os filtros, opcionalmente ignorando um deles (para as contagens). */
  private aplicar(ignorar?: 'ling' | 't' | 'tipo'): Trecho[] {
    const e = this.estado();
    const termos = normalizar(e.q).split(/\s+/).filter(Boolean);

    return this.trechos.filter(
      (trecho) =>
        (ignorar === 'ling' || e.ling.length === 0 || e.ling.includes(trecho.linguagem)) &&
        (ignorar === 't' || !e.t || trecho.topico === e.t) &&
        (ignorar === 'tipo' || !e.tipo || trecho.tipo === e.tipo) &&
        termos.every((termo) => this.palheiro.get(trecho.id)!.includes(termo)),
    );
  }

  protected readonly encontrados = computed(() => {
    const e = this.estado();
    if (e.s) return [this.dados.trecho(e.s)!];
    const ordem = ORDENS[e.ordem] || ((a: Trecho, b: Trecho) => this.ordemDoTopico.get(a.topico)! - this.ordemDoTopico.get(b.topico)!);
    return this.aplicar().slice().sort(ordem);
  });

  protected readonly paginas = computed(() => Math.max(1, Math.ceil(this.encontrados().length / POR_PAGINA)));
  protected readonly pagina = computed(() => Math.min(this.estado().p, this.paginas()));

  protected readonly daPagina = computed(() =>
    this.encontrados().slice((this.pagina() - 1) * POR_PAGINA, this.pagina() * POR_PAGINA),
  );

  // As contagens de cada grupo consideram os OUTROS filtros ativos: assim o
  // número ao lado de "Go" diz quantos trechos de Go existem no recorte atual.
  protected readonly opcoesDeLinguagem = computed(() => {
    const base = this.aplicar('ling');
    return this.linguagens.map((id) => ({
      id,
      rotulo: Realce.rotulo(id),
      total: base.filter((trecho) => trecho.linguagem === id).length,
      marcada: this.estado().ling.includes(id),
    }));
  });

  protected readonly opcoesDeTipo = computed(() => {
    const base = this.aplicar('tipo');
    return TIPOS.map((tipo) => ({
      ...tipo,
      total: tipo.id ? base.filter((trecho) => trecho.tipo === tipo.id).length : base.length,
    }));
  });

  protected readonly opcoesDeTrilha = computed(() => {
    const base = this.aplicar('t');
    return this.topicosComTrechos.map((topico) => ({
      id: topico.id,
      titulo: topico.titulo,
      total: base.filter((trecho) => trecho.topico === topico.id).length,
    }));
  });

  protected readonly ativos = computed(() => {
    const e = this.estado();
    return e.ling.length + (e.t ? 1 : 0) + (e.tipo ? 1 : 0) + (e.q.trim() ? 1 : 0);
  });

  /** As etiquetas de "Filtros ativos", cada uma removível. */
  protected readonly etiquetas = computed(() => {
    const e = this.estado();
    const lista: { chave: keyof Estado; valor: string; rotulo: string }[] = [];
    e.ling.forEach((id) => lista.push({ chave: 'ling', valor: id, rotulo: Realce.rotulo(id) }));
    if (e.t) lista.push({ chave: 't', valor: '', rotulo: this.dados.topico(e.t)!.titulo });
    if (e.tipo) lista.push({ chave: 'tipo', valor: '', rotulo: TIPOS.find((tipo) => tipo.id === e.tipo)!.titulo });
    if (e.q.trim()) lista.push({ chave: 'q', valor: '', rotulo: '“' + e.q.trim() + '”' });
    return lista;
  });

  /** Janela de páginas em volta da atual, sempre com a primeira e a última. */
  protected readonly numeros = computed(() => {
    const numeros: (number | '…')[] = [];
    for (let n = 1; n <= this.paginas(); n++) {
      if (n === 1 || n === this.paginas() || Math.abs(n - this.pagina()) <= 1) numeros.push(n);
      else if (numeros[numeros.length - 1] !== '…') numeros.push('…');
    }
    return numeros;
  });

  protected readonly exibindo = computed(() => {
    const total = this.encontrados().length;
    const de = (this.pagina() - 1) * POR_PAGINA + 1;
    const ate = Math.min(total, this.pagina() * POR_PAGINA);
    return 'Exibindo ' + de + '–' + ate + ' de ' + total;
  });

  constructor() {
    inject(Title).setTitle('Caderno Tech · Snippets & Exemplos');

    // Veio de um link para um trecho específico: rola até ele.
    effect(() => {
      const alvo = this.estado().s;
      if (alvo) setTimeout(() => rolarPara('s-' + alvo, 'center'));
    });
  }

  // --- eventos ---------------------------------------------------------------------------

  protected alternarLinguagem(id: string, marcada: boolean): void {
    const atual = this.estado().ling;
    this.filtrar({ ling: marcada ? [...atual, id] : atual.filter((item) => item !== id) });
  }

  protected escolherTipo(tipo: string): void {
    this.filtrar({ tipo });
  }

  protected escolherTrilha(id: string): void {
    this.filtrar({ t: this.estado().t === id ? '' : id });
  }

  protected digitar(valor: string): void {
    this.textoDigitado.set(valor);
    clearTimeout(this.espera);
    this.espera = window.setTimeout(() => this.filtrar({ q: valor }), 140);
  }

  protected ordenar(ordem: string): void {
    this.mudar({ ordem, p: 1 });
  }

  protected limpar(): void {
    this.textoDigitado.set('');
    this.filtrar({ ling: [], t: '', tipo: '', q: '' });
  }

  protected remover(chave: keyof Estado, valor: string): void {
    if (chave === 'ling') {
      this.mudar({ ling: this.estado().ling.filter((id) => id !== valor), p: 1 });
      return;
    }
    if (chave === 'q') this.textoDigitado.set('');
    this.mudar({ [chave]: '', p: 1 });
  }

  protected irParaPagina(numero: number): void {
    this.mudar({ p: numero }, { subir: true });
  }

  protected trilhaDe(trecho: Trecho) {
    return this.dados.topico(trecho.topico)!;
  }
}
