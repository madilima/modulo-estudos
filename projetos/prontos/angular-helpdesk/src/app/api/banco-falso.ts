// O "servidor" de mentira. Tem as regras que um backend de verdade teria:
// login, permissões por papel, validação, paginação, filtros e ordenação.
// Os dados ficam no localStorage, então sobrevivem a um F5.
import { inject, Service } from '@angular/core';
import { slaEstourado } from '../compartilhado/sla';
import { ARMAZENAMENTO, RELOGIO } from '../compartilhado/tokens';
import {
  AlteracaoChamado,
  CATEGORIAS,
  Chamado,
  ChamadoResumo,
  ErroApi,
  NovoChamado,
  PaginaChamados,
  PRIORIDADES,
  PrioridadeChamado,
  ResumoPainel,
  STATUS,
  StatusChamado,
  Usuario,
} from '../modelos';
import { Dados, dadosIniciais, UsuarioComSenha } from './dados-iniciais';

export const CHAVE_BANCO = 'helpdesk.banco.v1';
const DURACAO_SESSAO_MS = 8 * 60 * 60 * 1000;

export interface RespostaFalsa {
  status: number;
  corpo: unknown;
}

const ok = (corpo: unknown, status = 200): RespostaFalsa => ({ status, corpo });
const erro = (status: number, mensagem: string, campos?: Record<string, string>): RespostaFalsa => ({
  status,
  corpo: { mensagem, campos } satisfies ErroApi,
});

const PESO_PRIORIDADE: Record<PrioridadeChamado, number> = { urgente: 4, alta: 3, media: 2, baixa: 1 };

@Service()
export class BancoFalso {
  private readonly armazenamento = inject(ARMAZENAMENTO);
  private readonly relogio = inject(RELOGIO);
  private dados: Dados = this.carregar();

  /** Ponto de entrada: recebe a "requisição" e devolve status + corpo. */
  tratar(metodo: string, caminho: string, params: URLSearchParams, corpo: unknown, token: string | null): RespostaFalsa {
    if (metodo === 'POST' && caminho === '/api/login') return this.login(corpo);

    const usuario = this.usuarioDoToken(token);
    if (!usuario) return erro(401, 'Sessão inválida ou expirada. Entre de novo.');

    if (metodo === 'GET' && caminho === '/api/eu') return ok(usuario);
    if (metodo === 'GET' && caminho === '/api/resumo') return ok(this.resumo(usuario));
    if (metodo === 'GET' && caminho === '/api/chamados') return ok(this.listar(usuario, params));
    if (metodo === 'POST' && caminho === '/api/chamados') return this.criar(usuario, corpo);

    const rota = caminho.match(/^\/api\/chamados\/(\d+)(\/comentarios)?$/);
    if (rota) {
      const id = Number(rota[1]);
      const ehComentario = rota[2] !== undefined;
      if (!ehComentario && metodo === 'GET') return this.buscar(usuario, id);
      if (!ehComentario && metodo === 'PATCH') return this.alterar(usuario, id, corpo);
      if (ehComentario && metodo === 'POST') return this.comentar(usuario, id, corpo);
    }
    return erro(404, `Rota não encontrada: ${metodo} ${caminho}`);
  }

  /** Volta os dados para o estado inicial (botão "Restaurar dados" e testes). */
  restaurar() {
    this.dados = dadosIniciais(this.relogio());
    this.salvar();
  }

  // ---------- Autenticação ----------

  private login(corpo: unknown): RespostaFalsa {
    const { email, senha } = (corpo ?? {}) as { email?: string; senha?: string };
    const usuario = this.dados.usuarios.find(
      (u) => u.email === email?.trim().toLowerCase() && u.senha === senha,
    );
    if (!usuario) return erro(401, 'E-mail ou senha incorretos.');
    // Token falso: só um JSON em base64. Um backend real usaria um JWT ASSINADO (ou um cookie de sessão).
    const expira = this.relogio().getTime() + DURACAO_SESSAO_MS;
    const token = btoa(JSON.stringify({ sub: usuario.id, exp: expira }));
    return ok({ token, usuario: this.semSenha(usuario) });
  }

  private usuarioDoToken(token: string | null): Usuario | null {
    if (!token) return null;
    try {
      const { sub, exp } = JSON.parse(atob(token)) as { sub: number; exp: number };
      if (exp < this.relogio().getTime()) return null;
      const usuario = this.dados.usuarios.find((u) => u.id === sub);
      return usuario ? this.semSenha(usuario) : null;
    } catch {
      return null;
    }
  }

  private semSenha(dados: UsuarioComSenha): Usuario {
    const { senha, ...usuario } = dados; // a senha nunca sai do "servidor"
    return usuario;
  }

  // ---------- Chamados ----------

  /** Cliente só enxerga os próprios chamados; atendente enxerga todos. */
  private visiveisPara(usuario: Usuario): Chamado[] {
    return usuario.papel === 'atendente'
      ? this.dados.chamados
      : this.dados.chamados.filter((c) => c.solicitanteId === usuario.id);
  }

  private listar(usuario: Usuario, params: URLSearchParams): PaginaChamados {
    const status = params.get('status');
    const prioridade = params.get('prioridade');
    const busca = (params.get('busca') ?? '').trim().toLowerCase();
    const tamanho = Math.min(50, Math.max(1, Number(params.get('tamanho')) || 10));
    const pagina = Math.max(1, Number(params.get('pagina')) || 1);
    const ordenar = params.get('ordenar') ?? 'atualizadoEm';
    const direcao = params.get('direcao') === 'asc' ? 1 : -1;

    let lista = this.visiveisPara(usuario).filter(
      (c) =>
        (!status || c.status === status) &&
        (!prioridade || c.prioridade === prioridade) &&
        (!busca || `#${c.id} ${c.titulo} ${c.descricao}`.toLowerCase().includes(busca)),
    );

    lista = [...lista].sort((a, b) => {
      if (ordenar === 'prioridade') return (PESO_PRIORIDADE[a.prioridade] - PESO_PRIORIDADE[b.prioridade]) * direcao;
      if (ordenar === 'id') return (a.id - b.id) * direcao;
      if (ordenar === 'titulo') return a.titulo.localeCompare(b.titulo) * direcao;
      const campo = ordenar === 'criadoEm' ? 'criadoEm' : 'atualizadoEm';
      return a[campo].localeCompare(b[campo]) * direcao;
    });

    const inicio = (pagina - 1) * tamanho;
    return {
      itens: lista.slice(inicio, inicio + tamanho).map((c) => this.paraResumo(c)),
      total: lista.length,
      pagina,
      tamanho,
    };
  }

  private buscar(usuario: Usuario, id: number): RespostaFalsa {
    const chamado = this.dados.chamados.find((c) => c.id === id);
    if (!chamado) return erro(404, `O chamado #${id} não existe.`);
    if (!this.visiveisPara(usuario).includes(chamado)) {
      return erro(403, 'Você não tem permissão para ver este chamado.');
    }
    return ok(chamado);
  }

  private criar(usuario: Usuario, corpo: unknown): RespostaFalsa {
    const dados = (corpo ?? {}) as Partial<NovoChamado>;
    const titulo = (dados.titulo ?? '').trim();
    const descricao = (dados.descricao ?? '').trim();
    const campos: Record<string, string> = {};
    if (titulo.length < 5) campos['titulo'] = 'O título precisa de pelo menos 5 caracteres.';
    if (descricao.length < 20) campos['descricao'] = 'Descreva o problema com pelo menos 20 caracteres.';
    if (!CATEGORIAS.includes(dados.categoria!)) campos['categoria'] = 'Categoria inválida.';
    if (!PRIORIDADES.includes(dados.prioridade!)) campos['prioridade'] = 'Prioridade inválida.';
    if (Object.keys(campos).length) return erro(422, 'Confira os campos destacados.', campos);

    const agora = this.relogio().toISOString();
    const novo: Chamado = {
      id: this.dados.proximoChamado++,
      titulo,
      descricao,
      categoria: dados.categoria!,
      prioridade: dados.prioridade!,
      status: 'aberto',
      solicitanteId: usuario.id,
      solicitanteNome: usuario.nome,
      responsavelNome: null,
      criadoEm: agora,
      atualizadoEm: agora,
      comentarios: [],
    };
    this.dados.chamados.push(novo);
    this.salvar();
    return ok(novo, 201);
  }

  private alterar(usuario: Usuario, id: number, corpo: unknown): RespostaFalsa {
    if (usuario.papel !== 'atendente') return erro(403, 'Só atendentes podem alterar um chamado.');
    const resposta = this.buscar(usuario, id);
    if (resposta.status !== 200) return resposta;

    const chamado = resposta.corpo as Chamado;
    const alteracao = (corpo ?? {}) as AlteracaoChamado;
    if (alteracao.status !== undefined && !STATUS.includes(alteracao.status)) {
      return erro(422, 'Status inválido.');
    }
    if (alteracao.assumir) {
      chamado.responsavelNome = usuario.nome;
      if (chamado.status === 'aberto') chamado.status = 'em-andamento';
    }
    if (alteracao.status) chamado.status = alteracao.status;
    chamado.atualizadoEm = this.relogio().toISOString();
    this.salvar();
    return ok(chamado);
  }

  private comentar(usuario: Usuario, id: number, corpo: unknown): RespostaFalsa {
    const resposta = this.buscar(usuario, id);
    if (resposta.status !== 200) return resposta;
    const texto = ((corpo ?? {}) as { texto?: string }).texto?.trim() ?? '';
    if (!texto) return erro(422, 'O comentário está vazio.', { texto: 'Escreva alguma coisa.' });

    const chamado = resposta.corpo as Chamado;
    const agora = this.relogio().toISOString();
    chamado.comentarios.push({
      id: this.dados.proximoComentario++,
      autorNome: usuario.nome,
      autorPapel: usuario.papel,
      texto,
      criadoEm: agora,
    });
    // Regra de negócio: quando o cliente responde, o chamado volta para a fila do atendente
    if (usuario.papel === 'cliente' && chamado.status === 'aguardando-cliente') {
      chamado.status = 'em-andamento';
    }
    chamado.atualizadoEm = agora;
    this.salvar();
    return ok(chamado, 201);
  }

  private resumo(usuario: Usuario): ResumoPainel {
    const lista = this.visiveisPara(usuario);
    const agora = this.relogio();
    const porStatus = Object.fromEntries(STATUS.map((s) => [s, 0])) as Record<StatusChamado, number>;
    for (const chamado of lista) porStatus[chamado.status]++;
    return {
      total: lista.length,
      porStatus,
      urgentesAbertos: lista.filter((c) => c.prioridade === 'urgente' && c.status !== 'resolvido').length,
      foraDoPrazo: lista.filter((c) => slaEstourado(c, agora)).length,
      meus: lista.filter((c) => c.responsavelNome === usuario.nome && c.status !== 'resolvido').length,
    };
  }

  private paraResumo(chamado: Chamado): ChamadoResumo {
    const { descricao, comentarios, ...resto } = chamado;
    return { ...resto, totalComentarios: comentarios.length };
  }

  // ---------- Persistência ----------

  private carregar(): Dados {
    const salvo = this.armazenamento.getItem(CHAVE_BANCO);
    if (salvo) {
      try {
        return JSON.parse(salvo) as Dados;
      } catch {
        // dados corrompidos: recomeça do zero
      }
    }
    const iniciais = dadosIniciais(this.relogio());
    this.armazenamento.setItem(CHAVE_BANCO, JSON.stringify(iniciais));
    return iniciais;
  }

  private salvar() {
    this.armazenamento.setItem(CHAVE_BANCO, JSON.stringify(this.dados));
  }
}
