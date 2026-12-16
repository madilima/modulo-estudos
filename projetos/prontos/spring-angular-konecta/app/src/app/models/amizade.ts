import { UsuarioResumo } from './usuario';

export interface SolicitacaoAmizade {
  id: number;
  solicitante: UsuarioResumo;
  dataSolicitacao: string;
}
