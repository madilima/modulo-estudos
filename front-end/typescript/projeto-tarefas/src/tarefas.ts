import { ErroDeTarefa, PRIORIDADES, type Filtro, type NovaTarefa, type Prioridade, type Tarefa } from "./tipos.js";

const PESO: Record<Prioridade, number> = { alta: 0, media: 1, baixa: 2 };

export function ehPrioridade(valor: string): valor is Prioridade {
  return (PRIORIDADES as readonly string[]).includes(valor);
}

function validarPrazo(prazo: string): void {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(prazo) || Number.isNaN(Date.parse(prazo))) {
    throw new ErroDeTarefa(`prazo inválido: "${prazo}" (use AAAA-MM-DD)`);
  }
}

/**
 * As regras ficam aqui, sem tocar em arquivo nem em console: assim dá para
 * testar tudo com dados em memória. Quem lê e grava é o armazenamento.
 */
export class ListaDeTarefas {
  private tarefas: Tarefa[];

  constructor(iniciais: Tarefa[] = [], private readonly agora: () => Date = () => new Date()) {
    this.tarefas = [...iniciais];
  }

  adicionar(nova: NovaTarefa): Tarefa {
    const titulo = nova.titulo.trim();
    if (titulo === "") throw new ErroDeTarefa("o título não pode ficar vazio");
    if (nova.prazo !== undefined) validarPrazo(nova.prazo);

    const tarefa: Tarefa = {
      id: this.proximoId(),
      titulo,
      prioridade: nova.prioridade ?? "media",
      concluida: false,
      criadaEm: this.agora().toISOString(),
      ...(nova.prazo !== undefined && { prazo: nova.prazo }),
    };
    this.tarefas.push(tarefa);
    return tarefa;
  }

  concluir(id: number): Tarefa {
    const tarefa = this.buscar(id);
    tarefa.concluida = true;
    return tarefa;
  }

  remover(id: number): Tarefa {
    const tarefa = this.buscar(id);
    this.tarefas = this.tarefas.filter((outra) => outra.id !== id);
    return tarefa;
  }

  listar(filtro: Filtro = "todas"): Tarefa[] {
    const hoje = this.agora().toISOString().slice(0, 10);
    const escolhidas = this.tarefas.filter((tarefa) => {
      switch (filtro) {
        case "todas":
          return true;
        case "pendentes":
          return !tarefa.concluida;
        case "concluidas":
          return tarefa.concluida;
        case "atrasadas":
          return !tarefa.concluida && tarefa.prazo !== undefined && tarefa.prazo < hoje;
      }
    });
    // Pendentes primeiro, depois por prioridade e por prazo (sem prazo vai para o fim).
    return escolhidas.sort(
      (a, b) =>
        Number(a.concluida) - Number(b.concluida) ||
        PESO[a.prioridade] - PESO[b.prioridade] ||
        (a.prazo ?? "9999").localeCompare(b.prazo ?? "9999") ||
        a.id - b.id,
    );
  }

  resumo(): { total: number; pendentes: number; concluidas: number; porPrioridade: Record<Prioridade, number> } {
    const porPrioridade: Record<Prioridade, number> = { alta: 0, media: 0, baixa: 0 };
    for (const tarefa of this.tarefas) if (!tarefa.concluida) porPrioridade[tarefa.prioridade]++;
    const concluidas = this.tarefas.filter((tarefa) => tarefa.concluida).length;
    return { total: this.tarefas.length, pendentes: this.tarefas.length - concluidas, concluidas, porPrioridade };
  }

  todas(): readonly Tarefa[] {
    return this.tarefas;
  }

  private buscar(id: number): Tarefa {
    const tarefa = this.tarefas.find((outra) => outra.id === id);
    if (!tarefa) throw new ErroDeTarefa(`não existe tarefa com id ${id}`);
    return tarefa;
  }

  private proximoId(): number {
    return this.tarefas.reduce((maior, tarefa) => Math.max(maior, tarefa.id), 0) + 1;
  }
}
