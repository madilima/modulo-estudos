// Capítulo 6: RxJS na prática, numa busca "enquanto digita".
//   toObservable(signal) -> debounceTime -> distinctUntilChanged -> switchMap -> toSignal
// A "API" é falsa (sem internet) e demora um tempo aleatório para responder,
// para dar para ver o switchMap CANCELANDO buscas que ficaram velhas.
import { DatePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, interval, map, Observable, of, switchMap, tap, timer } from 'rxjs';

const CIDADES = [
  'Aracaju', 'Belém', 'Belo Horizonte', 'Boa Vista', 'Brasília', 'Campo Grande', 'Cuiabá',
  'Curitiba', 'Florianópolis', 'Fortaleza', 'Goiânia', 'João Pessoa', 'Macapá', 'Maceió', 'Manaus',
  'Natal', 'Palmas', 'Porto Alegre', 'Porto Velho', 'Recife', 'Rio Branco', 'Rio de Janeiro',
  'Salvador', 'São Luís', 'São Paulo', 'Teresina', 'Vitória',
];

/** Tira acentos e deixa minúsculo, para "sao" achar "São Paulo". */
export function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

/** API falsa: um Observable que responde depois de 200 a 1200 ms. */
export function buscarCidades(termo: string, registrar: (msg: string) => void): Observable<string[]> {
  return new Observable<string[]>((assinante) => {
    registrar(`▶ buscando "${termo}"`);
    let terminou = false;
    const espera = 200 + Math.random() * 1000;
    const relogio = setTimeout(() => {
      terminou = true;
      const achadas = CIDADES.filter((cidade) => normalizar(cidade).includes(normalizar(termo)));
      registrar(`✔ ${achadas.length} resultado(s) para "${termo}" (${Math.round(espera)} ms)`);
      assinante.next(achadas);
      assinante.complete();
    }, espera);

    // Esta função roda no unsubscribe. O switchMap faz isso quando chega um termo novo.
    return () => {
      clearTimeout(relogio);
      if (!terminou) registrar(`✕ cancelada "${termo}"`);
    };
  });
}

@Component({
  selector: 'app-rxjs-busca',
  imports: [DatePipe],
  template: `
    <div class="duas-colunas">
      <section class="caixa">
        <h3>Busca de capitais</h3>
        <label>
          Digite rápido (ex.: "porto")
          <input [value]="termo()" (input)="termo.set(lerValor($event))" />
        </label>
        @if (carregando()) {
          <p class="suave">Carregando...</p>
        }
        <ul>
          @for (cidade of resultados(); track cidade) {
            <li>{{ cidade }}</li>
          }
        </ul>
      </section>

      <section class="caixa">
        <h3>O que aconteceu</h3>
        <ol class="eventos" reversed>
          @for (evento of eventos(); track $index) {
            <li [class.erro]="evento.startsWith('✕')" [class.ok]="evento.startsWith('✔')">{{ evento }}</li>
          }
        </ol>
        <button type="button" (click)="eventos.set([])">Limpar</button>
      </section>
    </div>

    <section class="caixa">
      <h3>Observables com tempo</h3>
      <p>Agora: {{ agora() | date: 'HH:mm:ss' }} (toSignal + timer)</p>
      <p>Você está nesta página há {{ segundos() }} s (subscribe + takeUntilDestroyed)</p>
    </section>
  `,
  styles: `
    .duas-colunas {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1rem;
    }
    .eventos {
      font-family: ui-monospace, monospace;
      font-size: 0.85rem;
      max-height: 14rem;
      overflow-y: auto;
    }
  `,
})
export default class RxjsBusca {
  protected readonly termo = signal('');
  protected readonly carregando = signal(false);
  protected readonly eventos = signal<string[]>([]);

  // O fluxo: cada letra digitada vira um valor no Observable
  protected readonly resultados = toSignal(
    toObservable(this.termo).pipe(
      debounceTime(300), // espera a pessoa parar de digitar por 300 ms
      map((termo) => termo.trim()),
      distinctUntilChanged(), // ignora se o termo não mudou ("sao" -> "sao ")
      tap(() => this.carregando.set(true)),
      // switchMap: começa a busca nova e CANCELA a anterior, se ainda não respondeu
      switchMap((termo) => (termo ? buscarCidades(termo, (msg) => this.registrar(msg)) : of([]))),
      tap(() => this.carregando.set(false)),
    ),
    { initialValue: [] as string[] },
  );

  // toSignal assina e cancela sozinho quando o componente é destruído
  protected readonly agora = toSignal(timer(0, 1000).pipe(map(() => new Date())));

  protected readonly segundos = signal(0);

  constructor() {
    // Assinatura "manual": sem takeUntilDestroyed, o interval continuaria rodando para sempre
    interval(1000)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.segundos.update((s) => s + 1));
  }

  protected lerValor(evento: Event) {
    return (evento.target as HTMLInputElement).value;
  }

  private registrar(mensagem: string) {
    this.eventos.update((lista) => [mensagem, ...lista].slice(0, 30));
  }
}
