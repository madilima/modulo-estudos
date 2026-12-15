import { FormControl } from '@angular/forms';
import { cpfEhValido, cpfValidator } from './validadores';

describe('cpfEhValido', () => {
  it('aceita CPFs com dígitos verificadores corretos', () => {
    expect(cpfEhValido('123.456.789-09')).toBe(true);
    expect(cpfEhValido('52998224725')).toBe(true);
  });

  it('recusa dígito errado, tamanho errado e dígitos todos iguais', () => {
    expect(cpfEhValido('123.456.789-00')).toBe(false);
    expect(cpfEhValido('1234567890')).toBe(false);
    expect(cpfEhValido('111.111.111-11')).toBe(false);
  });
});

describe('cpfValidator (Reactive Forms)', () => {
  it('devolve null quando válido ou vazio, e { cpf: true } quando inválido', () => {
    expect(new FormControl('52998224725', cpfValidator).errors).toBeNull();
    expect(new FormControl('', cpfValidator).errors).toBeNull();
    expect(new FormControl('12345678900', cpfValidator).errors).toEqual({ cpf: true });
  });
});
