// Capítulo 4: lista com signals.
// Regra de ouro: NUNCA altere o array que está no signal (push, splice, item.feita = true).
// Crie um array novo com update(): é assim que o Angular percebe a mudança.
import { Component, computed, signal } from '@angular/core';

export interface Tarefa {
  id: number;
  texto: string;
  feita: boolean;
}

export type Filtro = 'todas' | 'pendentes' | 'feitas';

@Component({
  selector: 'app-lista-tarefas',
  template: `
    <div class="caixa">
      <form class="linha" (submit)="adicionar($event, campo)">
        <label class="sr-only" for="nova-tarefa">Nova tarefa</label>
        <input id="nova-tarefa" #campo placeholder="O que precisa ser feito?" />
        <button type="submit" class="primario">Adicionar</button>
      </form>

      <div class="linha filtros" role="group" aria-label="Filtro">
        @for (opcao of filtros; track opcao) {
          <button type="button" [class.primario]="filtro() === opcao" (click)="filtro.set(opcao)">
            {{ opcao }}
          </button>
        }
      </div>

      <ul>
        @for (tarefa of visiveis(); track tarefa.id) {
          <li>
            <label>
              <input type="checkbox" [checked]="tarefa.feita" (change)="alternar(tarefa.id)" />
              <span [class.feita]="tarefa.feita">{{ tarefa.texto }}</span>
            </label>
            <button type="button" [attr.aria-label]="'Remover ' + tarefa.texto" (click)="remover(tarefa.id)">
              ✕
            </button>
          </li>
        } @empty {
          <li class="suave">Nada por aqui.</li>
        }
      </ul>

      <p class="suave">
        {{ restantes() }} pendente(s) de {{ tarefas().length }}
        @if (tarefas().length - restantes() > 0) {
          · <button type="button" (click)="limparFeitas()">Limpar feitas</button>
        }
      </p>
    </div>
  `,
  styles: `
    ul {
      list-style: none;
      padding: 0;
    }
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--borda);
      padding: 0.2rem 0;
    }
    li label {
      margin: 0;
    }
    .feita {
      text-decoration: line-through;
      color: var(--suave);
    }
    .filtros {
      margin-top: 0.6rem;
      text-transform: capitalize;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }
  `,
})
export default class ListaTarefas {
  protected readonly tarefas = signal<Tarefa[]>([
    { id: 1, texto: 'Instalar o Angular CLI', feita: true },
    { id: 2, texto: 'Ler o capítulo de signals', feita: false },
    { id: 3, texto: 'Fazer o mini projeto 1', feita: false },
  ]);
  protected readonly filtro = signal<Filtro>('todas');
  protected readonly filtros: Filtro[] = ['todas', 'pendentes', 'feitas'];

  // Estado derivado: não é outro signal "na mão", é calculado
  protected readonly visiveis = computed(() => {
    const lista = this.tarefas();
    switch (this.filtro()) {
      case 'pendentes':
        return lista.filter((t) => !t.feita);
      case 'feitas':
        return lista.filter((t) => t.feita);
      default:
        return lista;
    }
  });
  protected readonly restantes = computed(() => this.tarefas().filter((t) => !t.feita).length);

  private proximoId = 4;

  protected adicionar(evento: Event, campo: HTMLInputElement) {
    evento.preventDefault();
    const texto = campo.value.trim();
    if (!texto) return;
    // ✅ array novo com o item no fim (em vez de push)
    this.tarefas.update((lista) => [...lista, { id: this.proximoId++, texto, feita: false }]);
    campo.value = '';
  }

  protected alternar(id: number) {
    // ✅ map devolve um array novo; o item alterado também é um objeto novo
    this.tarefas.update((lista) => lista.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t)));
  }

  protected remover(id: number) {
    this.tarefas.update((lista) => lista.filter((t) => t.id !== id));
  }

  protected limparFeitas() {
    this.tarefas.update((lista) => lista.filter((t) => !t.feita));
  }
}
