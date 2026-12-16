import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { DadosLogin, LoginResposta, Papel } from '../models/login';

const CHAVE_TOKEN = 'konecta.token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  public login(dados: DadosLogin): Observable<LoginResposta> {
    return this.http.post<LoginResposta>('/api/login', dados);
  }

  public salvarToken(token: string): void {
    localStorage.setItem(CHAVE_TOKEN, token);
  }

  public token(): string | null {
    return localStorage.getItem(CHAVE_TOKEN);
  }

  /** Está logado se tem um token e ele ainda não venceu. */
  public estaLogado(): boolean {
    const dados = this.dadosDoToken();
    if (!dados) {
      return false;
    }
    const expiraEm = dados.exp * 1000;
    return expiraEm > Date.now();
  }

  /** O papel vem no claim "scope" do token: ["USER"] ou ["ADMIN"]. */
  public papel(): Papel | null {
    const scope = this.dadosDoToken()?.scope;
    const papeis: string[] = Array.isArray(scope) ? scope : String(scope ?? '').split(' ');
    if (papeis.includes('ADMIN')) {
      return 'ADMIN';
    }
    if (papeis.includes('USER')) {
      return 'USER';
    }
    return null;
  }

  public ehAdmin(): boolean {
    return this.papel() === 'ADMIN';
  }

  /** Página inicial de cada papel: o admin vai para o painel, o usuário para o feed. */
  public paginaInicial(): string {
    return this.ehAdmin() ? '/admin' : '/';
  }

  public sair(): void {
    localStorage.removeItem(CHAVE_TOKEN);
  }

  /** O token JWT tem 3 partes separadas por "."; a do meio guarda os dados (exp, scope...). */
  private dadosDoToken(): { exp: number; scope?: string[] | string } | null {
    const token = this.token();
    if (!token) {
      return null;
    }

    try {
      const parteDoMeio = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(parteDoMeio));
    } catch {
      return null;
    }
  }
}
