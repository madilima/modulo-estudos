import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SolicitacaoAmizade } from '../models/amizade';

@Injectable({ providedIn: 'root' })
export class AmizadeService {
  private readonly http = inject(HttpClient);

  public listarSolicitacoes(): Observable<SolicitacaoAmizade[]> {
    return this.http.get<SolicitacaoAmizade[]>('/api/amizades/solicitacoes');
  }

  public aceitar(solicitacaoId: number): Observable<void> {
    return this.http.put<void>(`/api/amizades/solicitacoes/${solicitacaoId}/aceitar`, null);
  }

  public recusar(solicitacaoId: number): Observable<void> {
    return this.http.delete<void>(`/api/amizades/solicitacoes/${solicitacaoId}`);
  }

  public enviarSolicitacao(usuarioId: number): Observable<void> {
    return this.http.post<void>(`/api/amizades/solicitacoes/${usuarioId}`, null);
  }
}
