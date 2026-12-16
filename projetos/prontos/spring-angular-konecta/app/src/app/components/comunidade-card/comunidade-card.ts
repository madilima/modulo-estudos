import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Comunidade } from '../../models/comunidade';
import { Icone } from '../icone/icone';

/** Cartão da comunidade nas listas (capa, foto, nome e membros). Botões extras entram pelo <ng-content>. */
@Component({
  selector: 'app-comunidade-card',
  imports: [RouterLink, Icone],
  template: `
    <header class="barra" aria-hidden="true">
      <span class="membros">
        <app-icone nome="group" />
        {{ comunidade().totalMembros }} {{ comunidade().totalMembros === 1 ? 'membro' : 'membros' }}
      </span>
    </header>

    <a class="link" [routerLink]="link()">
      <div class="capa">
        @if (comunidade().capa; as src) {
          <img [src]="src" alt="" loading="lazy" />
        }
      </div>
      <div class="foto">
        @if (comunidade().imagem; as src) {
          <img [src]="src" alt="" loading="lazy" />
        } @else {
          <app-icone nome="groups" />
        }
      </div>
      <h2>{{ comunidade().nome }}</h2>
      @if (comunidade().descricao) {
        <p>{{ comunidade().descricao }}</p>
      }
    </a>

    <div class="rodape">
      <ng-content />
    </div>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      min-width: 0;
      background: var(--superficie);
      border: 1px solid var(--borda);
      border-radius: var(--raio-grande);
      box-shadow: var(--sombra);
      overflow: hidden;
      transition: transform 0.15s, box-shadow 0.15s;
    }

    :host(:hover) {
      transform: translateY(-2px);
      box-shadow: var(--sombra-destaque);
    }

    .barra {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0.55rem 0.9rem;
      background: var(--superficie-baixa);
      border-bottom: 1px solid var(--borda);
    }

    .membros {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      padding: 0.1rem 0.6rem;
      border-radius: 999px;
      background: var(--primaria-clara);
      color: var(--primaria-escura);
      font-size: 0.72rem;
      font-weight: 600;
    }

    .link {
      flex: 1;
      display: block;
      padding-bottom: 0.25rem;
      color: inherit;
      font-weight: normal;
      text-decoration: none;
    }

    .link:hover h2 {
      color: var(--primaria);
    }

    .capa {
      height: 7rem;
      margin: 0.75rem 0.75rem 0;
      border-radius: 0.75rem;
      overflow: hidden;
    }

    /* O degradê fica atrás da foto: aparece se não houver capa ou se ela não carregar */
    .capa {
      background:
        radial-gradient(circle at 20% 30%, rgb(255 255 255 / 0.7) 0 8%, transparent 9%),
        linear-gradient(135deg, var(--primaria-clara), var(--rosa) 55%, var(--amarelo));
    }

    .capa img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .foto {
      display: grid;
      place-items: center;
      width: 3.75rem;
      height: 3.75rem;
      margin: -1.9rem 0 0 1.5rem;
      position: relative;
      background: var(--lavanda);
      color: var(--primaria);
      border: 3px solid #fff;
      border-radius: 0.9rem;
      box-shadow: var(--sombra);
      overflow: hidden;
    }

    .foto img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .foto app-icone {
      font-size: 1.9rem;
    }

    h2 {
      margin: 0.6rem 1rem 0.25rem;
      font-size: 1.2rem;
      overflow-wrap: anywhere;
    }

    p {
      margin: 0 1rem;
      color: var(--texto-suave);
      font-size: 0.875rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .rodape {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 0.5rem;
      padding: 0.75rem 1rem 1rem;
    }

    .rodape:empty {
      display: none;
    }
  `,
})
export class ComunidadeCard {
  public readonly comunidade = input.required<Comunidade>();
  public readonly link = input.required<string | (string | number)[]>();
}
