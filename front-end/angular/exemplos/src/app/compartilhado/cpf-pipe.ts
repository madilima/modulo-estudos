import { Pipe, PipeTransform } from '@angular/core';

/** Formata 11 dígitos como CPF: 12345678909 -> 123.456.789-09. Uso: {{ valor | cpf }} */
@Pipe({ name: 'cpf' })
export class CpfPipe implements PipeTransform {
  transform(valor: string | number | null | undefined): string {
    if (valor === null || valor === undefined) return '';
    const digitos = String(valor).replace(/\D/g, '');
    if (digitos.length !== 11) return String(valor);
    return digitos.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
  }
}
