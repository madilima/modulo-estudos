export interface DadosLogin {
  email: string;
  senha: string;
}

export interface LoginResposta {
  accessToken: string;
  expiresIn: number;
  role: Papel;
}

export type Papel = 'USER' | 'ADMIN';
