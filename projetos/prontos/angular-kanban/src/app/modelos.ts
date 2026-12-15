export type ColunaId = 'a-fazer' | 'fazendo' | 'feito';
export type Prioridade = 'baixa' | 'media' | 'alta';

export interface Tarefa {
  id: string;
  titulo: string;
  descricao: string;
  prioridade: Prioridade;
  /** Data sem hora, no formato do <input type="date">: "2026-10-17". Vazio = sem prazo. */
  prazo: string;
  etiquetas: string[];
  coluna: ColunaId;
  /** Data e hora em ISO: "2026-10-17T12:00:00.000Z" */
  criadaEm: string;
}

/** O que o formulário preenche (o resto o store gera). */
export type DadosTarefa = Pick<Tarefa, 'titulo' | 'descricao' | 'prioridade' | 'prazo' | 'etiquetas' | 'coluna'>;

export interface Coluna {
  id: ColunaId;
  titulo: string;
  /** Limite de tarefas ao mesmo tempo (WIP). Sem limite = undefined. */
  limite?: number;
}

export const COLUNAS: readonly Coluna[] = [
  { id: 'a-fazer', titulo: 'A fazer' },
  { id: 'fazendo', titulo: 'Fazendo', limite: 3 },
  { id: 'feito', titulo: 'Feito' },
];

export const PRIORIDADES: readonly { valor: Prioridade; rotulo: string }[] = [
  { valor: 'alta', rotulo: 'Alta' },
  { valor: 'media', rotulo: 'Média' },
  { valor: 'baixa', rotulo: 'Baixa' },
];

export interface Filtros {
  texto: string;
  prioridade: Prioridade | 'todas';
  soAtrasadas: boolean;
}

export const FILTROS_VAZIOS: Filtros = { texto: '', prioridade: 'todas', soAtrasadas: false };
