// Datas "sem hora" (prazo) guardadas como texto "AAAA-MM-DD", o mesmo formato do <input type="date">.
// Comparar esse texto com new Date("2026-10-17") daria problema de fuso horário
// (o JavaScript lê como meia-noite em UTC, que no Brasil ainda é o dia anterior).
// Por isso tudo aqui monta a data no horário LOCAL.

const UM_DIA = 24 * 60 * 60 * 1000;

/** Date -> "2026-10-17" (no fuso local). */
export function paraISODia(data: Date): string {
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${data.getFullYear()}-${mes}-${dia}`;
}

/** "2026-10-17" -> Date à meia-noite local. */
export function deISODia(texto: string): Date {
  const [ano, mes, dia] = texto.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

/** Soma dias a uma data e devolve "AAAA-MM-DD". */
export function somarDias(data: Date, dias: number): string {
  const nova = new Date(data.getFullYear(), data.getMonth(), data.getDate() + dias);
  return paraISODia(nova);
}

/** Quantos dias faltam até o prazo (negativo = atrasado). */
export function diasAte(prazo: string, hoje: Date): number {
  const inicioDeHoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  return Math.round((deISODia(prazo).getTime() - inicioDeHoje.getTime()) / UM_DIA);
}

export type SituacaoPrazo = 'sem-prazo' | 'atrasada' | 'hoje' | 'proxima' | 'futura';

/** Classifica o prazo. "proxima" = vence nos próximos 3 dias. */
export function situacaoPrazo(prazo: string, hoje: Date): SituacaoPrazo {
  if (!prazo) return 'sem-prazo';
  const dias = diasAte(prazo, hoje);
  if (dias < 0) return 'atrasada';
  if (dias === 0) return 'hoje';
  if (dias <= 3) return 'proxima';
  return 'futura';
}
