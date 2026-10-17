import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App (menu dos exemplos)', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    });
  });

  it('monta um link para cada rota que tem "data"', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const links = fixture.nativeElement.querySelectorAll('nav a') as NodeListOf<HTMLAnchorElement>;
    expect(links.length).toBe(routes.filter((rota) => rota.data).length);
    expect(links[0].textContent).toContain('Olá, mundo');
  });

  it('mostra o título e o arquivo do exemplo aberto', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/cap04-contador');
    await fixture.whenStable();
    const main = fixture.nativeElement.querySelector('main') as HTMLElement;
    expect(main.querySelector('h2')?.textContent).toBe('Contador (signals)');
    expect(main.querySelector('.arquivo')?.textContent).toContain('cap04-contador.ts');
  });
});
