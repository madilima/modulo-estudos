// Regras do quadro como FUNÇÕES PURAS: recebem dados, devolvem dados novos, sem mexer em nada.
// São fáceis de testar e o store só "orquestra" chamando estas funções.
import { ColunaId, COLUNAS, Filtros, Tarefa } from '../modelos';
import { situacaoPrazo } from './datas';

/**
 * Move uma tarefa para a coluna indicada, colocando-a ANTES da tarefa "antesDe"
 * (ou no fim da coluna, se antesDe for null). Devolve um array novo.
 */
export function moverTarefa(
  tarefas: readonly Tarefa[],
  id: string,
  coluna: ColunaId,
  antesDe: string | null,
): Tarefa[] {
  const tarefa = tarefas.find((t) => t.id === id);
  if (!tarefa || id === antesDe) return [...tarefas];

  const resto = tarefas.filter((t) => t.id !== id);
  const movida = { ...tarefa, coluna };
  const posicao = antesDe === null ? -1 : resto.findIndex((t) => t.id === antesDe);

  // A ordem dentro da coluna é a ordem no array: colocar no fim do array = fim da coluna
  if (posicao === -1) return [...resto, movida];
  return [...resto.slice(0, posicao), movida, ...resto.slice(posicao)];
}

/** Separa as tarefas por coluna, mantendo a ordem. */
export function agruparPorColuna(tarefas: readonly Tarefa[]): Record<ColunaId, Tarefa[]> {
  const grupos = { 'a-fazer': [], fazendo: [], feito: [] } as Record<ColunaId, Tarefa[]>;
  for (const tarefa of tarefas) grupos[tarefa.coluna].push(tarefa);
  return grupos;
}

/** A coluna aceita mais uma tarefa? (respeita o limite WIP) */
export function colunaAceita(tarefas: readonly Tarefa[], coluna: ColunaId, idQueEntra?: string): boolean {
  const limite = COLUNAS.find((c) => c.id === coluna)?.limite;
  if (limite === undefined) return true;
  const ocupadas = tarefas.filter((t) => t.coluna === coluna && t.id !== idQueEntra).length;
  return ocupadas < limite;
}

function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

/** Aplica busca por texto (título, descrição e etiquetas), prioridade e "só atrasadas". */
export function filtrarTarefas(tarefas: readonly Tarefa[], filtros: Filtros, hoje: Date): Tarefa[] {
  const busca = normalizar(filtros.texto.trim());
  return tarefas.filter((tarefa) => {
    if (filtros.prioridade !== 'todas' && tarefa.prioridade !== filtros.prioridade) return false;
    if (filtros.soAtrasadas && (tarefa.coluna === 'feito' || situacaoPrazo(tarefa.prazo, hoje) !== 'atrasada')) {
      return false;
    }
    if (!busca) return true;
    const textoDaTarefa = normalizar([tarefa.titulo, tarefa.descricao, ...tarefa.etiquetas].join(' '));
    return textoDaTarefa.includes(busca);
  });
}

/** "front, Urgente ,, front" -> ["front", "urgente"] (sem vazios e sem repetidas) */
export function lerEtiquetas(texto: string): string[] {
  const etiquetas = texto
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return [...new Set(etiquetas)];
}

/** Quantas tarefas não concluídas estão atrasadas. */
export function contarAtrasadas(tarefas: readonly Tarefa[], hoje: Date): number {
  return tarefas.filter((t) => t.coluna !== 'feito' && situacaoPrazo(t.prazo, hoje) === 'atrasada').length;
}
