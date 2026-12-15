import { TestBed } from '@angular/core/testing';
import { Chamado, ErroApi, PaginaChamados, ResumoPainel, Usuario } from '../modelos';
import { AGORA, provedoresDeTeste } from '../testes/utilitarios';
import { BancoFalso } from './banco-falso';

describe('BancoFalso (as regras do "servidor")', () => {
  let banco: BancoFalso;
  let agora: Date;

  beforeEach(() => {
    agora = AGORA;
    TestBed.configureTestingModule({ providers: provedoresDeTeste(() => agora) });
    banco = TestBed.inject(BancoFalso);
  });

  /** Atalho: chama o banco como se fosse uma requisição. */
  function requisicao(metodo: string, caminho: string, opcoes: { token?: string | null; corpo?: unknown; params?: string } = {}) {
    return banco.tratar(metodo, caminho, new URLSearchParams(opcoes.params ?? ''), opcoes.corpo, opcoes.token ?? null);
  }

  function entrar(email: string, senha: string) {
    const resposta = requisicao('POST', '/api/login', { corpo: { email, senha } });
    return (resposta.corpo as { token: string }).token;
  }

  const ana = () => entrar('ana@helpdesk.test', 'atende123');
  const bruno = () => entrar('bruno@cliente.test', 'cliente123');

  describe('login', () => {
    it('devolve token e usuário (sem a senha)', () => {
      const resposta = requisicao('POST', '/api/login', { corpo: { email: ' ANA@helpdesk.test ', senha: 'atende123' } });
      const corpo = resposta.corpo as { token: string; usuario: Usuario & { senha?: string } };
      expect(resposta.status).toBe(200);
      expect(corpo.token).toBeTruthy();
      expect(corpo.usuario.nome).toBe('Ana Souza');
      expect(corpo.usuario.senha).toBeUndefined();
    });

    it('recusa senha errada com 401', () => {
      const resposta = requisicao('POST', '/api/login', { corpo: { email: 'ana@helpdesk.test', senha: 'x' } });
      expect(resposta.status).toBe(401);
      expect((resposta.corpo as ErroApi).mensagem).toBe('E-mail ou senha incorretos.');
    });

    it('exige token válido e não vencido', () => {
      expect(requisicao('GET', '/api/eu').status).toBe(401);
      const token = ana();
      expect(requisicao('GET', '/api/eu', { token }).status).toBe(200);

      agora = new Date(AGORA.getTime() + 9 * 60 * 60 * 1000); // 9 horas depois
      expect(requisicao('GET', '/api/eu', { token }).status).toBe(401);
    });
  });

  describe('listagem', () => {
    it('cliente vê só os próprios chamados; atendente vê todos', () => {
      const doBruno = requisicao('GET', '/api/chamados', { token: bruno(), params: 'tamanho=50' }).corpo as PaginaChamados;
      const todos = requisicao('GET', '/api/chamados', { token: ana(), params: 'tamanho=50' }).corpo as PaginaChamados;
      expect(doBruno.total).toBe(6);
      expect(doBruno.itens.every((c) => c.solicitanteNome === 'Bruno Lima')).toBe(true);
      expect(todos.total).toBe(12);
    });

    it('filtra, busca, ordena e pagina', () => {
      const token = ana();
      const abertos = requisicao('GET', '/api/chamados', { token, params: 'status=aberto' }).corpo as PaginaChamados;
      expect(abertos.itens.every((c) => c.status === 'aberto')).toBe(true);

      const busca = requisicao('GET', '/api/chamados', { token, params: 'busca=vpn' }).corpo as PaginaChamados;
      expect(busca.itens.map((c) => c.id)).toEqual([3]);

      const porId = requisicao('GET', '/api/chamados', { token, params: 'ordenar=id&direcao=asc&tamanho=5&pagina=3' })
        .corpo as PaginaChamados;
      expect(porId.itens.map((c) => c.id)).toEqual([11, 12]);
      expect(porId.total).toBe(12);
    });
  });

  describe('permissões', () => {
    it('404 para chamado inexistente e 403 para chamado de outra pessoa', () => {
      expect(requisicao('GET', '/api/chamados/999', { token: ana() }).status).toBe(404);
      expect(requisicao('GET', '/api/chamados/2', { token: bruno() }).status).toBe(403); // o #2 é da Carla
      expect(requisicao('GET', '/api/chamados/1', { token: bruno() }).status).toBe(200);
    });

    it('só atendente altera um chamado', () => {
      expect(requisicao('PATCH', '/api/chamados/1', { token: bruno(), corpo: { status: 'resolvido' } }).status).toBe(403);

      const resposta = requisicao('PATCH', '/api/chamados/1', { token: ana(), corpo: { assumir: true } });
      const chamado = resposta.corpo as Chamado;
      expect(chamado.responsavelNome).toBe('Ana Souza');
      expect(chamado.status).toBe('em-andamento');
    });
  });

  describe('criação e comentários', () => {
    it('valida os campos (422) e cria com status "aberto" (201)', () => {
      const invalido = requisicao('POST', '/api/chamados', { token: bruno(), corpo: { titulo: 'Oi', descricao: 'curta' } });
      expect(invalido.status).toBe(422);
      expect(Object.keys((invalido.corpo as ErroApi).campos ?? {})).toEqual(['titulo', 'descricao', 'categoria', 'prioridade']);

      const criado = requisicao('POST', '/api/chamados', {
        token: bruno(),
        corpo: { titulo: 'Teclado falhando', descricao: 'Algumas teclas não respondem desde ontem.', categoria: 'hardware', prioridade: 'baixa' },
      });
      expect(criado.status).toBe(201);
      expect(criado.corpo).toMatchObject({ id: 13, status: 'aberto', solicitanteNome: 'Bruno Lima' });
    });

    it('comentário do cliente devolve o chamado para "em andamento"', () => {
      const resposta = requisicao('POST', '/api/chamados/5/comentarios', { token: bruno(), corpo: { texto: 'Já limpei as entradas de ar.' } });
      const chamado = resposta.corpo as Chamado;
      expect(resposta.status).toBe(201);
      expect(chamado.status).toBe('em-andamento');
      expect(chamado.comentarios.at(-1)?.autorNome).toBe('Bruno Lima');
    });
  });

  it('resume os números do painel', () => {
    const resumo = requisicao('GET', '/api/resumo', { token: ana() }).corpo as ResumoPainel;
    expect(resumo.total).toBe(12);
    expect(resumo.porStatus).toEqual({ aberto: 5, 'em-andamento': 4, 'aguardando-cliente': 1, resolvido: 2 });
    expect(resumo.urgentesAbertos).toBe(2);
    expect(resumo.meus).toBe(3);
  });
});
