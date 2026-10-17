import { deISODia, diasAte, paraISODia, situacaoPrazo, somarDias } from './datas';

// 17/10/2026 às 22h, horário local: "hoje" continua sendo dia 17, mesmo perto da meia-noite
const HOJE = new Date(2026, 9, 17, 22, 0);

describe('datas', () => {
  it('converte entre Date e "AAAA-MM-DD" no fuso local', () => {
    expect(paraISODia(HOJE)).toBe('2026-10-17');
    expect(deISODia('2026-01-05').getDate()).toBe(5);
    expect(somarDias(HOJE, 15)).toBe('2026-11-01'); // virada de mês
  });

  it('conta os dias até o prazo (negativo = atrasado)', () => {
    expect(diasAte('2026-10-17', HOJE)).toBe(0);
    expect(diasAte('2026-10-20', HOJE)).toBe(3);
    expect(diasAte('2026-10-15', HOJE)).toBe(-2);
  });

  it('classifica a situação do prazo', () => {
    expect(situacaoPrazo('', HOJE)).toBe('sem-prazo');
    expect(situacaoPrazo('2026-10-16', HOJE)).toBe('atrasada');
    expect(situacaoPrazo('2026-10-17', HOJE)).toBe('hoje');
    expect(situacaoPrazo('2026-10-20', HOJE)).toBe('proxima');
    expect(situacaoPrazo('2026-10-21', HOJE)).toBe('futura');
  });
});
