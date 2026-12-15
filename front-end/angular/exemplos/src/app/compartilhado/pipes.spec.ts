// Pipes são classes comuns: dá para testar sem TestBed, só chamando transform()
import { CpfPipe } from './cpf-pipe';
import { IniciaisPipe } from './iniciais-pipe';

describe('CpfPipe', () => {
  const pipe = new CpfPipe();

  it('formata 11 dígitos', () => {
    expect(pipe.transform('12345678909')).toBe('123.456.789-09');
  });

  it('aceita número e texto já pontuado', () => {
    expect(pipe.transform(98765432100)).toBe('987.654.321-00');
    expect(pipe.transform('123.456.789-09')).toBe('123.456.789-09');
  });

  it('devolve o valor original quando não tem 11 dígitos', () => {
    expect(pipe.transform('123')).toBe('123');
    expect(pipe.transform(null)).toBe('');
  });
});

describe('IniciaisPipe', () => {
  const pipe = new IniciaisPipe();

  it('usa o primeiro e o último nome, ignorando "da", "de"...', () => {
    expect(pipe.transform('Maria Pereira da Silva')).toBe('MS');
    expect(pipe.transform('joão de souza')).toBe('JS');
  });

  it('funciona com um nome só ou vazio', () => {
    expect(pipe.transform('Ana')).toBe('A');
    expect(pipe.transform('   ')).toBe('');
  });
});
