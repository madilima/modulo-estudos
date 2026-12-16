import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Pagina } from '../models/pagina';
import { Post } from '../models/post';
import { EditarPerfil, NovoUsuario, PerfilUsuario, Usuario, UsuarioResumo } from '../models/usuario';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly http = inject(HttpClient);

  public cadastrar(usuario: NovoUsuario): Observable<Usuario> {
    return this.http.post<Usuario>('/api/usuarios', usuario);
  }

  public buscarUsuarioLogado(): Observable<Usuario> {
    return this.http.get<Usuario>('/api/usuarios/me');
  }

  public editarPerfil(dados: EditarPerfil): Observable<Usuario> {
    return this.http.put<Usuario>('/api/usuarios/me', dados);
  }

  public buscarPerfil(id: number): Observable<PerfilUsuario> {
    return this.http.get<PerfilUsuario>(`/api/usuarios/${id}`);
  }

  public listarPosts(id: number, pagina: number, tamanho: number): Observable<Pagina<Post>> {
    return this.http.get<Pagina<Post>>(`/api/usuarios/${id}/posts?page=${pagina}&size=${tamanho}`);
  }

  public listarFotos(id: number): Observable<Pagina<Post>> {
    return this.http.get<Pagina<Post>>(`/api/usuarios/${id}/fotos`);
  }

  /** Procura qualquer usuário (menos o logado) pelo nome ou e-mail. */
  public buscarUsuarios(busca: string, pagina: number, tamanho: number): Observable<Pagina<UsuarioResumo>> {
    const texto = encodeURIComponent(busca);
    return this.http.get<Pagina<UsuarioResumo>>(`/api/usuarios?busca=${texto}&page=${pagina}&size=${tamanho}`);
  }

  public listarAmigos(id: number, pagina: number, tamanho: number): Observable<Pagina<UsuarioResumo>> {
    return this.http.get<Pagina<UsuarioResumo>>(`/api/usuarios/${id}/amigos?page=${pagina}&size=${tamanho}`);
  }
}
