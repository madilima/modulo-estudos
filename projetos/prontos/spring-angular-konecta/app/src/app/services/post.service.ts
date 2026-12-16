import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Pagina } from '../models/pagina';
import { Comentario, NovoPost, Post, TagEmAlta, Visibilidade } from '../models/post';

@Injectable({ providedIn: 'root' })
export class PostService {
  private readonly http = inject(HttpClient);

  /** Se receber uma tag, traz só os posts que têm essa tag. */
  public listarFeed(pagina: number, tamanho: number, tag: string | null): Observable<Pagina<Post>> {
    let url = `/api/posts/feed?page=${pagina}&size=${tamanho}`;
    if (tag) {
      url += `&tag=${encodeURIComponent(tag)}`;
    }
    return this.http.get<Pagina<Post>>(url);
  }

  public listarTagsEmAlta(): Observable<TagEmAlta[]> {
    return this.http.get<TagEmAlta[]>('/api/posts/tags/em-alta');
  }

  public publicar(post: NovoPost): Observable<Post> {
    return this.http.post<Post>('/api/posts', post);
  }

  public curtir(id: number): Observable<Post> {
    return this.http.post<Post>(`/api/posts/${id}/curtidas`, null);
  }

  public descurtir(id: number): Observable<Post> {
    return this.http.delete<Post>(`/api/posts/${id}/curtidas`);
  }

  public comentar(id: number, conteudo: string): Observable<Comentario> {
    return this.http.post<Comentario>(`/api/posts/${id}/comentarios`, { conteudo });
  }

  public alterarVisibilidade(id: number, visibilidade: Visibilidade): Observable<Post> {
    return this.http.put<Post>(`/api/posts/${id}/visibilidade`, { visibilidade });
  }

  public excluir(id: number): Observable<void> {
    return this.http.delete<void>(`/api/posts/${id}`);
  }
}
