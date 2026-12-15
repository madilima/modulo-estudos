import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { DadosService } from '../nucleo/dados.service';
import { ExemploLab } from '../nucleo/tipos';
import * as Realce from '../nucleo/realce';
import { copiar, plural } from '../nucleo/util';
import { Icone } from '../componentes/icone';
import { confirmar } from '../componentes/janela';
import { HtmlConfiavel, Link } from '../componentes/link';
import { trabalhador } from './laboratorio.trabalhador';

const LIMITE_DE_TEMPO = 3000;
const LIMITE_DE_LINHAS = 400;

type TipoDeLinha = 'log' | 'aviso' | 'erro' | 'fim';

interface Aberto {
  id: string;
  titulo: string;
  secao: string;
  origem: string | null;
  original: string;
}

interface Execucao {
  worker?: Worker;
  quadro?: HTMLIFrameElement;
  ouvinte?: (evento: MessageEvent) => void;
  relogio: number;
}

/**
 * Laboratório de JavaScript: um editor e um console. O código digitado roda
 * em um Web Worker — fora da página (não trava a tela), sem acesso ao DOM e
 * com limite de tempo, para um laço infinito não derrubar a aba.
 *
 * De onde vem o código que abre no editor:
 *     /laboratorio?e=lab-3            um exemplo da lista (blocos dos resumos que rodam sozinhos)
 *     /laboratorio?de=<texto>&c=…     um bloco enviado pelo botão "Rodar" de uma leitura
 */
@Component({
  selector: 'main[pagina-laboratorio]',
  imports: [Icone, Link, HtmlConfiavel],
  templateUrl: './laboratorio.html',
  host: { id: 'conteudo', '(window:resize)': 'medir()' },
})
export class PaginaLaboratorio {
  protected readonly dados = inject(DadosService);
  private readonly router = inject(Router);
  private readonly rota = inject(ActivatedRoute);

  protected readonly exemplos = this.dados.laboratorio;
  protected readonly total = this.exemplos.length;

  private readonly entrada = viewChild.required<ElementRef<HTMLTextAreaElement>>('entrada');
  private readonly realce = viewChild.required<ElementRef<HTMLElement>>('realce');
  private readonly numeros = viewChild.required<ElementRef<HTMLElement>>('numeros');
  private readonly mesa = viewChild.required<ElementRef<HTMLElement>>('mesa');
  private readonly tela = viewChild.required<ElementRef<HTMLElement>>('saida');

  /** O que está aberto: um exemplo da lista ou um bloco vindo de uma leitura. */
  protected readonly atual = signal<Aberto>({ id: '', titulo: 'Rascunho', secao: '', origem: null, original: '' });
  protected readonly codigo = signal('');
  protected readonly altura = signal(0);

  protected readonly linhas = signal<{ tipo: TipoDeLinha; texto: string }[]>([]);
  protected readonly estado = signal<{ texto: string; cor: string }>({ texto: 'Pronto', cor: 'neutro' });
  protected readonly copiado = signal('Copiar');

  private execucao: Execucao | null = null;

  // --- editor: <textarea> transparente por cima do código realçado ---------------------

  /** A quebra final garante altura para uma última linha vazia. */
  protected readonly realcado = computed(() => Realce.realcar(this.codigo(), 'javascript') + '\n');
  private readonly quantasLinhas = computed(() => this.codigo().split('\n').length);
  protected readonly numeracao = computed(() =>
    Array.from({ length: this.quantasLinhas() }, (_, i) => i + 1).join('\n') + '\n',
  );
  protected readonly medidas = computed(
    () =>
      'JavaScript · ' + plural(this.quantasLinhas(), 'linha') + (this.codigo() !== this.atual().original ? ' · editado' : ''),
  );
  protected readonly nomeDoArquivo = computed(() => (this.atual().id ? this.atual().id + '.js' : 'rascunho.js'));

  protected readonly leitura = computed(() => this.dados.leitura(this.atual().origem));
  protected readonly trilhaDaLeitura = computed(() => this.dados.topico(this.leitura()?.topico));

  /** Os exemplos vêm na ordem dos textos; cada texto vira um grupo. */
  protected readonly grupos = (() => {
    const grupos: { origem: string; itens: ExemploLab[] }[] = [];
    this.exemplos.forEach((exemplo) => {
      const ultimo = grupos[grupos.length - 1];
      if (ultimo && ultimo.origem === exemplo.origem) ultimo.itens.push(exemplo);
      else grupos.push({ origem: exemplo.origem, itens: [exemplo] });
    });
    return grupos;
  })();

  private readonly consulta = toSignal(this.rota.queryParamMap, { requireSync: true });

  constructor() {
    inject(Title).setTitle('Caderno Tech · Laboratório de JavaScript');

    // O endereço decide o que abre no editor.
    effect(() => {
      const consulta = this.consulta();
      untracked(() => {
        const enviado = consulta.get('c');
        const origem = this.dados.leitura(consulta.get('de')) ? consulta.get('de') : null;

        if (enviado !== null) {
          const leitura = this.dados.leitura(origem);
          this.abrir({
            id: '',
            titulo: leitura ? 'Bloco de “' + leitura.titulo + '”' : 'Rascunho',
            secao: '',
            origem,
            original: enviado,
          });
          // Código vindo de uma leitura: a pessoa clicou em "Rodar", então já roda.
          setTimeout(() => this.rodar());
        } else if (!this.abrirExemplo(consulta.get('e'))) {
          if (this.exemplos.length > 0) this.abrirExemplo(this.exemplos[0].id);
          else this.abrir({ id: '', titulo: 'Rascunho', secao: '', origem: null, original: 'console.log("Olá, laboratório!");' });
        }
      });
    });

    afterNextRender(() => {
      this.medir();
      document.fonts?.ready.then(() => this.medir());
    });

    inject(DestroyRef).onDestroy(() => this.parar());
  }

  /** Altura conforme o conteúdo, dentro dos limites definidos no CSS. */
  protected medir(): void {
    const entrada = this.entrada().nativeElement;
    const alturaDaLinha = parseFloat(getComputedStyle(entrada).lineHeight) || 21;
    this.altura.set(this.quantasLinhas() * alturaDaLinha + 30);
    setTimeout(() => this.sincronizarRolagem());
  }

  protected digitar(): void {
    this.codigo.set(this.entrada().nativeElement.value);
    this.medir();
  }

  protected sincronizarRolagem(): void {
    const entrada = this.entrada().nativeElement;
    const realce = this.realce().nativeElement;
    realce.scrollTop = entrada.scrollTop;
    realce.scrollLeft = entrada.scrollLeft;
    this.numeros().nativeElement.scrollTop = entrada.scrollTop;
  }

  protected tecla(evento: KeyboardEvent): void {
    const entrada = this.entrada().nativeElement;

    if ((evento.ctrlKey || evento.metaKey) && evento.key === 'Enter') {
      evento.preventDefault();
      this.rodar();
      return;
    }

    // Tab indenta em vez de sair do campo (Esc + Tab continua saindo).
    if (evento.key === 'Tab' && !evento.shiftKey && !evento.ctrlKey && !evento.metaKey && !evento.altKey) {
      evento.preventDefault();
      entrada.setRangeText('  ', entrada.selectionStart, entrada.selectionEnd, 'end');
      this.digitar();
    }

    if (evento.key === 'Escape') entrada.blur();
  }

  // --- console ------------------------------------------------------------------------

  protected limparSaida(): void {
    this.linhas.set([]);
  }

  private escrever(tipo: TipoDeLinha, texto: string): void {
    const escritas = this.linhas().length;
    if (escritas > LIMITE_DE_LINHAS) return;
    if (escritas === LIMITE_DE_LINHAS) {
      tipo = 'aviso';
      texto = '… saída cortada em ' + LIMITE_DE_LINHAS + ' linhas';
    }
    this.linhas.update((lista) => [...lista, { tipo, texto }]);
    setTimeout(() => {
      const tela = this.tela().nativeElement;
      tela.scrollTop = tela.scrollHeight;
    });
  }

  private mostrarEstado(texto: string, cor = 'neutro'): void {
    this.estado.set({ texto, cor });
  }

  // --- execução -------------------------------------------------------------------------

  private parar(): void {
    if (!this.execucao) return;
    clearTimeout(this.execucao.relogio);
    this.execucao.worker?.terminate();
    if (this.execucao.quadro) {
      if (this.execucao.ouvinte) window.removeEventListener('message', this.execucao.ouvinte);
      this.execucao.quadro.remove();
    }
    this.execucao = null;
  }

  protected rodar(): void {
    this.parar();
    this.limparSaida();
    this.mostrarEstado('Rodando…', 'lilas');

    const codigo = this.codigo();
    const inicio = performance.now();
    let terminou = false;

    const receber = (mensagem: { tipo?: unknown; texto?: string }) => {
      if (!mensagem || typeof mensagem.tipo !== 'string') return;
      const tipo = mensagem.tipo as TipoDeLinha | 'fim';

      if (tipo !== 'fim') {
        this.escrever(tipo, mensagem.texto || '');

        // Blocos de um texto às vezes continuam o bloco anterior (usam uma
        // função ou variável declarada antes). O erro sozinho não explica isso.
        if (tipo === 'erro' && /^ReferenceError/.test(mensagem.texto || '') && this.atual().origem && !this.atual().id) {
          this.escrever(
            'aviso',
            'Dica: este bloco pode depender de algo declarado em um trecho anterior do texto. Cole a declaração aqui em cima e rode de novo.',
          );
        }
        return;
      }

      // "fim" chega quando o código síncrono acaba. O worker continua vivo até
      // o limite de tempo, para saídas atrasadas (setTimeout, promessas).
      terminou = true;
      const ms = Math.max(1, Math.round(performance.now() - inicio));
      const houveErro = this.linhas().some((linha) => linha.tipo === 'erro');

      if (this.linhas().length === 0) this.escrever('aviso', 'O código rodou, mas não imprimiu nada. Use console.log para ver um valor.');
      this.escrever('fim', houveErro ? 'Terminou com erro em ' + ms + ' ms' : 'Concluído em ' + ms + ' ms');
      this.mostrarEstado(houveErro ? 'Erro' : 'OK · ' + ms + ' ms', houveErro ? 'erro' : 'menta');
    };

    const estourou = () => {
      const atrasado = !terminou;
      this.parar();
      if (atrasado) {
        this.escrever('erro', 'Interrompido: o código passou de ' + LIMITE_DE_TEMPO / 1000 + ' segundos (laço infinito?).');
        this.mostrarEstado('Interrompido', 'erro');
      }
    };

    const fonte = '(' + trabalhador.toString() + ')';

    try {
      const worker = new Worker(URL.createObjectURL(new Blob([fonte + '(false);'], { type: 'text/javascript' })));
      this.execucao = { worker, relogio: window.setTimeout(estourou, LIMITE_DE_TEMPO) };
      worker.onmessage = (evento) => receber(evento.data);
      worker.onerror = (evento) => {
        evento.preventDefault();
        receber({ tipo: 'erro', texto: evento.message || 'Erro ao executar' });
        receber({ tipo: 'fim' });
      };
      worker.postMessage(codigo);
    } catch {
      // Sem Worker (alguns navegadores bloqueiam): roda em um iframe isolado.
      // Funciona igual, só não consegue interromper laço infinito.
      const quadro = document.createElement('iframe');
      quadro.setAttribute('sandbox', 'allow-scripts');
      quadro.style.display = 'none';
      quadro.srcdoc = '<script>' + fonte + '(true);<\/script>';

      const ouvinte = (evento: MessageEvent) => {
        if (evento.source === quadro.contentWindow) receber(evento.data);
      };

      this.execucao = { quadro, ouvinte, relogio: window.setTimeout(estourou, LIMITE_DE_TEMPO) };
      window.addEventListener('message', ouvinte);
      quadro.addEventListener('load', () => quadro.contentWindow?.postMessage(codigo, '*'));
      document.body.appendChild(quadro);
    }
  }

  protected limpar(): void {
    this.parar();
    this.limparSaida();
    this.mostrarEstado('Pronto');
  }

  protected restaurar(): void {
    this.codigo.set(this.atual().original);
    this.entrada().nativeElement.value = this.atual().original;
    this.medir();
    this.entrada().nativeElement.focus();
  }

  protected async copiarCodigo(): Promise<void> {
    const deuCerto = await copiar(this.codigo());
    confirmar(this.copiado, deuCerto ? 'Copiado' : 'Não deu');
  }

  // --- exemplos ----------------------------------------------------------------------------

  private abrir(novo: Aberto): void {
    this.parar();
    this.atual.set(novo);
    this.codigo.set(novo.original);
    this.limparSaida();
    this.mostrarEstado('Pronto');

    // O <textarea> não é ligado ao sinal (perderia a posição do cursor a cada tecla).
    setTimeout(() => {
      const entrada = this.entrada().nativeElement;
      entrada.value = novo.original;
      entrada.scrollTop = 0;
      this.medir();
    });
  }

  private abrirExemplo(id: string | null): boolean {
    const exemplo = this.exemplos.find((item) => item.id === id);
    if (!exemplo) return false;
    this.abrir({
      id: exemplo.id,
      titulo: exemplo.titulo,
      secao: exemplo.secao,
      origem: exemplo.leitura,
      original: exemplo.codigo,
    });
    return true;
  }

  protected escolher(id: string): void {
    this.router.navigate([], { relativeTo: this.rota, queryParams: { e: id }, replaceUrl: true });
    if (window.matchMedia('(max-width: 63.99rem)').matches) this.mesa().nativeElement.scrollIntoView();
  }
}
