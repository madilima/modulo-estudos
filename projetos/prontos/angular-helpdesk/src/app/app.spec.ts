// Testes de integração: o app de verdade (rotas, guards, interceptors e backend falso),
// controlado pelos "harnesses" do Angular Material, que sabem clicar em selects, toggles, tabelas...
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { TestBed } from '@angular/core/testing';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatButtonToggleHarness } from '@angular/material/button-toggle/testing';
import { MatDialogHarness } from '@angular/material/dialog/testing';
import { MatInputHarness } from '@angular/material/input/testing';
import { MatPaginatorHarness } from '@angular/material/paginator/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { MatTableHarness } from '@angular/material/table/testing';
import { Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { firstValueFrom, Observable } from 'rxjs';
import { appConfig } from './app.config';
import { Sessao } from './auth/sessao';
import { NovoChamado } from './chamados/novo/novo-chamado';
import { PROVEDORES_FORMULARIO } from './compartilhado/formulario-material';
import { provedoresDeTeste } from './testes/utilitarios';

describe('Helpdesk (integração)', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      // Os providers do app de verdade, trocando armazenamento, relógio e latência pelos de teste
      providers: [...appConfig.providers, ...provedoresDeTeste()],
    });
  });

  const url = () => TestBed.inject(Router).url;
  const entrarComo = (email: string, senha: string) => firstValueFrom(TestBed.inject(Sessao).entrar(email, senha));

  it('sem login vai para a tela de entrar e, depois do login, volta para onde ia', async () => {
    const harness = await RouterTestingHarness.create('/chamados');
    expect(url()).toBe('/entrar?voltarPara=%2Fchamados');

    const tela = TestbedHarnessEnvironment.loader(harness.fixture);
    const [email, senha] = await tela.getAllHarnesses(MatInputHarness);
    await email.setValue('ana@helpdesk.test');
    await senha.setValue('atende123');
    await (await tela.getHarness(MatButtonHarness.with({ text: 'Entrar' }))).click();

    expect(url()).toBe('/chamados');
    const tabela = await tela.getHarness(MatTableHarness);
    expect((await tabela.getRows()).length).toBe(10);
    expect(await (await tela.getHarness(MatPaginatorHarness)).getRangeLabel()).toBe('1–10 de 12');
  });

  it('mostra erro com a senha errada', async () => {
    const harness = await RouterTestingHarness.create('/entrar');
    const tela = TestbedHarnessEnvironment.loader(harness.fixture);
    const [email, senha] = await tela.getAllHarnesses(MatInputHarness);
    await email.setValue('ana@helpdesk.test');
    await senha.setValue('errada');
    await (await tela.getHarness(MatButtonHarness.with({ text: 'Entrar' }))).click();

    expect(harness.routeNativeElement?.querySelector('[role=alert]')?.textContent).toContain(
      'E-mail ou senha incorretos.',
    );
    expect(url()).toBe('/entrar');
  });

  it('cliente abre um chamado novo e vai para a página dele', async () => {
    await entrarComo('bruno@cliente.test', 'cliente123');
    const harness = await RouterTestingHarness.create('/chamados/novo');
    const tela = TestbedHarnessEnvironment.loader(harness.fixture);

    await (await tela.getHarness(MatInputHarness.with({ selector: '[formcontrolname=titulo]' }))).setValue(
      'Teclado falhando',
    );
    const categoria = await tela.getHarness(MatSelectHarness);
    await categoria.open();
    await categoria.clickOptions({ text: 'Hardware' });
    await (await tela.getHarness(MatButtonToggleHarness.with({ text: 'Alta' }))).check();
    await (await tela.getHarness(MatInputHarness.with({ selector: '[formcontrolname=descricao]' }))).setValue(
      'Algumas teclas não respondem desde ontem à tarde.',
    );
    await (await tela.getHarness(MatButtonHarness.with({ text: 'Abrir chamado' }))).click();

    expect(url()).toBe('/chamados/13');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Teclado falhando');
  });

  it('atendente assume um chamado e muda o status', async () => {
    await entrarComo('ana@helpdesk.test', 'atende123');
    const harness = await RouterTestingHarness.create('/chamados/1');
    const tela = TestbedHarnessEnvironment.loader(harness.fixture);
    const pagina = () => harness.routeNativeElement as HTMLElement;

    expect(pagina().querySelector('.ficha')?.textContent).toContain('Ninguém ainda');
    await (await tela.getHarness(MatButtonHarness.with({ text: /Assumir/ }))).click();
    expect(pagina().querySelector('.ficha')?.textContent).toContain('Ana Souza');

    await (await tela.getHarness(MatButtonToggleHarness.with({ text: 'Resolvido' }))).check();
    expect(pagina().querySelector('app-selo[data-tipo=status]')?.textContent?.trim()).toBe('Resolvido');
  });

  it('pergunta antes de descartar um chamado preenchido', async () => {
    TestBed.configureTestingModule({ providers: PROVEDORES_FORMULARIO });
    const fixture = TestBed.createComponent(NovoChamado);
    await fixture.whenStable();
    const tela = TestbedHarnessEnvironment.loader(fixture);
    // O diálogo abre fora do componente (num "overlay" no <body>): por isso o documentRootLoader
    const documento = TestbedHarnessEnvironment.documentRootLoader(fixture);

    expect(fixture.componentInstance.podeSair()).toBe(true); // nada digitado ainda

    await (await tela.getHarness(MatInputHarness.with({ selector: '[formcontrolname=titulo]' }))).setValue('Algo');
    const resposta = fixture.componentInstance.podeSair() as Observable<boolean>;
    const decisao = firstValueFrom(resposta);

    const dialogo = await documento.getHarness(MatDialogHarness);
    expect(await dialogo.getTitleText()).toBe('Descartar o chamado?');
    await (await dialogo.getHarness(MatButtonHarness.with({ text: 'Continuar editando' }))).click();

    expect(await decisao).toBe(false);
  });
});
