import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Coluna, PRIORIDADES, Tarefa } from '../../modelos';
import { PrazoPipe } from '../../pipes/prazo-pipe';
import { situacaoPrazo } from '../../utils/datas';

/** Um cartão do quadro. Só mostra dados e avisa o pai (componente "de apresentação"). */
@Component({
  selector: 'app-cartao-tarefa',
  imports: [PrazoPipe, DatePipe],
  templateUrl: './cartao-tarefa.html',
  styleUrl: './cartao-tarefa.css',
  host: { '[attr.data-prioridade]': 'tarefa().prioridade' },
})
export class CartaoTarefa {
  readonly tarefa = input.required<Tarefa>();
  readonly hoje = input.required<Date>();
  /** Colunas vizinhas, para os botões de mover pelo teclado (undefined = não há). */
  readonly anterior = input<Coluna>();
  readonly proxima = input<Coluna>();

  readonly editar = output<void>();
  readonly remover = output<void>();
  readonly mover = output<Coluna>();

  protected readonly rotuloPrioridade = computed(
    () => PRIORIDADES.find((p) => p.valor === this.tarefa().prioridade)?.rotulo ?? '',
  );

  protected readonly situacao = computed(() =>
    this.tarefa().coluna === 'feito' ? 'concluida' : situacaoPrazo(this.tarefa().prazo, this.hoje()),
  );
}
