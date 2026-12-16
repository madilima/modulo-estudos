import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Menu } from './menu';

describe('Menu', () => {
  let component: Menu;
  let fixture: ComponentFixture<Menu>;

  beforeEach(async () => {
    // Começa sempre do idioma padrão, sem escolha salva de um teste anterior
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Menu],
    }).compileComponents();

    fixture = TestBed.createComponent(Menu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should switch the site language between English and Portuguese', async () => {
    const elemento = fixture.nativeElement as HTMLElement;
    const primeiroLink = () => elemento.querySelector('.navegacao-item')?.textContent?.trim();

    (elemento.querySelector('button[lang="pt-BR"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(primeiroLink()).toBe('Sobre');
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(localStorage.getItem('portfolio-idioma-escolhido')).toBe('pt');

    (elemento.querySelector('button[lang="en"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(primeiroLink()).toBe('About');
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('portfolio-idioma-escolhido')).toBe('en');
  });

  it('should start in Portuguese and ignore the language saved by older versions', async () => {
    localStorage.setItem('portfolio-idioma', 'en');
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [Menu] }).compileComponents();
    const novo = TestBed.createComponent(Menu);
    await novo.whenStable();

    const elemento = novo.nativeElement as HTMLElement;
    expect(elemento.querySelector('.navegacao-item')?.textContent?.trim()).toBe('Sobre');
    expect(localStorage.getItem('portfolio-idioma')).toBeNull();
    expect(localStorage.getItem('portfolio-idioma-escolhido')).toBeNull();
  });
});
