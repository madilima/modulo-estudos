export interface Comunidade {
  id: number;
  nome: string;
  descricao: string | null;
  /** Foto da comunidade. */
  imagem: string | null;
  /** Imagem do header. */
  capa: string | null;
  dataCriacao: string;
  totalMembros: number;
  /** Se quem está logado participa. */
  membro: boolean;
}

export interface ComunidadeResumo {
  id: number;
  nome: string;
  imagem: string | null;
}

export interface SalvarComunidade {
  nome: string;
  descricao: string | null;
  imagem: string | null;
  capa: string | null;
}
