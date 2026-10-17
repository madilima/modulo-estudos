import { CdkTrapFocus } from '@angular/cdk/a11y';
import { Component, inject, input, linkedSignal, output } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  maxLength,
  minLength,
  ReadonlyFieldState,
  required,
  validate,
} from '@angular/forms/signals';
import { QuadroStore } from '../../estado/quadro-store';
import { COLUNAS, ColunaId, DadosTarefa, Prioridade, PRIORIDADES, Tarefa } from '../../modelos';
import { paraISODia } from '../../utils/datas';
import { colunaAceita, lerEtiquetas } from '../../utils/quadro';

/** O modelo do formulário: igual à tarefa, mas as etiquetas são um texto "a, b, c". */
interface ModeloFormulario {
  titulo: string;
  descricao: string;
  prioridade: Prioridade;
  prazo: string;
  etiquetas: string;
  coluna: ColunaId;
}

function paraModelo(tarefa: Tarefa | null): ModeloFormulario {
  if (!tarefa) {
    return { titulo: '', descricao: '', prioridade: 'media', prazo: '', etiquetas: '', coluna: 'a-fazer' };
  }
  const { titulo, descricao, prioridade, prazo, coluna } = tarefa;
  return { titulo, descricao, prioridade, prazo, coluna, etiquetas: tarefa.etiquetas.join(', ') };
}

@Component({
  selector: 'app-formulario-tarefa',
  imports: [FormField, FormRoot, CdkTrapFocus],
  templateUrl: './formulario-tarefa.html',
  styleUrl: './formulario-tarefa.css',
  host: {
    // Esc fecha o formulário. "document:" escuta a página toda, não só os elementos de dentro
    '(document:keydown.escape)': 'cancelar.emit()',
  },
})
export class FormularioTarefa {
  private readonly store = inject(QuadroStore);

  /** null = criar uma tarefa nova */
  readonly tarefa = input<Tarefa | null>(null);
  readonly hoje = input.required<Date>();

  readonly salvar = output<DadosTarefa>();
  readonly cancelar = output<void>();

  protected readonly prioridades = PRIORIDADES;
  protected readonly colunas = COLUNAS;

  // linkedSignal: o modelo nasce da tarefa recebida e é editável pelo formulário
  protected readonly modelo = linkedSignal(() => paraModelo(this.tarefa()));

  protected readonly campos = form(
    this.modelo,
    (campo) => {
      required(campo.titulo, { message: 'Dê um título para a tarefa.' });
      minLength(campo.titulo, 3, { message: 'Use pelo menos 3 caracteres.' });
      maxLength(campo.titulo, 80, { message: 'Máximo de 80 caracteres.' });
      maxLength(campo.descricao, 300, { message: 'Máximo de 300 caracteres.' });

      // Prazo no passado só é erro para tarefas NOVAS (uma tarefa antiga pode estar atrasada)
      validate(campo.prazo, ({ value }) =>
        this.tarefa() === null && value() && value() < paraISODia(this.hoje())
          ? { kind: 'prazo-passado', message: 'O prazo não pode estar no passado.' }
          : undefined,
      );

      // Regra de negócio do quadro: respeitar o limite da coluna
      validate(campo.coluna, ({ value }) =>
        colunaAceita(this.store.tarefas(), value(), this.tarefa()?.id)
          ? undefined
          : { kind: 'coluna-cheia', message: 'Esta coluna atingiu o limite de tarefas.' },
      );
    },
    {
      submission: {
        action: async (raiz) => {
          const valor = raiz().value();
          this.salvar.emit({
            titulo: valor.titulo.trim(),
            descricao: valor.descricao.trim(),
            prioridade: valor.prioridade,
            prazo: valor.prazo,
            coluna: valor.coluna,
            etiquetas: lerEtiquetas(valor.etiquetas),
          });
          return undefined;
        },
      },
    },
  );

  /** Erros só depois que a pessoa saiu do campo (ou tentou salvar). */
  protected erros(estado: ReadonlyFieldState<unknown>) {
    return estado.touched() ? estado.errors() : [];
  }
}
