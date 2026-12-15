import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom, map, Observable, tap } from 'rxjs';
import { ARMAZENAMENTO } from '../compartilhado/tokens';
import { Usuario } from '../modelos';

export const CHAVE_TOKEN = 'helpdesk.token';

interface RespostaLogin {
  token: string;
  usuario: Usuario;
}

/** Quem está logado. Guarda o token no localStorage para sobreviver a um F5. */
@Service()
export class Sessao {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly armazenamento = inject(ARMAZENAMENTO);

  private readonly _token = signal<string | null>(this.armazenamento.getItem(CHAVE_TOKEN));
  private readonly _usuario = signal<Usuario | null>(null);

  readonly token = this._token.asReadonly();
  readonly usuario = this._usuario.asReadonly();
  readonly logado = computed(() => this._usuario() !== null);
  readonly ehAtendente = computed(() => this._usuario()?.papel === 'atendente');

  /**
   * Roda ANTES do app abrir (provideAppInitializer no app.config.ts):
   * se havia um token salvo, pergunta à API quem é o usuário.
   */
  async restaurar(): Promise<void> {
    if (!this._token()) return;
    try {
      this._usuario.set(await firstValueFrom(this.http.get<Usuario>('/api/eu')));
    } catch {
      this.limpar(); // token vencido ou inválido
    }
  }

  entrar(email: string, senha: string): Observable<Usuario> {
    return this.http.post<RespostaLogin>('/api/login', { email, senha }).pipe(
      tap(({ token, usuario }) => {
        this.armazenamento.setItem(CHAVE_TOKEN, token);
        this._token.set(token);
        this._usuario.set(usuario);
      }),
      map(({ usuario }) => usuario),
    );
  }

  sair(motivo?: 'expirou') {
    this.limpar();
    this.router.navigate(['/entrar'], { queryParams: motivo ? { motivo } : {} });
  }

  private limpar() {
    this.armazenamento.removeItem(CHAVE_TOKEN);
    this._token.set(null);
    this._usuario.set(null);
  }
}
