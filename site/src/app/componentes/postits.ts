import { Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { DadosService } from '../nucleo/dados.service';
import { EstudoService } from '../nucleo/estudo.service';
import { Nota } from '../nucleo/tipos';
import { plural } from '../nucleo/util';
import { Icone } from './icone';
import { Link } from './link';

const CORES = [
  { id: 'manteiga', nome: 'Amarelo' },
  { id: 'menta', nome: 'Verde' },
  { id: 'rosa', nome: 'Rosa' },
  { id: 'lilas', nome: 'Lilás' },
];

const LIMITE = 280;

/**
 * O mural de post-its.
 *
 *     <article postits></article>                    todas as notas
 *     <article postits [leitura]="apelido"></article> só as daquele texto
 *
 * Uma nota escrita dentro de uma leitura fica presa a ela e, no mural da
 * painel Meu estudo, vira um atalho de volta. Tudo fica no navegador.
 */
@Component({
  selector: 'article[postits]',
  imports: [Icone, Link],
  host: { class: 'cartao postits' },
  template: `
    <div class="cartao__cabeca">
      <h2 class="cartao__titulo"><svg icone="nota"></svg>{{ leitura() ? 'Notas deste texto' : 'Post-its' }}</h2>
      <span class="texto-pequeno" aria-live="polite">{{ quantas() }}</span>
    </div>
    <div class="cartao__corpo">
      <form class="postits__novo" (submit)="fixar($event)">
        <textarea
          #campo
          class="campo"
          rows="2"
          [attr.maxlength]="limite"
          aria-label="Escrever um post-it"
          [placeholder]="leitura() ? 'Uma dúvida ou ideia sobre este texto…' : 'Anote um lembrete de estudo…'"
          (keydown.enter)="enter($event)"
        ></textarea>
        <div class="fileira fileira--entre">
          <div class="postits__cores" role="group" aria-label="Cor do post-it">
            @for (item of cores; track item.id) {
              <button
                type="button"
                class="postits__cor"
                [attr.data-cor]="item.id"
                [attr.aria-label]="item.nome"
                [attr.aria-pressed]="item.id === cor()"
                (click)="cor.set(item.id)"
              ></button>
            }
          </div>
          <button type="submit" class="botao botao--pequeno botao--secundario"><svg icone="nota"></svg>Fixar</button>
        </div>
      </form>
      <div class="postits__mural">
        @if (apagada()) {
          <div class="postits__desfazer">
            <span>Post-it removido.</span>
            <button #desfazer type="button" class="link-seta" (click)="desfazerRemocao()">Desfazer</button>
          </div>
        }
        @for (nota of notas(); track nota.id) {
          <div class="postit" [attr.data-cor]="corDa(nota)">
            <div>
              <p>{{ nota.texto }}</p>
              @if (origem(nota); as origem) {
                <a [link]="'/leitura/' + nota.leitura">{{ origem.titulo }}</a>
              }
            </div>
            <button type="button" aria-label="Apagar post-it" (click)="apagar(nota.id)"><svg icone="fechar"></svg></button>
          </div>
        }
      </div>
    </div>
  `,
})
export class PostIts {
  private readonly estudo = inject(EstudoService);
  private readonly dados = inject(DadosService);

  readonly leitura = input<string>('');

  protected readonly cores = CORES;
  protected readonly limite = LIMITE;
  protected readonly cor = signal(CORES[0].id);
  /** A última remoção, para desfazer. */
  protected readonly apagada = signal<{ nota: Nota; posicao: number } | null>(null);

  private readonly campo = viewChild.required<ElementRef<HTMLTextAreaElement>>('campo');
  private readonly botaoDesfazer = viewChild<ElementRef<HTMLButtonElement>>('desfazer');

  protected readonly notas = computed(() => this.estudo.notas(this.leitura() || undefined));
  protected readonly quantas = computed(() => plural(this.notas().length, 'nota'));

  protected corDa(nota: Nota): string {
    return CORES.some((item) => item.id === nota.cor) ? nota.cor : CORES[0].id;
  }

  /** No mural geral, a nota presa a um texto vira atalho para ele. */
  protected origem(nota: Nota) {
    return !this.leitura() && nota.leitura ? this.dados.leitura(nota.leitura) : null;
  }

  protected fixar(evento: Event): void {
    evento.preventDefault();
    const campo = this.campo().nativeElement;
    const texto = campo.value.trim();
    if (!texto) {
      campo.focus();
      return;
    }

    const nota: Nota = { id: Date.now().toString(36), texto, cor: this.cor() };
    if (this.leitura()) nota.leitura = this.leitura();

    this.estudo.guardarNota(nota);
    this.apagada.set(null);
    campo.value = '';
    campo.focus();
  }

  /** Enter fixa; Shift+Enter quebra a linha. */
  protected enter(evento: Event): void {
    const tecla = evento as KeyboardEvent;
    if (tecla.shiftKey || tecla.isComposing) return;
    this.fixar(evento);
  }

  protected apagar(id: string): void {
    this.apagada.set(this.estudo.apagarNota(id));
    setTimeout(() => this.botaoDesfazer()?.nativeElement.focus());
  }

  protected desfazerRemocao(): void {
    const apagada = this.apagada();
    if (!apagada) return;
    this.estudo.guardarNota(apagada.nota, apagada.posicao);
    this.apagada.set(null);
  }
}
