import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { AlteracaoChamado, Chamado, NovoChamado } from '../modelos';

/**
 * As chamadas de ESCRITA da API (as de leitura usam httpResource direto nos componentes).
 * Centralizar as URLs num serviço evita espalhar '/api/...' pelo código.
 */
@Service()
export class ChamadosApi {
  private readonly http = inject(HttpClient);

  buscar(id: number): Observable<Chamado> {
    return this.http.get<Chamado>(`/api/chamados/${id}`);
  }

  criar(dados: NovoChamado): Observable<Chamado> {
    return this.http.post<Chamado>('/api/chamados', dados);
  }

  alterar(id: number, alteracao: AlteracaoChamado): Observable<Chamado> {
    return this.http.patch<Chamado>(`/api/chamados/${id}`, alteracao);
  }

  comentar(id: number, texto: string): Observable<Chamado> {
    return this.http.post<Chamado>(`/api/chamados/${id}/comentarios`, { texto });
  }
}
