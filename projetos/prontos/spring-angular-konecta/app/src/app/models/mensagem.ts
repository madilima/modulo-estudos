import { UsuarioResumo } from './usuario';

export interface Mensagem {
  id: number;
  remetente: UsuarioResumo;
  destinatario: UsuarioResumo;
  conteudo: string;
  dataEnvio: string;
}

export interface Conversa {
  amigo: UsuarioResumo;
  ultimaMensagem: Mensagem;
}
