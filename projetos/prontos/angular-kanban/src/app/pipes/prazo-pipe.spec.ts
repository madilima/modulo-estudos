import { PrazoPipe } from './prazo-pipe';

describe('PrazoPipe', () => {
  const pipe = new PrazoPipe();
  const hoje = new Date(2026, 9, 17, 9, 30);

  it('mostra textos amigáveis', () => {
    expect(pipe.transform('2026-10-17', hoje)).toBe('Vence hoje');
    expect(pipe.transform('2026-10-18', hoje)).toBe('Vence amanhã');
    expect(pipe.transform('2026-10-22', hoje)).toBe('Vence em 5 dias');
    expect(pipe.transform('2026-10-16', hoje)).toBe('Atrasada há 1 dia');
    expect(pipe.transform('2026-10-07', hoje)).toBe('Atrasada há 10 dias');
  });

  it('fica vazio quando não há prazo', () => {
    expect(pipe.transform('', hoje)).toBe('');
  });
});
