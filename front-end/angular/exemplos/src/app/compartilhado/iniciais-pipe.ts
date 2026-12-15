import { Pipe, PipeTransform } from '@angular/core';

const LIGACOES = new Set(['da', 'de', 'do', 'das', 'dos', 'e']);

/** "Maria Pereira da Silva" -> "MS" (primeiro e último nome). Uso: {{ nome | iniciais }} */
@Pipe({ name: 'iniciais' })
export class IniciaisPipe implements PipeTransform {
  transform(nome: string | null | undefined): string {
    const partes = (nome ?? '')
      .trim()
      .split(/\s+/)
      .filter((parte) => parte && !LIGACOES.has(parte.toLowerCase()));
    if (partes.length === 0) return '';
    const primeira = partes[0][0];
    const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';
    return (primeira + ultima).toUpperCase();
  }
}
