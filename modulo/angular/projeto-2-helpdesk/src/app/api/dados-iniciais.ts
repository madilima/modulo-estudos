import { Chamado, Usuario } from '../modelos';

/** Usuário do banco falso: igual ao Usuario, mais a senha (que NUNCA sai do "servidor"). */
export interface UsuarioComSenha extends Usuario {
  senha: string;
}

export interface Dados {
  usuarios: UsuarioComSenha[];
  chamados: Chamado[];
  proximoChamado: number;
  proximoComentario: number;
}

/**
 * Contas de teste do app. Num backend de verdade, a senha é guardada como hash (bcrypt, argon2),
 * nunca em texto puro como aqui.
 */
export const USUARIOS_TESTE: UsuarioComSenha[] = [
  { id: 1, nome: 'Ana Souza', email: 'ana@helpdesk.test', senha: 'atende123', papel: 'atendente' },
  { id: 2, nome: 'Diego Alves', email: 'diego@helpdesk.test', senha: 'atende123', papel: 'atendente' },
  { id: 3, nome: 'Bruno Lima', email: 'bruno@cliente.test', senha: 'cliente123', papel: 'cliente' },
  { id: 4, nome: 'Carla Dias', email: 'carla@cliente.test', senha: 'cliente123', papel: 'cliente' },
];

/** Monta chamados de exemplo com datas relativas a "agora" (assim sempre há SLA estourado). */
export function dadosIniciais(agora: Date): Dados {
  const horasAtras = (horas: number) => new Date(agora.getTime() - horas * 60 * 60 * 1000).toISOString();
  let comentario = 1;

  const chamado = (
    id: number,
    solicitante: 3 | 4,
    titulo: string,
    extra: Partial<Chamado> & { horas: number },
  ): Chamado => {
    const { horas, ...resto } = extra;
    return {
      id,
      titulo,
      descricao: 'Descrição detalhada do problema, com os passos para reproduzir e o que já foi tentado.',
      categoria: 'software',
      prioridade: 'media',
      status: 'aberto',
      solicitanteId: solicitante,
      solicitanteNome: solicitante === 3 ? 'Bruno Lima' : 'Carla Dias',
      responsavelNome: null,
      criadoEm: horasAtras(horas),
      atualizadoEm: horasAtras(Math.max(0, horas - 1)),
      comentarios: [],
      ...resto,
    };
  };

  const chamados: Chamado[] = [
    chamado(1, 3, 'Não consigo acessar o e-mail corporativo', { horas: 2, categoria: 'acesso', prioridade: 'urgente' }),
    chamado(2, 4, 'Impressora do 3º andar não imprime', { horas: 30, categoria: 'hardware', status: 'em-andamento', responsavelNome: 'Ana Souza' }),
    chamado(3, 3, 'VPN cai a cada 10 minutos', { horas: 10, categoria: 'rede', prioridade: 'alta', status: 'em-andamento', responsavelNome: 'Diego Alves' }),
    chamado(4, 4, 'Pedido de licença do Figma', { horas: 50, categoria: 'software', prioridade: 'baixa' }),
    chamado(5, 3, 'Notebook esquentando muito', { horas: 80, categoria: 'hardware', status: 'aguardando-cliente', responsavelNome: 'Ana Souza' }),
    chamado(6, 4, 'Senha do sistema de RH expirou', { horas: 5, categoria: 'acesso', prioridade: 'alta', status: 'resolvido', responsavelNome: 'Ana Souza' }),
    chamado(7, 3, 'Planilha de custos não abre', { horas: 20, categoria: 'software' }),
    chamado(8, 4, 'Wi-Fi lento na sala de reuniões', { horas: 26, categoria: 'rede', status: 'resolvido', responsavelNome: 'Diego Alves' }),
    chamado(9, 3, 'Instalar Node.js 22 na máquina nova', { horas: 1, categoria: 'software', prioridade: 'baixa' }),
    chamado(10, 4, 'Monitor piscando', { horas: 6, categoria: 'hardware', prioridade: 'alta' }),
    chamado(11, 3, 'Acesso à pasta compartilhada do financeiro', { horas: 3, categoria: 'acesso', status: 'em-andamento', responsavelNome: 'Ana Souza' }),
    chamado(12, 4, 'Erro 500 ao emitir nota fiscal', { horas: 7, categoria: 'software', prioridade: 'urgente', status: 'em-andamento', responsavelNome: 'Diego Alves' }),
  ];

  // Uma conversa de exemplo
  chamados[4].comentarios = [
    { id: comentario++, autorNome: 'Ana Souza', autorPapel: 'atendente', texto: 'Você pode verificar se as entradas de ar estão livres?', criadoEm: horasAtras(70) },
  ];
  chamados[1].comentarios = [
    { id: comentario++, autorNome: 'Carla Dias', autorPapel: 'cliente', texto: 'Aparece "papel atolado", mas não tem papel preso.', criadoEm: horasAtras(29) },
    { id: comentario++, autorNome: 'Ana Souza', autorPapel: 'atendente', texto: 'Vou passar aí depois do almoço.', criadoEm: horasAtras(28) },
  ];

  return { usuarios: USUARIOS_TESTE, chamados, proximoChamado: 13, proximoComentario: comentario };
}
