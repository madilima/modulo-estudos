import { Component, input } from '@angular/core';
import { Icone } from '../icone/icone';

/** Cor de destaque do ícone da barra de título. */
export type CorJanela = 'rosa' | 'verde' | 'amarelo' | 'lavanda' | 'primaria' | 'secundaria';

/**
 * Cartão no estilo "janela de sistema" anos 2000: barra de título com o título centralizado.
 * Conteúdo extra na barra de título pode ser projetado com o atributo `barra`
 * e uma barra de status no rodapé com o atributo `status`.
 */
@Component({
  selector: 'app-janela',
  imports: [Icone],
  host: { '[class.destaque]': 'destaque()', '[class.colada]': 'colada()' },
  template: `
    <header class="barra" [class.livre]="!titulo()" [class]="cor()">
      @if (titulo()) {
        <span class="titulo">
          @if (icone(); as nomeIcone) {
            <app-icone [nome]="nomeIcone" />
          }
          <span class="texto-titulo">{{ titulo() }}</span>
        </span>
      }
      <span class="extra"><ng-content select="[barra]" /></span>
    </header>

    <div class="corpo">
      <ng-content />
    </div>

    <ng-content select="[status]" />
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
    }

    :host(.destaque) {
      box-shadow: var(--sombra-destaque);
      border-color: #fff;
    }

    .barra {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 0.75rem;
      min-height: 2.75rem;
      padding: 0.5rem 1rem;
      background: var(--superficie-baixa);
      border-bottom: 1px solid var(--borda);
      border-radius: calc(var(--raio-grande) - 1px) calc(var(--raio-grande) - 1px) 0 0;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      color: var(--texto);
    }

    .barra.livre {
      display: flex;
    }

    .titulo {
      grid-column: 2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      min-width: 0;
      text-transform: uppercase;
    }

    .texto-titulo {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .titulo app-icone {
      color: var(--acento, var(--primaria));
      font-size: 1.15rem;
    }

    .rosa { --acento: var(--secundaria-hover); }
    .verde { --acento: var(--verde-escuro); }
    .amarelo { --acento: #b58a00; }
    .lavanda { --acento: var(--primaria-hover); }
    .primaria { --acento: var(--primaria); }
    .secundaria { --acento: var(--secundaria); }

    .extra {
      grid-column: 3;
      justify-self: end;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      min-width: 0;
      font-weight: 500;
      letter-spacing: 0;
      color: var(--texto-fraco);
    }

    .barra.livre .extra {
      flex: 1;
      justify-self: auto;
      color: var(--texto);
    }

    .extra:empty {
      display: none;
    }

    .corpo {
      flex: 1;
      min-height: 0;
      padding: 1.25rem;
    }

    :host(.colada) .corpo {
      padding: 0;
    }
  `,
})
export class Janela {
  public readonly titulo = input<string>();
  public readonly icone = input<string>();
  public readonly cor = input<CorJanela>('primaria');
  /** Sombra maior e borda branca: a janela fica "na frente" das outras. */
  public readonly destaque = input(false);
  /** Tira o espaçamento interno, para conteúdos que ocupam a janela inteira. */
  public readonly colada = input(false);
}
