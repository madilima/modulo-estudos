// Capítulo 6: pipes (formatam valores no template) e diretivas (dão comportamento a elementos).
// Os pipes e diretivas próprios ficam em src/app/compartilhado/.
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  I18nPluralPipe,
  JsonPipe,
  KeyValuePipe,
  PercentPipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { Component, signal } from '@angular/core';
import { AutoFoco } from '../compartilhado/auto-foco';
import { CpfPipe } from '../compartilhado/cpf-pipe';
import { Destaque } from '../compartilhado/destaque';
import { IniciaisPipe } from '../compartilhado/iniciais-pipe';

@Component({
  selector: 'app-pipes-diretivas',
  imports: [
    CurrencyPipe,
    DatePipe,
    DecimalPipe,
    PercentPipe,
    UpperCasePipe,
    TitleCasePipe,
    SlicePipe,
    JsonPipe,
    KeyValuePipe,
    I18nPluralPipe,
    CpfPipe,
    IniciaisPipe,
    Destaque,
    AutoFoco,
  ],
  template: `
    <section class="caixa">
      <h3>Pipes prontos (em pt-BR, configurado no app.config.ts)</h3>
      <table>
        <tbody>
          <tr><td><code>currency</code></td><td>{{ preco | currency }}</td></tr>
          <tr><td><code>currency: 'USD'</code></td><td>{{ preco | currency: 'USD' }}</td></tr>
          <tr><td><code>number: '1.2-2'</code></td><td>{{ pi | number: '1.2-2' }}</td></tr>
          <tr><td><code>percent: '1.0-1'</code></td><td>{{ taxa | percent: '1.0-1' }}</td></tr>
          <tr><td><code>date: 'dd/MM/yyyy'</code></td><td>{{ hoje | date: 'dd/MM/yyyy' }}</td></tr>
          <tr><td><code>date: 'fullDate'</code></td><td>{{ hoje | date: 'fullDate' }}</td></tr>
          <tr><td><code>date: 'short'</code></td><td>{{ hoje | date: 'short' }}</td></tr>
          <tr><td><code>uppercase</code></td><td>{{ 'angular' | uppercase }}</td></tr>
          <tr><td><code>titlecase</code></td><td>{{ 'maria da silva' | titlecase }}</td></tr>
          <tr><td><code>slice: 0:3</code></td><td>{{ linguagens | slice: 0 : 3 }}</td></tr>
          <tr>
            <td><code>i18nPlural</code></td>
            <td>
              {{ mensagens() | i18nPlural: plural }}
              <button type="button" (click)="mensagens.update((n) => n + 1)">+1</button>
              <button type="button" (click)="mensagens.set(0)">Zerar</button>
            </td>
          </tr>
        </tbody>
      </table>
      <p><code>keyvalue</code> percorre um objeto:</p>
      <ul>
        @for (par of usuario | keyvalue; track par.key) {
          <li>{{ par.key }}: {{ par.value }}</li>
        }
      </ul>
      <p><code>json</code> (ótimo para depurar):</p>
      <pre>{{ usuario | json }}</pre>
    </section>

    <section class="caixa">
      <h3>Pipes próprios</h3>
      <label>
        Nome (o campo já começa focado: diretiva appAutoFoco)
        <input appAutoFoco [value]="nome()" (input)="nome.set(lerValor($event))" />
      </label>
      <label>
        CPF (só números)
        <input inputmode="numeric" [value]="cpf()" (input)="cpf.set(lerValor($event))" />
      </label>
      <div class="linha">
        <span class="avatar" aria-hidden="true">{{ nome() | iniciais }}</span>
        <span>{{ nome() }} · CPF {{ cpf() | cpf }}</span>
      </div>
    </section>

    <section class="caixa">
      <h3>Diretiva de atributo: appDestaque</h3>
      <p appDestaque>Passe o mouse aqui (cor padrão).</p>
      <p appDestaque="#bae6fd">Aqui a cor vem do atributo: appDestaque="#bae6fd".</p>
      <button type="button" appDestaque="#bbf7d0">Também funciona com foco (use Tab)</button>
    </section>
  `,
  styles: `
    table td {
      padding: 0.15rem 0.6rem 0.15rem 0;
      border-bottom: 1px solid var(--borda);
    }
    .avatar {
      display: inline-grid;
      place-items: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      background: var(--destaque);
      color: var(--destaque-texto);
      font-weight: 700;
    }
    p[appDestaque] {
      padding: 0.3rem 0.5rem;
      border-radius: 6px;
    }
  `,
})
export default class PipesDiretivas {
  protected readonly preco = 1234.5;
  protected readonly pi = 3.14159;
  protected readonly taxa = 0.256;
  protected readonly hoje = new Date();
  protected readonly linguagens = ['TypeScript', 'Java', 'Python', 'COBOL', 'Go'];
  protected readonly usuario = { nome: 'Ana', papel: 'admin', ativo: true };
  protected readonly mensagens = signal(0);
  protected readonly plural = {
    '=0': 'Nenhuma mensagem',
    '=1': 'Uma mensagem',
    other: '# mensagens',
  };

  protected readonly nome = signal('Maria Pereira da Silva');
  protected readonly cpf = signal('12345678909');

  protected lerValor(evento: Event) {
    return (evento.target as HTMLInputElement).value;
  }
}
