import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { provideRouter, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { backendFalsoInterceptor, ConfiguracaoApiFalsa } from '../api/backend-falso-interceptor';
import { BancoFalso } from '../api/banco-falso';
import { ARMAZENAMENTO } from '../compartilhado/tokens';
import { armazenamentoFalso, provedoresDeTeste } from '../testes/utilitarios';
import { authInterceptor } from './auth-interceptor';
import { erroInterceptor } from './erro-interceptor';
import { CHAVE_TOKEN, Sessao } from './sessao';

describe('authInterceptor', () => {
  let http: HttpClient;
  let controle: HttpTestingController;

  beforeEach(() => {
    const armazenamento = armazenamentoFalso();
    armazenamento.setItem(CHAVE_TOKEN, 'token-de-teste');
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        { provide: ARMAZENAMENTO, useValue: armazenamento },
      ],
    });
    http = TestBed.inject(HttpClient);
    controle = TestBed.inject(HttpTestingController);
  });

  afterEach(() => controle.verify());

  it('coloca o token nas chamadas à /api', () => {
    http.get('/api/chamados').subscribe();
    expect(controle.expectOne('/api/chamados').request.headers.get('Authorization')).toBe('Bearer token-de-teste');
  });

  it('não coloca no login nem em outros sites', () => {
    http.post('/api/login', {}).subscribe();
    http.get('https://viacep.com.br/ws/01001000/json/').subscribe();
    expect(controle.expectOne('/api/login').request.headers.has('Authorization')).toBe(false);
    expect(controle.expectOne('https://viacep.com.br/ws/01001000/json/').request.headers.has('Authorization')).toBe(false);
  });
});

describe('erroInterceptor (com o backend falso)', () => {
  let http: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor, erroInterceptor, backendFalsoInterceptor])),
        ...provedoresDeTeste(),
      ],
    });
    http = TestBed.inject(HttpClient);
  });

  afterEach(() => vi.restoreAllMocks());

  it('repete um GET que falhou por instabilidade (503) até dar certo', async () => {
    await firstValueFrom(TestBed.inject(Sessao).entrar('ana@helpdesk.test', 'atende123'));
    TestBed.inject(ConfiguracaoApiFalsa).instavel.set(true);
    // As 2 primeiras tentativas "sorteiam" falha (< 0.4); a terceira, sucesso
    const sorteio = vi.spyOn(Math, 'random').mockReturnValueOnce(0.1).mockReturnValueOnce(0.2).mockReturnValue(0.9);

    const resumo = await firstValueFrom(http.get<{ total: number }>('/api/resumo'));

    expect(resumo.total).toBe(12);
    expect(sorteio).toHaveBeenCalledTimes(3);
  });

  it('não repete POST (poderia criar o chamado duas vezes) e mostra um aviso', async () => {
    await firstValueFrom(TestBed.inject(Sessao).entrar('ana@helpdesk.test', 'atende123'));
    TestBed.inject(ConfiguracaoApiFalsa).instavel.set(true);
    const sorteio = vi.spyOn(Math, 'random').mockReturnValue(0.1); // sempre falha
    const aviso = vi.spyOn(TestBed.inject(MatSnackBar), 'open');

    await expect(firstValueFrom(http.post('/api/chamados', {}))).rejects.toMatchObject({ status: 503 });
    expect(sorteio).toHaveBeenCalledTimes(1);
    expect(aviso).toHaveBeenCalledWith(expect.stringContaining('Falha de comunicação'), 'OK', { duration: 5000 });
  });

  it('401 com sessão aberta encerra a sessão e volta para o login', async () => {
    const sessao = TestBed.inject(Sessao);
    await firstValueFrom(sessao.entrar('ana@helpdesk.test', 'atende123'));
    expect(sessao.logado()).toBe(true);

    // O "servidor" esquece os dados (como se o token tivesse sido revogado)
    vi.spyOn(TestBed.inject(BancoFalso), 'tratar').mockReturnValue({ status: 401, corpo: { mensagem: 'Sessão expirada' } });
    const navegar = vi.spyOn(TestBed.inject(Router), 'navigate');

    await expect(firstValueFrom(http.get('/api/resumo'))).rejects.toMatchObject({ status: 401 });
    expect(sessao.logado()).toBe(false);
    expect(navegar).toHaveBeenCalledWith(['/entrar'], { queryParams: { motivo: 'expirou' } });
  });
});
