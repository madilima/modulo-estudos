import { Component, input } from '@angular/core';
import { Icone } from '../icone/icone';

/**
 * Header da comunidade: capa em cima, foto sobreposta, nome e descrição.
 * Botões de ação (entrar, sair, editar...) entram pelo <ng-content>.
 */
@Component({
  selector: 'app-cabecalho-comunidade',
  imports: [Icone],
  template: `
    <header class="barra" aria-hidden="true">
      <span class="titulo">Comunidade</span>
    </header>

    <div class="capa">
      @if (capa(); as src) {
        <img [src]="src" alt="" />
      }
    </div>

    <div class="info">
      <div class="foto">
        @if (imagem(); as src) {
          <img [src]="src" [alt]="'Foto de ' + nome()" />
        } @else {
          <app-icone nome="groups" />
        }
      </div>

      <div class="texto">
        <h1>{{ nome() || 'Nova comunidade' }}</h1>
        @if (totalMembros() !== null) {
          <span class="chip">
            <app-icone nome="group" />
            {{ totalMembros() }} {{ totalMembros() === 1 ? 'membro' : 'membros' }}
          </span>
        }
        @if (descricao()) {
          <p>{{ descricao() }}</p>
        }
      </div>

      <div class="acoes">
        <ng-content />
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      background: var(--superficie);
      border: 1px solid #fff;
      border-radius: var(--raio-enorme);
      box-shadow: var(--sombra-destaque);
      overflow: hidden;
    }

    .barra {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 2.75rem;
      padding: 0.6rem 1rem;
      background: var(--superficie-baixa);
      border-bottom: 1px solid var(--borda);
    }

    .titulo {
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .capa {
      height: 13rem;
      margin: 1rem 1rem 0;
      border-radius: var(--raio-grande);
      overflow: hidden;
    }

    /* O degradê fica atrás da foto: aparece se não houver capa ou se ela não carregar */
    .capa {
      background:
        radial-gradient(circle at 15% 35%, rgb(255 255 255 / 0.7) 0 5%, transparent 6%),
        radial-gradient(circle at 80% 25%, rgb(255 255 255 / 0.55) 0 3%, transparent 4%),
        linear-gradient(135deg, var(--primaria-clara), var(--rosa) 55%, var(--amarelo));
    }

    .capa img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .info {
      display: flex;
      align-items: flex-end;
      gap: 1.25rem;
      padding: 0 1.25rem 1.25rem;
    }

    .foto {
      flex: none;
      display: grid;
      place-items: center;
      width: 7.5rem;
      height: 7.5rem;
      margin: -3.75rem 0 0 1rem;
      position: relative;
      background: var(--lavanda);
      color: var(--primaria);
      border: 4px solid #fff;
      border-radius: var(--raio-enorme);
      box-shadow: var(--sombra-destaque);
      overflow: hidden;
    }

    .foto img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .foto app-icone {
      font-size: 3.5rem;
    }

    .texto {
      flex: 1;
      min-width: 0;
      padding-top: 0.75rem;
    }

    h1 {
      margin: 0 0 0.45rem;
      font-size: 2.25rem;
      overflow-wrap: anywhere;
    }

    p {
      margin: 0.6rem 0 0;
      color: var(--texto-suave);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .acoes {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      justify-content: flex-end;
    }

    .acoes:empty {
      display: none;
    }

    @media (max-width: 640px) {
      .capa {
        height: 8rem;
        margin: 0.75rem 0.75rem 0;
      }

      .info {
        flex-direction: column;
        align-items: flex-start;
        gap: 0.5rem;
      }

      .foto {
        width: 5.5rem;
        height: 5.5rem;
        margin: -2.75rem 0 0 0.5rem;
      }

      h1 {
        font-size: 1.6rem;
      }

      .acoes {
        justify-content: flex-start;
      }
    }
  `,
})
export class CabecalhoComunidade {
  public readonly nome = input.required<string>();
  public readonly descricao = input<string | null>(null);
  public readonly imagem = input<string | null>(null);
  public readonly capa = input<string | null>(null);
  /** null esconde o contador. */
  public readonly totalMembros = input<number | null>(null);
}
