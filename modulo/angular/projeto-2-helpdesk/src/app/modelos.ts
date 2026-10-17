export type Papel = 'cliente' | 'atendente';

export interface Usuario {
  id: number;
  nome: string;
  email: string;
  papel: Papel;
}

export type StatusChamado = 'aberto' | 'em-andamento' | 'aguardando-cliente' | 'resolvido';
export type PrioridadeChamado = 'baixa' | 'media' | 'alta' | 'urgente';
export type CategoriaChamado = 'acesso' | 'hardware' | 'software' | 'rede' | 'outros';

export interface Comentario {
  id: number;
  autorNome: string;
  autorPapel: Papel;
  texto: string;
  criadoEm: string;
}

export interface Chamado {
  id: number;
  titulo: string;
  descricao: string;
  categoria: CategoriaChamado;
  prioridade: PrioridadeChamado;
  status: StatusChamado;
  solicitanteId: number;
  solicitanteNome: string;
  responsavelNome: string | null;
  criadoEm: string;
  atualizadoEm: string;
  comentarios: Comentario[];
}

/** Versão "leve" usada na listagem (sem descrição e sem os comentários). */
export type ChamadoResumo = Omit<Chamado, 'descricao' | 'comentarios'> & { totalComentarios: number };

export interface PaginaChamados {
  itens: ChamadoResumo[];
  total: number;
  pagina: number;
  tamanho: number;
}

export interface ResumoPainel {
  total: number;
  porStatus: Record<StatusChamado, number>;
  urgentesAbertos: number;
  foraDoPrazo: number;
  /** Atendente: chamados sob sua responsabilidade e ainda não resolvidos. */
  meus: number;
}

export interface NovoChamado {
  titulo: string;
  descricao: string;
  categoria: CategoriaChamado;
  prioridade: PrioridadeChamado;
}

export interface AlteracaoChamado {
  status?: StatusChamado;
  /** true = "assumir": o atendente logado vira o responsável */
  assumir?: boolean;
}

/** Corpo das respostas de erro da API. */
export interface ErroApi {
  mensagem: string;
  campos?: Record<string, string>;
}

export const STATUS: readonly StatusChamado[] = ['aberto', 'em-andamento', 'aguardando-cliente', 'resolvido'];
export const PRIORIDADES: readonly PrioridadeChamado[] = ['urgente', 'alta', 'media', 'baixa'];
export const CATEGORIAS: readonly CategoriaChamado[] = ['acesso', 'hardware', 'software', 'rede', 'outros'];
