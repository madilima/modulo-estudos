import { Chamado, ChamadoResumo, PrioridadeChamado } from '../modelos';

/** Tempo máximo para resolver, em horas, conforme a prioridade (o "acordo de nível de serviço"). */
export const HORAS_SLA: Record<PrioridadeChamado, number> = {
  urgente: 4,
  alta: 8,
  media: 24,
  baixa: 72,
};

type ComPrazo = Pick<Chamado | ChamadoResumo, 'criadoEm' | 'prioridade' | 'status'>;

export function prazoSla(chamado: ComPrazo): Date {
  const criado = new Date(chamado.criadoEm).getTime();
  return new Date(criado + HORAS_SLA[chamado.prioridade] * 60 * 60 * 1000);
}

/** Estourou o prazo e ainda não foi resolvido? */
export function slaEstourado(chamado: ComPrazo, agora: Date): boolean {
  return chamado.status !== 'resolvido' && agora.getTime() > prazoSla(chamado).getTime();
}
