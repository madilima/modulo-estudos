// Menu dos exemplos. A lista vem da configuração de rotas (app.routes.ts):
// cada rota com "data" vira um item do menu.
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { DadosExemplo, routes } from './app.routes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="pagina">
      <aside>
        <h1>Exemplos de Angular</h1>
        <nav aria-label="Exemplos">
          @for (exemplo of exemplos; track exemplo.caminho) {
            <a
              [routerLink]="exemplo.caminho"
              routerLinkActive="ativo"
              ariaCurrentWhenActive="page"
            >
              <small>Cap. {{ exemplo.capitulo }}</small> {{ exemplo.titulo }}
            </a>
          }
        </nav>
      </aside>
      <main>
        @if (atual(); as exemplo) {
          <h2>{{ exemplo.titulo }}</h2>
          <p class="arquivo">
            Código: <code>src/app/exemplos/{{ exemplo.arquivo }}</code>
          </p>
        }
        <router-outlet />
      </main>
    </div>
  `,
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);

  protected readonly exemplos = routes
    .filter((rota) => rota.data)
    .map((rota) => ({ caminho: rota.path ?? '', ...(rota.data as DadosExemplo) }));

  // A URL atual como signal: o Router avisa por um Observable, e toSignal converte
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((evento) => evento instanceof NavigationEnd),
      map((evento) => evento.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  protected readonly atual = computed(() =>
    this.exemplos.find((exemplo) => this.url().startsWith(`/${exemplo.caminho}`)),
  );
}
