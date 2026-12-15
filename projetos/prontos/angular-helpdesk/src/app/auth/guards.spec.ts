import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { autenticadoGuard, visitanteGuard } from './guards';
import { Sessao } from './sessao';

@Component({ template: 'página' })
class Pagina {}

describe('guards', () => {
  const logado = signal(false);

  beforeEach(() => {
    logado.set(false);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'entrar', component: Pagina, canActivate: [visitanteGuard] },
          { path: 'painel', component: Pagina, canActivate: [autenticadoGuard] },
          { path: 'chamados/:id', component: Pagina, canActivate: [autenticadoGuard] },
        ]),
        // Um "dublê" da Sessao: só o que os guards usam
        { provide: Sessao, useValue: { logado } },
      ],
    });
  });

  it('manda para o login quem não está logado, lembrando o destino', async () => {
    await RouterTestingHarness.create('/chamados/7');
    expect(TestBed.inject(Router).url).toBe('/entrar?voltarPara=%2Fchamados%2F7');
  });

  it('deixa passar quem está logado', async () => {
    logado.set(true);
    await RouterTestingHarness.create('/painel');
    expect(TestBed.inject(Router).url).toBe('/painel');
  });

  it('quem já está logado não vê a tela de login', async () => {
    logado.set(true);
    await RouterTestingHarness.create('/entrar');
    expect(TestBed.inject(Router).url).toBe('/painel');
  });
});
