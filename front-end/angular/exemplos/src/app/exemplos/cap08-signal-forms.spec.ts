import { TestBed } from '@angular/core/testing';
import SignalForms from './cap08-signal-forms';

describe('SignalForms (validação)', () => {
  async function montar() {
    const fixture = TestBed.createComponent(SignalForms);
    await fixture.whenStable();
    const tela = fixture.nativeElement as HTMLElement;
    const campos = Array.from(tela.querySelectorAll('form input')) as HTMLInputElement[];
    const digitar = (campo: HTMLInputElement, valor: string) => {
      campo.value = valor;
      campo.dispatchEvent(new Event('input'));
      campo.dispatchEvent(new Event('blur')); // "toca" o campo: os erros passam a aparecer
    };
    const erros = () => Array.from(tela.querySelectorAll('.erro')).map((e) => e.textContent?.trim());
    return { fixture, campos, digitar, erros };
  }

  it('não mostra erros antes de a pessoa mexer nos campos', async () => {
    const { erros } = await montar();
    expect(erros()).toEqual([]);
  });

  it('valida CPF, idade mínima e confirmação de senha', async () => {
    const { fixture, campos, digitar, erros } = await montar();
    const [, , cpf, idade, senha, confirmacao] = campos;

    digitar(cpf, '111.111.111-11');
    digitar(idade, '15');
    digitar(senha, 'segredo123');
    digitar(confirmacao, 'segredo12');
    await fixture.whenStable();

    expect(erros()).toEqual([
      'CPF inválido.',
      'Idade mínima: 16 anos.',
      'As senhas não conferem.',
    ]);
  });

  it('o campo de cupom só aparece com a caixa marcada', async () => {
    const { fixture, campos } = await montar();
    expect(fixture.nativeElement.querySelectorAll('form input').length).toBe(8);

    campos[6].click(); // "Tenho um cupom"
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('form input').length).toBe(9);
  });
});
