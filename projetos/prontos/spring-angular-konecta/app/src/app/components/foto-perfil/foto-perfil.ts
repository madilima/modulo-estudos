import { Component, model, output } from '@angular/core';
import { AnexarFoto } from '../anexar-foto/anexar-foto';
import { Icone } from '../icone/icone';

/** Escolha da foto de perfil: prévia quadrada + botões "Escolher foto" e "Remover". Uso: [(foto)]="..." */
@Component({
  selector: 'app-foto-perfil',
  imports: [AnexarFoto, Icone],
  template: `
    <div class="previa">
      @if (foto(); as src) {
        <img [src]="src" alt="Prévia da foto de perfil" />
      } @else {
        <app-icone nome="person" />
      }
    </div>

    <div class="acoes">
      <app-anexar-foto
        [(foto)]="foto"
        [ladoMaximo]="400"
        [comIcone]="false"
        [rotulo]="foto() ? 'Trocar foto' : 'Escolher foto'"
        (erro)="erro.emit($event)"
      />
      @if (foto()) {
        <button type="button" class="botao claro pequeno remover" (click)="foto.set(null)">
          <app-icone nome="delete" /> Remover
        </button>
      }
    </div>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .previa {
      display: grid;
      place-items: center;
      flex: none;
      width: 5rem;
      height: 5rem;
      overflow: hidden;
      background: var(--lavanda);
      color: var(--primaria);
      border-radius: 50%;
      box-shadow:
        0 0 0 3px #fff,
        0 0 0 4px var(--borda),
        var(--sombra);
    }

    .previa img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .previa app-icone {
      font-size: 2.5rem;
    }

    .acoes {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .remover app-icone {
      color: var(--secundaria);
    }
  `,
})
export class FotoPerfil {
  public readonly foto = model<string | null>(null);
  public readonly erro = output<string>();
}
