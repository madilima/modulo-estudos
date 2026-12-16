import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Comunidade, SalvarComunidade } from '../models/comunidade';
import { Pagina } from '../models/pagina';
import { Post } from '../models/post';
import { Permissoes, UsuarioAdmin, UsuarioResumo } from '../models/usuario';

/** Rotas /admin da API (só funcionam com a conta de administrador). */
@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);

  // ---------- Usuários ----------

  public listarUsuarios(busca: string, pagina: number, tamanho: number): Observable<Pagina<UsuarioAdmin>> {
    const url = `/api/admin/usuarios?busca=${encodeURIComponent(busca)}&page=${pagina}&size=${tamanho}`;
    return this.http.get<Pagina<UsuarioAdmin>>(url);
  }

  public alterarPermissoes(id: number, permissoes: Permissoes): Observable<UsuarioAdmin> {
    return this.http.put<UsuarioAdmin>(`/api/admin/usuarios/${id}/permissoes`, permissoes);
  }

  public excluirUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/usuarios/${id}`);
  }

  // ---------- Comunidades ----------

  public listarComunidades(busca: string, pagina: number, tamanho: number): Observable<Pagina<Comunidade>> {
    const url = `/api/admin/comunidades?busca=${encodeURIComponent(busca)}&page=${pagina}&size=${tamanho}`;
    return this.http.get<Pagina<Comunidade>>(url);
  }

  public buscarComunidade(id: number): Observable<Comunidade> {
    return this.http.get<Comunidade>(`/api/admin/comunidades/${id}`);
  }

  public criarComunidade(dados: SalvarComunidade): Observable<Comunidade> {
    return this.http.post<Comunidade>('/api/admin/comunidades', dados);
  }

  public editarComunidade(id: number, dados: SalvarComunidade): Observable<Comunidade> {
    return this.http.put<Comunidade>(`/api/admin/comunidades/${id}`, dados);
  }

  public excluirComunidade(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/comunidades/${id}`);
  }

  public listarMembros(id: number, pagina: number, tamanho: number): Observable<Pagina<UsuarioResumo>> {
    return this.http.get<Pagina<UsuarioResumo>>(
      `/api/admin/comunidades/${id}/membros?page=${pagina}&size=${tamanho}`,
    );
  }

  public adicionarMembro(id: number, usuarioId: number): Observable<UsuarioResumo> {
    return this.http.post<UsuarioResumo>(`/api/admin/comunidades/${id}/membros/${usuarioId}`, null);
  }

  public removerMembro(id: number, usuarioId: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/comunidades/${id}/membros/${usuarioId}`);
  }

  public listarPosts(id: number, pagina: number, tamanho: number): Observable<Pagina<Post>> {
    return this.http.get<Pagina<Post>>(`/api/admin/comunidades/${id}/posts?page=${pagina}&size=${tamanho}`);
  }

  // ---------- Posts ----------

  public excluirPost(id: number): Observable<void> {
    return this.http.delete<void>(`/api/admin/posts/${id}`);
  }
}
