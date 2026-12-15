import { TestBed } from '@angular/core/testing';
import Contador from './cap04-contador';

describe('Contador (componente com signals)', () => {
  function botao(elemento: HTMLElement, texto: string) {
    const botoes = Array.from(elemento.querySelectorAll('button'));
    return botoes.find((b) => b.textContent?.trim().startsWith(texto)) as HTMLButtonElement;
  }

  it('soma, mostra o dobro e zera', async () => {
    const fixture = TestBed.createComponent(Contador);
    const tela = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();

    botao(tela, '+1').click();
    botao(tela, '+1').click();
    await fixture.whenStable(); // espera o Angular atualizar a tela

    expect(tela.querySelector('.numero')?.textContent).toBe('2');
    expect(tela.textContent).toContain('Dobro: 4');

    botao(tela, 'Zerar').click();
    await fixture.whenStable();
    expect(tela.querySelector('.numero')?.textContent).toBe('0');
  });

  it('linkedSignal volta para a primeira opção quando a região muda', async () => {
    const fixture = TestBed.createComponent(Contador);
    const tela = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();

    (tela.querySelectorAll('input[type=radio]')[1] as HTMLInputElement).click();
    await fixture.whenStable();
    expect(tela.textContent).toContain('Escolhido: Normal');

    botao(tela, 'Norte').click();
    await fixture.whenStable();
    expect(tela.textContent).toContain('Escolhido: Normal'); // a primeira do Norte

    botao(tela, 'Sudeste').click();
    await fixture.whenStable();
    expect(tela.textContent).toContain('Escolhido: Expresso');
  });
});
