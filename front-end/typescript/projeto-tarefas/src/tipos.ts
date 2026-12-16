export const PRIORIDADES = ["baixa", "media", "alta"] as const;
export type Prioridade = (typeof PRIORIDADES)[number];

export interface Tarefa {
  readonly id: number;
  titulo: string;
  prioridade: Prioridade;
  concluida: boolean;
  criadaEm: string; // ISO 8601
  prazo?: string; // AAAA-MM-DD
}

export type NovaTarefa = Pick<Tarefa, "titulo"> & Partial<Pick<Tarefa, "prioridade" | "prazo">>;

export type Filtro = "todas" | "pendentes" | "concluidas" | "atrasadas";

/** Erro de regra de negócio: a CLI mostra a mensagem e sai com código 1. */
export class ErroDeTarefa extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "ErroDeTarefa";
  }
}
