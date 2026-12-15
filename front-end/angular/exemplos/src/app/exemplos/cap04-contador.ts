// Capítulo 4: signals.
//   signal()       valor que muda (leitura: valor(), escrita: set/update)
//   computed()     valor DERIVADO, recalculado só quando o que ele lê muda
//   effect()       efeito colateral quando signals mudam (log, localStorage...)
//   linkedSignal() valor editável que "reinicia" quando outro signal muda
import { Component, computed, effect, linkedSignal, signal } from '@angular/core';

interface OpcaoFrete {
  nome: string;
  dias: number;
}

const FRETES: Record<string, OpcaoFrete[]> = {
  Sudeste: [
    { nome: 'Expresso', dias: 1 },
    { nome: 'Normal', dias: 3 },
  ],
  Norte: [
    { nome: 'Normal', dias: 7 },
    { nome: 'Econômico', dias: 12 },
  ],
};

@Component({
  selector: 'app-contador',
  template: `
    <section class="caixa">
      <h3>signal + computed</h3>
      <p class="numero">{{ valor() }}</p>
      <p>Dobro: {{ dobro() }} · {{ par() ? 'par' : 'ímpar' }}</p>
      <div class="linha">
        <button type="button" (click)="valor.update((v) => v - passo())">−{{ passo() }}</button>
        <button type="button" class="primario" (click)="valor.update((v) => v + passo())">
          +{{ passo() }}
        </button>
        <button type="button" (click)="valor.set(0)">Zerar</button>
        <label class="inline">
          Passo
          <select [value]="passo()" (change)="mudarPasso($event)">
            <option value="1">1</option>
            <option value="5">5</option>
            <option value="10">10</option>
          </select>
        </label>
      </div>
      <p class="suave">Abra o console (F12): o effect() registra cada mudança.</p>
    </section>

    <section class="caixa">
      <h3>linkedSignal</h3>
      <div class="linha" role="group" aria-label="Região">
        @for (regiao of regioes; track regiao) {
          <button type="button" [class.primario]="regiao === regiaoAtual()" (click)="regiaoAtual.set(regiao)">
            {{ regiao }}
          </button>
        }
      </div>
      <p>Opções de frete:</p>
      @for (opcao of opcoes(); track opcao.nome) {
        <label>
          <input
            type="radio"
            name="frete"
            [checked]="opcao === freteEscolhido()"
            (change)="freteEscolhido.set(opcao)"
          />
          {{ opcao.nome }} ({{ opcao.dias }} dia(s))
        </label>
      }
      <p>
        Escolhido: <strong>{{ freteEscolhido().nome }}</strong>. Troque a região: a escolha volta para a
        primeira opção da nova lista.
      </p>
    </section>

    <section class="caixa">
      <h3>Por que signals? (OnPush é o padrão no Angular 22)</h3>
      <p>Propriedade comum: <strong>{{ comum }}</strong> · Signal: <strong>{{ comSignal() }}</strong></p>
      <div class="linha">
        <button type="button" (click)="mudarComumDepois()">Mudar a propriedade em 1 s</button>
        <button type="button" (click)="mudarSignalDepois()">Mudar o signal em 1 s</button>
      </div>
      <p class="suave">
        Clique no primeiro e espere: nada muda. A propriedade mudou na memória, mas ninguém avisou o
        Angular. Ela só aparece quando algo pedir para atualizar esta tela: um clique ou um signal
        mudando (o segundo botão mostra os dois de uma vez).
      </p>
    </section>
  `,
  styles: `
    .numero {
      font-size: 3rem;
      font-weight: 700;
      margin: 0;
    }
    label.inline {
      display: inline-flex;
      gap: 0.4rem;
      align-items: center;
      margin: 0;
    }
  `,
})
export default class Contador {
  protected readonly valor = signal(0);
  protected readonly passo = signal(1);

  // computed: nunca "esquece" de atualizar, e só recalcula quando valor() muda
  protected readonly dobro = computed(() => this.valor() * 2);
  protected readonly par = computed(() => this.valor() % 2 === 0);

  protected readonly regioes = Object.keys(FRETES);
  protected readonly regiaoAtual = signal('Sudeste');
  protected readonly opcoes = computed(() => FRETES[this.regiaoAtual()]);
  // Começa (e recomeça) na primeira opção sempre que opcoes() muda, mas aceita set()
  protected readonly freteEscolhido = linkedSignal(() => this.opcoes()[0]);

  protected comum = 'antes';
  protected readonly comSignal = signal('antes');

  constructor() {
    // effect: roda uma vez ao criar e de novo sempre que valor() ou passo() mudarem
    effect(() => {
      console.log(`[cap04] valor = ${this.valor()}, passo = ${this.passo()}`);
    });
  }

  protected mudarPasso(evento: Event) {
    this.passo.set(Number((evento.target as HTMLSelectElement).value));
  }

  protected mudarComumDepois() {
    setTimeout(() => (this.comum = this.horaAgora()), 1000);
  }

  protected mudarSignalDepois() {
    setTimeout(() => this.comSignal.set(this.horaAgora()), 1000);
  }

  private horaAgora() {
    return new Date().toLocaleTimeString('pt-BR');
  }
}
