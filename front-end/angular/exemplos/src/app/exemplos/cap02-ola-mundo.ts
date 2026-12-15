// Capítulo 2: o menor componente útil.
// Um componente é uma CLASSE com o decorador @Component, que liga a classe a um template.
import { Component, signal } from '@angular/core';

@Component({
  // Como usar o componente em outro template: <app-ola-mundo />
  selector: 'app-ola-mundo',
  // Template "inline". Em componentes maiores, use templateUrl: './arquivo.html'
  template: `
    <div class="caixa">
      <h3>Olá, {{ nome() }}!</h3>
      <p>Hoje você está estudando {{ assunto }}, versão {{ versao }}.</p>
      <p class="suave">Este texto tem {{ nome().length }} letras no nome.</p>
      <button type="button" class="primario" (click)="trocarNome()">Trocar nome</button>
    </div>
  `,
  // Estes estilos valem SÓ para este componente (encapsulamento de estilos)
  styles: `
    h3 {
      color: var(--destaque);
    }
  `,
})
export default class OlaMundo {
  // Valor fixo: uma propriedade comum serve
  protected readonly assunto = 'Angular';
  protected readonly versao = 22;

  // Valor que muda e precisa atualizar a tela: um signal
  protected readonly nome = signal('Maria');

  private readonly nomes = ['Maria', 'João', 'Ana', 'Pedro'];

  protected trocarNome() {
    const posicao = this.nomes.indexOf(this.nome());
    this.nome.set(this.nomes[(posicao + 1) % this.nomes.length]);
  }
}
