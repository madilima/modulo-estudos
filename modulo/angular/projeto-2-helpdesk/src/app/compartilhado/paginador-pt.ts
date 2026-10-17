import { Provider, Service } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';

/** Textos do <mat-paginator> em português (o padrão do Angular Material é inglês). */
@Service({ autoProvided: false })
export class PaginadorPt extends MatPaginatorIntl {
  override itemsPerPageLabel = 'Itens por página';
  override nextPageLabel = 'Próxima página';
  override previousPageLabel = 'Página anterior';
  override firstPageLabel = 'Primeira página';
  override lastPageLabel = 'Última página';
  override getRangeLabel = (pagina: number, tamanho: number, total: number) => {
    if (total === 0) return '0 de 0';
    const inicio = pagina * tamanho + 1;
    const fim = Math.min(inicio + tamanho - 1, total);
    return `${inicio}–${fim} de ${total}`;
  };
}

/** Para usar nos providers das rotas que têm <mat-paginator>. */
export const PROVEDORES_PAGINADOR: Provider[] = [{ provide: MatPaginatorIntl, useClass: PaginadorPt }];
