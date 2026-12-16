import { ComunidadeResumo } from './comunidade';
import { UsuarioResumo } from './usuario';

export type Visibilidade = 'PUBLICO' | 'PRIVADO';

export interface Comentario {
  id: number;
  autor: UsuarioResumo;
  conteudo: string;
  dataComentario: string;
}

export interface Post {
  id: number;
  autor: UsuarioResumo;
  /** Comunidade onde o post foi feito (null para posts do perfil). */
  comunidade: ComunidadeResumo | null;
  conteudo: string;
  imagem: string | null;
  tags: string[];
  visibilidade: Visibilidade;
  dataPostagem: string;
  totalCurtidas: number;
  curtidoPorMim: boolean;
  comentarios: Comentario[];
}

export interface NovoPost {
  conteudo: string;
  visibilidade: Visibilidade;
  imagem: string | null;
  tags: string[];
}

export interface TagEmAlta {
  tag: string;
  total: number;
}
