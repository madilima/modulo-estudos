import { CategoriaChamado, PrioridadeChamado, StatusChamado } from '../modelos';

export const ROTULOS = {
  status: {
    aberto: 'Aberto',
    'em-andamento': 'Em andamento',
    'aguardando-cliente': 'Aguardando cliente',
    resolvido: 'Resolvido',
  } satisfies Record<StatusChamado, string>,
  prioridade: {
    urgente: 'Urgente',
    alta: 'Alta',
    media: 'Média',
    baixa: 'Baixa',
  } satisfies Record<PrioridadeChamado, string>,
  categoria: {
    acesso: 'Acesso e senhas',
    hardware: 'Hardware',
    software: 'Software',
    rede: 'Rede e internet',
    outros: 'Outros',
  } satisfies Record<CategoriaChamado, string>,
};

export type TipoRotulo = keyof typeof ROTULOS;
