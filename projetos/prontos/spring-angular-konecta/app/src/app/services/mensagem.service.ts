import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Conversa, Mensagem } from '../models/mensagem';
import { Pagina } from '../models/pagina';

@Injectable({ providedIn: 'root' })
export class MensagemService {
  private readonly http = inject(HttpClient);

  /** Todas as mensagens (enviadas e recebidas), as mais recentes primeiro. */
  public listarTodas(pagina: number, tamanho: number): Observable<Pagina<Mensagem>> {
    return this.http.get<Pagina<Mensagem>>(`/api/mensagens?page=${pagina}&size=${tamanho}`);
  }

  /** Uma linha por pessoa com quem já conversou. */
  public listarConversas(): Observable<Conversa[]> {
    return this.http.get<Conversa[]>('/api/mensagens/conversas');
  }

  /** Mensagens trocadas com um amigo, as mais recentes primeiro. */
  public listarConversa(amigoId: number, pagina: number, tamanho: number): Observable<Pagina<Mensagem>> {
    return this.http.get<Pagina<Mensagem>>(`/api/mensagens/${amigoId}?page=${pagina}&size=${tamanho}`);
  }

  public enviar(amigoId: number, conteudo: string): Observable<Mensagem> {
    return this.http.post<Mensagem>(`/api/mensagens/${amigoId}`, { conteudo });
  }
}
