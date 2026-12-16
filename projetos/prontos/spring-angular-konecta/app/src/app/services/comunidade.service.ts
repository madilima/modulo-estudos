import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Comunidade } from '../models/comunidade';
import { Pagina } from '../models/pagina';
import { NovoPost, Post } from '../models/post';
import { UsuarioResumo } from '../models/usuario';

/** Comunidades vistas pela conta normal. */
@Injectable({ providedIn: 'root' })
export class ComunidadeService {
  private readonly http = inject(HttpClient);

  public listar(busca: string, pagina: number, tamanho: number): Observable<Pagina<Comunidade>> {
    const url = `/api/comunidades?busca=${encodeURIComponent(busca)}&page=${pagina}&size=${tamanho}`;
    return this.http.get<Pagina<Comunidade>>(url);
  }

  public buscar(id: number): Observable<Comunidade> {
    return this.http.get<Comunidade>(`/api/comunidades/${id}`);
  }

  public listarMembros(id: number, pagina: number, tamanho: number): Observable<Pagina<UsuarioResumo>> {
    return this.http.get<Pagina<UsuarioResumo>>(`/api/comunidades/${id}/membros?page=${pagina}&size=${tamanho}`);
  }

  public listarPosts(id: number, pagina: number, tamanho: number): Observable<Pagina<Post>> {
    return this.http.get<Pagina<Post>>(`/api/comunidades/${id}/posts?page=${pagina}&size=${tamanho}`);
  }

  public publicar(id: number, post: NovoPost): Observable<Post> {
    return this.http.post<Post>(`/api/comunidades/${id}/posts`, post);
  }

  public entrar(id: number): Observable<Comunidade> {
    return this.http.post<Comunidade>(`/api/comunidades/${id}/membros`, null);
  }

  public sair(id: number): Observable<void> {
    return this.http.delete<void>(`/api/comunidades/${id}/membros`);
  }
}
