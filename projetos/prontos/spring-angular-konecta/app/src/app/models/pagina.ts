/** Resposta paginada que vem da API (formato do Spring). */
export interface Pagina<T> {
  content: T[];
  number: number;
  totalPages: number;
  totalElements: number;
  last: boolean;
}
