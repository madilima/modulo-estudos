export interface UsuarioResumo {
  id: number;
  nomeCompleto: string;
  apelido: string | null;
  imagemPerfil: string | null;
}

export interface Usuario {
  id: number;
  nomeCompleto: string;
  email: string;
  apelido: string | null;
  dataNascimento: string;
  imagemPerfil: string | null;
  descricao: string | null;
}

export interface PerfilUsuario extends Usuario {
  amigo: boolean;
}

export interface NovoUsuario {
  nomeCompleto: string;
  email: string;
  apelido: string | null;
  dataNascimento: string;
  senha: string;
  imagemPerfil: string | null;
}

export interface EditarPerfil {
  nomeCompleto: string;
  apelido: string | null;
  imagemPerfil: string | null;
  descricao: string | null;
}

/** Usuário como o admin vê, com as permissões. */
export interface UsuarioAdmin {
  id: number;
  nomeCompleto: string;
  apelido: string | null;
  email: string;
  imagemPerfil: string | null;
  permitePostar: boolean;
  permiteCurtir: boolean;
  permiteComentar: boolean;
  permiteSolicitarAmizade: boolean;
}

export type Permissoes = Pick<
  UsuarioAdmin,
  'permitePostar' | 'permiteCurtir' | 'permiteComentar' | 'permiteSolicitarAmizade'
>;
