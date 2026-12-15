import { CdkDrag, CdkDragDrop, CdkDragPlaceholder, CdkDropList } from '@angular/cdk/drag-drop';
import { Component, computed, input, output } from '@angular/core';
import { Coluna, ColunaId, COLUNAS, Tarefa } from '../../modelos';
import { CartaoTarefa } from '../cartao-tarefa/cartao-tarefa';

/** O que a coluna avisa ao pai quando uma tarefa é solta ou movida pelos botões. */
export interface PedidoMover {
  id: string;
  coluna: ColunaId;
  /** Id da tarefa que deve ficar logo depois (null = fim da coluna). */
  antesDe: string | null;
}

@Component({
  selector: 'app-coluna-quadro',
  imports: [CdkDropList, CdkDrag, CdkDragPlaceholder, CartaoTarefa],
  templateUrl: './coluna-quadro.html',
  styleUrl: './coluna-quadro.css',
  host: { '[class.cheia]': 'cheia()' },
})
export class ColunaQuadro {
  readonly coluna = input.required<Coluna>();
  /** Tarefas que passaram pelos filtros. */
  readonly tarefas = input.required<Tarefa[]>();
  /** Quantas tarefas a coluna tem de verdade (com ou sem filtro), para o limite. */
  readonly total = input.required<number>();
  readonly hoje = input.required<Date>();

  readonly mover = output<PedidoMover>();
  readonly editar = output<Tarefa>();
  readonly remover = output<Tarefa>();

  protected readonly cheia = computed(() => {
    const limite = this.coluna().limite;
    return limite !== undefined && this.total() >= limite;
  });

  protected readonly vizinhas = computed(() => {
    const posicao = COLUNAS.findIndex((c) => c.id === this.coluna().id);
    return { anterior: COLUNAS[posicao - 1], proxima: COLUNAS[posicao + 1] };
  });

  /**
   * O CDK pergunta se o cartão pode entrar nesta coluna enquanto ele é arrastado.
   * Arrow function para o "this" continuar sendo o componente.
   */
  protected readonly podeEntrar = (drag: CdkDrag<Tarefa>) =>
    !this.cheia() || drag.data.coluna === this.coluna().id;

  protected aoSoltar(evento: CdkDragDrop<ColunaId, ColunaId, Tarefa>) {
    const tarefa = evento.item.data;
    const mesmaPosicao = evento.previousContainer === evento.container && evento.previousIndex === evento.currentIndex;
    if (mesmaPosicao) return;

    // currentIndex é a posição na lista VISÍVEL depois de tirar o cartão dela
    const destino = this.tarefas().filter((t) => t.id !== tarefa.id);
    this.mover.emit({
      id: tarefa.id,
      coluna: this.coluna().id,
      antesDe: destino[evento.currentIndex]?.id ?? null,
    });
  }
}
