import { Component, computed, input } from '@angular/core';
import { UsuarioResumo } from '../../models/usuario';

/** Foto da pessoa. Se ela não tiver foto, mostra as iniciais do nome. */
@Component({
  selector: 'app-avatar',
  host: { '[style.--tamanho]': 'tamanho()', '[class.quadrado]': 'quadrado()' },
  template: `
    @if (usuario().imagemPerfil; as imagem) {
      <img [src]="imagem" [alt]="usuario().nomeCompleto" />
    } @else {
      <span class="iniciais" aria-hidden="true">{{ iniciais() }}</span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-shrink: 0;
    }

    img,
    .iniciais {
      width: var(--tamanho);
      height: var(--tamanho);
      border-radius: 50%;
      background: var(--lavanda);
      box-shadow:
        0 0 0 2px #fff,
        0 0 0 3px var(--borda);
    }

    :host(.quadrado) img,
    :host(.quadrado) .iniciais {
      border-radius: var(--raio);
      box-shadow: none;
    }

    img {
      object-fit: cover;
    }

    .iniciais {
      display: grid;
      place-items: center;
      font-family: var(--fonte-titulo);
      font-weight: 700;
      font-size: calc(var(--tamanho) * 0.38);
      color: var(--primaria-escura);
    }
  `,
})
export class Avatar {
  public readonly usuario = input.required<UsuarioResumo>();
  public readonly tamanho = input('2.5rem');
  /** Cantos arredondados em vez de círculo (para fotos em moldura). */
  public readonly quadrado = input(false);

  /** "Ana Souza" vira "AS". */
  public readonly iniciais = computed(() => {
    const partes = this.usuario().nomeCompleto.trim().split(/\s+/);
    let iniciais = '';
    for (const parte of partes.slice(0, 2)) {
      if (parte) {
        iniciais += parte[0].toUpperCase();
      }
    }
    return iniciais;
  });
}
