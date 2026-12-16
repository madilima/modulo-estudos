import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Icone } from '../icone/icone';

/**
 * Barra superior com a marca Konecta.
 * Com [navegacao]="true" mostra os links e o botão Sair (no celular eles viram um dock fixo embaixo).
 * Sem navegação (login e cadastro) vira uma "barra de menus" de sistema anos 2000.
 */
@Component({
  selector: 'app-topo',
  imports: [RouterLink, RouterLinkActive, Icone],
  host: { '[class.menus]': '!navegacao()' },
  template: `
    <div class="conteudo">
      <a class="marca" [routerLink]="inicio()">
        <span class="logo"><app-icone nome="auto_awesome" [preenchido]="true" /></span>
        Konecta
      </a>

      @if (navegacao()) {
        <nav aria-label="Navegação principal">
          @if (admin()) {
            <span class="selo">Admin</span>
            <a routerLink="/admin" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">
              <app-icone nome="groups" /> <span>Comunidades</span>
            </a>
            <a routerLink="/admin/usuarios" routerLinkActive="ativo">
              <app-icone nome="manage_accounts" /> <span>Usuários</span>
            </a>
          } @else {
            <a routerLink="/" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">
              <app-icone nome="home" /> <span>Início</span>
            </a>
            <a routerLink="/comunidades" routerLinkActive="ativo">
              <app-icone nome="groups" /> <span>Comunidades</span>
            </a>
            <a routerLink="/chat" routerLinkActive="ativo">
              <app-icone nome="forum" /> <span>Chat</span>
            </a>
            <a routerLink="/perfil" routerLinkActive="ativo" [routerLinkActiveOptions]="{ exact: true }">
              <app-icone nome="person" /> <span>Meu perfil</span>
            </a>
          }
          <button type="button" class="sair" (click)="sair()">
            <app-icone nome="logout" /> <span>Sair</span>
          </button>
        </nav>
      } @else {
        <span class="menu-sistema" aria-hidden="true">
          <span>Arquivo</span><span>Editar</span><span>Visualizar</span><span>Janela</span><span>Ajuda</span>
        </span>
        <span class="relogio">
          <span class="online"><i></i> Online</span>
          <app-icone nome="wifi" />
          {{ hoje }}
        </span>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 5;
      background: rgb(255 255 255 / 0.85);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--borda);
    }

    .conteudo {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      max-width: 84rem;
      margin: 0 auto;
      padding: 0.75rem 1.25rem;
    }

    .marca {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      font-family: var(--fonte-titulo);
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--texto);
      text-decoration: none;
    }

    .logo {
      display: grid;
      place-items: center;
      width: 2.4rem;
      height: 2.4rem;
      border-radius: 0.7rem;
      background: var(--primaria);
      color: #fff;
      font-size: 1.1rem;
    }

    nav {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    nav a,
    .sair {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font: inherit;
      font-size: 0.95rem;
      font-weight: 500;
      color: var(--texto);
      text-decoration: none;
      white-space: nowrap;
      padding: 0.45rem 0.95rem;
      border: 0;
      border-radius: 999px;
      background: none;
      cursor: pointer;
      transition: background 0.15s;
    }

    nav a app-icone,
    .sair app-icone {
      display: none;
    }

    nav a:hover,
    .sair:hover {
      background: var(--superficie-media);
      text-decoration: none;
    }

    nav a.ativo {
      background: var(--primaria);
      color: #fff;
      font-weight: 600;
    }

    .sair {
      margin-left: 0.5rem;
      border: 1px solid var(--borda);
      background: var(--superficie);
    }

    .sair app-icone {
      display: inline;
      color: var(--secundaria);
    }

    .selo {
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.2rem 0.7rem;
      margin-right: 0.35rem;
      background: var(--amarelo);
      color: var(--amarelo-escuro);
      border-radius: 999px;
    }

    /* Barra de menus (login e cadastro) */
    :host(.menus) .conteudo {
      max-width: none;
      padding: 0.45rem 1.25rem;
    }

    :host(.menus) .marca {
      font-size: 1rem;
    }

    :host(.menus) .logo {
      width: 1.6rem;
      height: 1.6rem;
      border-radius: 0.45rem;
      font-size: 0.85rem;
    }

    .menu-sistema {
      flex: 1;
      display: flex;
      gap: 1.1rem;
      font-size: 0.85rem;
      color: var(--texto-suave);
    }

    .relogio {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.85rem;
      font-weight: 500;
    }

    .online {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.1rem 0.65rem;
      border-radius: 999px;
      background: var(--primaria-clara);
      color: var(--primaria-escura);
      font-size: 0.75rem;
      font-weight: 600;
    }

    .online i {
      width: 0.45rem;
      height: 0.45rem;
      border-radius: 50%;
      background: var(--primaria);
    }

    @media (max-width: 960px) {
      nav a,
      .sair {
        padding: 0.4rem 0.65rem;
        font-size: 0.875rem;
      }
    }

    @media (max-width: 640px) {
      /* backdrop-filter prenderia o dock (position: fixed) dentro da barra */
      :host {
        backdrop-filter: none;
        background: rgb(255 255 255 / 0.96);
      }

      .menu-sistema {
        display: none;
      }

      .selo {
        display: none;
      }

      /* Dock de navegação fixo embaixo */
      nav {
        position: fixed;
        left: 50%;
        bottom: 0.75rem;
        transform: translateX(-50%);
        gap: 0.15rem;
        padding: 0.4rem;
        background: rgb(255 255 255 / 0.8);
        backdrop-filter: blur(16px);
        border: 1px solid var(--borda);
        border-radius: var(--raio-enorme);
        box-shadow: var(--sombra-destaque);
      }

      nav a,
      .sair {
        flex-direction: column;
        gap: 0.1rem;
        margin: 0;
        padding: 0.35rem 0.6rem;
        border: 0;
        border-radius: var(--raio-grande);
        background: none;
        font-size: 0.65rem;
      }

      nav a app-icone,
      .sair app-icone {
        display: inline;
        font-size: 1.5rem;
      }
    }
  `,
})
export class Topo {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  public readonly navegacao = input(false);
  public readonly admin = computed(() => this.navegacao() && this.authService.ehAdmin());
  public readonly inicio = computed(() => (this.navegacao() ? this.authService.paginaInicial() : '/'));
  /** Ex.: "Qui 4 Dez", como no relógio da barra de menus. */
  public readonly hoje = Topo.formatarHoje(new Date());

  private static formatarHoje(data: Date): string {
    const dias = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    return `${dias[data.getDay()]} ${data.getDate()} ${meses[data.getMonth()]}`;
  }

  public sair(): void {
    this.authService.sair();
    this.router.navigate(['/login']);
  }
}
