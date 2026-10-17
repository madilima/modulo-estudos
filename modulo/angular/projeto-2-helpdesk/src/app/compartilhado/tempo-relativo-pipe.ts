import { inject, Pipe, PipeTransform } from '@angular/core';
import { RELOGIO } from './tokens';

const formatador = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' });

const UNIDADES: [Intl.RelativeTimeFormatUnit, number][] = [
  ['day', 24 * 60 * 60],
  ['hour', 60 * 60],
  ['minute', 60],
];

/**
 * "há 5 minutos", "há 3 horas", "ontem", "em 2 horas" (Intl.RelativeTimeFormat, nativo do navegador).
 * Pipe puro: calcula na hora em que a tela é desenhada (não fica "andando" sozinho).
 */
@Pipe({ name: 'tempoRelativo' })
export class TempoRelativoPipe implements PipeTransform {
  private readonly relogio = inject(RELOGIO);

  transform(dataISO: string | Date | null | undefined): string {
    if (!dataISO) return '';
    const segundos = Math.round((new Date(dataISO).getTime() - this.relogio().getTime()) / 1000);
    for (const [unidade, tamanho] of UNIDADES) {
      if (Math.abs(segundos) >= tamanho) return formatador.format(Math.round(segundos / tamanho), unidade);
    }
    return 'agora mesmo';
  }
}
