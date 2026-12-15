import { Pipe, PipeTransform } from '@angular/core';
import { ROTULOS, TipoRotulo } from './rotulos';

/** Valor técnico -> texto para a tela. Uso: {{ chamado.status | rotulo: 'status' }} -> "Em andamento" */
@Pipe({ name: 'rotulo' })
export class RotuloPipe implements PipeTransform {
  transform(valor: string | null | undefined, tipo: TipoRotulo): string {
    if (!valor) return '';
    return (ROTULOS[tipo] as Record<string, string>)[valor] ?? valor;
  }
}
