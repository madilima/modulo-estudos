import { Component, input, model, output } from '@angular/core';
import { Icone } from '../icone/icone';

/**
 * Diminui a foto e devolve ela como texto (data URL em JPEG), pronta para mandar para a API.
 * Fotos grandes demais deixariam o post pesado.
 */
async function reduzirFoto(arquivo: File, ladoMaximo: number): Promise<string> {
  const imagem = await createImageBitmap(arquivo);

  let largura = imagem.width;
  let altura = imagem.height;
  const maiorLado = Math.max(largura, altura);
  if (maiorLado > ladoMaximo) {
    largura = Math.round((largura * ladoMaximo) / maiorLado);
    altura = Math.round((altura * ladoMaximo) / maiorLado);
  }

  const canvas = document.createElement('canvas');
  canvas.width = largura;
  canvas.height = altura;

  const desenho = canvas.getContext('2d')!;
  desenho.fillStyle = '#fff';
  desenho.fillRect(0, 0, largura, altura);
  desenho.drawImage(imagem, 0, 0, largura, altura);
  return canvas.toDataURL('image/jpeg', 0.85);
}

/** Botão "Foto" que abre o seletor de arquivos. Uso: <app-anexar-foto [(foto)]="..." /> */
@Component({
  selector: 'app-anexar-foto',
  imports: [Icone],
  template: `
    <label class="botao claro pequeno">
      @if (comIcone()) {
        <app-icone nome="image" />
      }
      {{ rotulo() }}
      <input type="file" accept="image/*" hidden (change)="escolher($event)" />
    </label>
  `,
  styles: `
    app-icone {
      color: var(--primaria);
    }
  `,
})
export class AnexarFoto {
  public readonly foto = model<string | null>(null);
  public readonly rotulo = input('Foto');
  public readonly comIcone = input(true);
  /** Tamanho máximo do maior lado da foto, em pixels. */
  public readonly ladoMaximo = input(1280);
  public readonly erro = output<string>();

  public async escolher(evento: Event): Promise<void> {
    const campo = evento.target as HTMLInputElement;
    const arquivo = campo.files?.[0];
    campo.value = '';
    if (!arquivo) {
      return;
    }

    try {
      const fotoReduzida = await reduzirFoto(arquivo, this.ladoMaximo());
      this.foto.set(fotoReduzida);
    } catch {
      this.erro.emit('Não foi possível ler essa foto. Escolha outra imagem.');
    }
  }
}
