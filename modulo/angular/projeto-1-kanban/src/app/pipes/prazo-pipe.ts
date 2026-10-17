import { Pipe, PipeTransform } from '@angular/core';
import { diasAte } from '../utils/datas';

/**
 * Texto amigável para o prazo: "Vence hoje", "Atrasada há 2 dias", "Vence em 5 dias".
 * Uso: {{ tarefa.prazo | prazo: hoje }}
 * É um pipe PURO: só recalcula quando o prazo ou "hoje" mudam.
 */
@Pipe({ name: 'prazo' })
export class PrazoPipe implements PipeTransform {
  transform(prazo: string, hoje: Date): string {
    if (!prazo) return '';
    const dias = diasAte(prazo, hoje);
    if (dias === 0) return 'Vence hoje';
    if (dias === 1) return 'Vence amanhã';
    if (dias === -1) return 'Atrasada há 1 dia';
    if (dias < 0) return `Atrasada há ${-dias} dias`;
    return `Vence em ${dias} dias`;
  }
}
