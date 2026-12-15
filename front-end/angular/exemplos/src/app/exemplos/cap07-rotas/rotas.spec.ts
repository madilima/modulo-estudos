import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { SessaoDemo } from './cursos';

describe('Rotas do capítulo 7', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [{ path: 'cap07-rotas', loadChildren: () => import('./rotas') }],
          withComponentInputBinding(),
        ),
      ],
    });
  });

  it('o resolver entrega o curso para o componente de detalhe', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/cap07-rotas/typescript');
    expect(harness.routeNativeElement?.textContent).toContain('Tipos, interfaces, genéricos');
  });

  it('o resolver redireciona quando o curso não existe', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/cap07-rotas/cobol-avancado');
    expect(TestBed.inject(Router).url).toBe('/cap07-rotas/nao-encontrado');
  });

  it('o guard bloqueia a área restrita sem login e libera com login', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/cap07-rotas/admin');
    expect(TestBed.inject(Router).url).toBe(
      '/cap07-rotas?aviso=entre-primeiro&voltarPara=%2Fcap07-rotas%2Fadmin',
    );

    TestBed.inject(SessaoDemo).logado.set(true);
    await harness.navigateByUrl('/cap07-rotas/admin');
    expect(TestBed.inject(Router).url).toBe('/cap07-rotas/admin');
  });
});
