import { computed, effect, inject, Service, signal } from '@angular/core';
import { tarefasDeExemplo } from '../dados/exemplo';
import { ColunaId, DadosTarefa, Tarefa } from '../modelos';
import { agruparPorColuna, colunaAceita, moverTarefa } from '../utils/quadro';
import { ARMAZENAMENTO, RELOGIO } from './tokens';

export const CHAVE_ARMAZENAMENTO = 'kanban.tarefas.v1';

interface Remocao {
  tarefa: Tarefa;
  posicao: number;
}

/**
 * O estado do quadro. Componentes leem os signals e chamam os métodos;
 * só este serviço altera a lista de tarefas.
 */
@Service()
export class QuadroStore {
  private readonly armazenamento = inject(ARMAZENAMENTO);
  private readonly relogio = inject(RELOGIO);

  private readonly _tarefas = signal<Tarefa[]>(this.carregar());
  private readonly _ultimaRemocao = signal<Remocao | null>(null);

  readonly tarefas = this._tarefas.asReadonly();
  readonly porColuna = computed(() => agruparPorColuna(this._tarefas()));
  readonly ultimaRemovida = computed(() => this._ultimaRemocao()?.tarefa ?? null);

  constructor() {
    // Salva sempre que a lista muda. O effect roda uma vez no início e depois a cada mudança.
    effect(() => {
      this.armazenamento.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(this._tarefas()));
    });
  }

  adicionar(dados: DadosTarefa): Tarefa | null {
    if (!colunaAceita(this._tarefas(), dados.coluna)) return null;
    const nova: Tarefa = { ...dados, id: this.novoId(), criadaEm: this.relogio().toISOString() };
    this._tarefas.update((lista) => [...lista, nova]);
    return nova;
  }

  editar(id: string, dados: DadosTarefa): boolean {
    if (!colunaAceita(this._tarefas(), dados.coluna, id)) return false;
    this._tarefas.update((lista) => lista.map((t) => (t.id === id ? { ...t, ...dados } : t)));
    return true;
  }

  /** Move respeitando o limite da coluna. Devolve false se a coluna estiver cheia. */
  mover(id: string, coluna: ColunaId, antesDe: string | null = null): boolean {
    if (!colunaAceita(this._tarefas(), coluna, id)) return false;
    this._tarefas.update((lista) => moverTarefa(lista, id, coluna, antesDe));
    return true;
  }

  remover(id: string) {
    const lista = this._tarefas();
    const posicao = lista.findIndex((t) => t.id === id);
    if (posicao === -1) return;
    this._ultimaRemocao.set({ tarefa: lista[posicao], posicao });
    this._tarefas.set(lista.filter((t) => t.id !== id));
  }

  /** Coloca a última tarefa removida de volta no mesmo lugar. */
  desfazerRemocao() {
    const remocao = this._ultimaRemocao();
    if (!remocao) return;
    this._tarefas.update((lista) => [
      ...lista.slice(0, remocao.posicao),
      remocao.tarefa,
      ...lista.slice(remocao.posicao),
    ]);
    this._ultimaRemocao.set(null);
  }

  esquecerRemocao() {
    this._ultimaRemocao.set(null);
  }

  limparConcluidas() {
    this._tarefas.update((lista) => lista.filter((t) => t.coluna !== 'feito'));
  }

  restaurarExemplo() {
    this._tarefas.set(tarefasDeExemplo(this.relogio()));
  }

  private carregar(): Tarefa[] {
    const salvo = this.armazenamento.getItem(CHAVE_ARMAZENAMENTO);
    if (salvo === null) return tarefasDeExemplo(this.relogio()); // primeira vez
    try {
      const dados: unknown = JSON.parse(salvo);
      return Array.isArray(dados) ? (dados as Tarefa[]) : [];
    } catch {
      return []; // conteúdo corrompido: começa vazio em vez de quebrar o app
    }
  }

  private novoId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
}
