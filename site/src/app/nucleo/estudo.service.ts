import { Injectable, inject, signal } from '@angular/core';
import { DadosService } from './dados.service';
import { Guarda } from './guarda';
import { Material, Nota, Salvo, TipoSalvo, Topico } from './tipos';
import * as Realce from './realce';

const CHAVE_LIDOS = 'estudos:lidos';
const CHAVE_SALVOS = 'estudos:salvos';
const CHAVE_RECENTES = 'estudos:recentes';
const CHAVE_NOTAS = 'estudos:notas';
const UM_DIA = 24 * 60 * 60 * 1000;

export interface DiaDaSemana {
  inicio: number;
  rotulo: string;
  hoje: boolean;
  total: number;
}

export interface FichaSalva {
  titulo: string;
  sub: string;
  link: string;
  sigla: Topico | null;
}

/**
 * Progresso de quem estuda: textos lidos, sequência de dias, histórico, itens
 * salvos e post-its. Tudo fica só no navegador (chaves `estudos:*`), não há
 * servidor nem conta.
 *
 * `versao` muda a cada gravação: os `computed` das páginas leem esse sinal e
 * se recalculam sozinhos quando o progresso anda — inclusive em outra aba.
 */
@Injectable({ providedIn: 'root' })
export class EstudoService {
  private readonly dados = inject(DadosService);

  readonly versao = signal(0);

  constructor() {
    // Outra aba (ou o jogo, dentro da moldura) gravou: atualiza esta também.
    window.addEventListener('storage', () => this.avisar());
  }

  private avisar(): void {
    this.versao.update((n) => n + 1);
  }

  // --- lidos ------------------------------------------------------------------

  /** { apelido: momento em que foi marcada como lida } */
  lidos(): Record<string, number> {
    this.versao();
    const lidos = Guarda.ler<Record<string, number>>(CHAVE_LIDOS, {});
    return lidos && typeof lidos === 'object' && !Array.isArray(lidos) ? lidos : {};
  }

  lida(apelido: string): boolean {
    return Boolean(this.lidos()[apelido]);
  }

  alternarLida(apelido: string): boolean {
    const lidos = this.lidos();
    if (lidos[apelido]) delete lidos[apelido];
    else lidos[apelido] = Date.now();

    Guarda.gravar(CHAVE_LIDOS, lidos);
    this.avisar();
    return Boolean(lidos[apelido]);
  }

  /** Só conta o que ainda existe no site: um texto apagado não infla o total. */
  totalLidas(): number {
    return Object.keys(this.lidos()).filter((apelido) => this.dados.existeLeitura(apelido)).length;
  }

  progresso(topico: Topico): { feitas: number; total: number; pct: number } {
    const lidos = this.lidos();
    const total = topico.materiais.length;
    const feitas = topico.materiais.filter((material) => lidos[material.apelido]).length;
    return { feitas, total, pct: total ? Math.round((feitas / total) * 100) : 0 };
  }

  /** O próximo texto ainda não lido de uma trilha (ou null se acabou). */
  proxima(topico: Topico): Material | null {
    const lidos = this.lidos();
    return topico.materiais.find((material) => !lidos[material.apelido]) || null;
  }

  /** Leituras concluídas em cada um dos últimos 7 dias, de hoje para trás. */
  semana(): DiaDaSemana[] {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dias: DiaDaSemana[] = [];
    for (let i = 6; i >= 0; i--) {
      const inicio = hoje.getTime() - i * UM_DIA;
      dias.push({
        inicio,
        rotulo: new Date(inicio).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '').slice(0, 3),
        hoje: i === 0,
        total: 0,
      });
    }

    Object.entries(this.lidos()).forEach(([apelido, quando]) => {
      if (!this.dados.existeLeitura(apelido)) return;
      const dia = dias.find((item) => quando >= item.inicio && quando < item.inicio + UM_DIA);
      if (dia) dia.total += 1;
    });

    return dias;
  }

  /**
   * Dias seguidos com pelo menos uma leitura concluída, terminando hoje. Se
   * hoje ainda está em branco, a contagem vale até ontem: a sequência só se
   * perde quando o dia acaba.
   */
  sequencia(): number {
    const lidos = this.lidos();
    const dias = new Set(
      Object.keys(lidos)
        .filter((apelido) => this.dados.existeLeitura(apelido))
        .map((apelido) => new Date(lidos[apelido]).toDateString()),
    );

    const dia = new Date();
    if (!dias.has(dia.toDateString())) dia.setDate(dia.getDate() - 1);

    let total = 0;
    while (dias.has(dia.toDateString())) {
      total += 1;
      dia.setDate(dia.getDate() - 1);
    }
    return total;
  }

  // --- histórico ----------------------------------------------------------------

  recentes(): string[] {
    this.versao();
    const lista = Guarda.ler<string[]>(CHAVE_RECENTES, []);
    return (Array.isArray(lista) ? lista : []).filter((apelido) => this.dados.existeLeitura(apelido));
  }

  registrarVisita(apelido: string): void {
    const lista = this.recentes().filter((item) => item !== apelido);
    lista.unshift(apelido);
    Guarda.gravar(CHAVE_RECENTES, lista.slice(0, 8));
    this.avisar();
  }

  // --- salvos -------------------------------------------------------------------

  salvos(): Salvo[] {
    this.versao();
    const lista = Guarda.ler<Salvo[]>(CHAVE_SALVOS, []);
    return (Array.isArray(lista) ? lista : []).filter((item) => item && this.descreverSalvo(item));
  }

  salvo(tipo: TipoSalvo, id: string): boolean {
    return this.salvos().some((item) => item.tipo === tipo && item.id === id);
  }

  alternarSalvo(tipo: TipoSalvo, id: string): boolean {
    const lista = this.salvos();
    const indice = lista.findIndex((item) => item.tipo === tipo && item.id === id);

    if (indice === -1) lista.unshift({ tipo, id });
    else lista.splice(indice, 1);

    Guarda.gravar(CHAVE_SALVOS, lista);
    this.avisar();
    return indice === -1;
  }

  /** Título, subtítulo e endereço de um item salvo (ou null se ele sumiu). */
  descreverSalvo(item: Salvo): FichaSalva | null {
    if (item.tipo === 'leitura') {
      const leitura = this.dados.leitura(item.id);
      if (!leitura) return null;
      const topico = this.dados.topico(leitura.topico);
      return { titulo: leitura.titulo, sub: 'Texto · ' + topico?.titulo, link: '/leitura/' + item.id, sigla: topico };
    }

    if (item.tipo === 'trecho') {
      const trecho = this.dados.trecho(item.id);
      if (!trecho) return null;
      return {
        titulo: trecho.titulo,
        sub: 'Trecho · ' + Realce.rotulo(trecho.linguagem),
        link: '/snippets?s=' + encodeURIComponent(item.id),
        sigla: this.dados.topico(trecho.topico),
      };
    }

    if (item.tipo === 'demo') {
      const demo = this.dados.demo(item.id);
      if (!demo) return null;
      return { titulo: demo.titulo, sub: 'Playground', link: '/jogar/' + item.id, sigla: null };
    }

    return null;
  }

  // --- post-its -----------------------------------------------------------------

  /** [{ id, texto, cor, leitura? }], da mais nova para a mais antiga. */
  notas(apelido?: string): Nota[] {
    this.versao();
    const lista = Guarda.ler<Nota[]>(CHAVE_NOTAS, []);
    return (Array.isArray(lista) ? lista : []).filter(
      (nota) => nota && typeof nota.texto === 'string' && (!apelido || nota.leitura === apelido),
    );
  }

  /** `posicao` só é usada para devolver ao lugar uma nota apagada sem querer. */
  guardarNota(nota: Nota, posicao = 0): void {
    const lista = this.notas();
    lista.splice(posicao, 0, nota);
    Guarda.gravar(CHAVE_NOTAS, lista);
    this.avisar();
  }

  /** Apaga e devolve { nota, posicao }, para quem quiser desfazer. */
  apagarNota(id: string): { nota: Nota; posicao: number } | null {
    const lista = this.notas();
    const posicao = lista.findIndex((nota) => nota.id === id);
    if (posicao === -1) return null;

    const [nota] = lista.splice(posicao, 1);
    Guarda.gravar(CHAVE_NOTAS, lista);
    this.avisar();
    return { nota, posicao };
  }

  /** Quantos níveis do jogo já foram resolvidos (o jogo guarda o próprio progresso). */
  resolvidosNoJogo(chave: string | undefined): number {
    this.versao();
    if (!chave) return 0;
    const salvo = Guarda.ler<{ resolvidos?: unknown[] } | null>(chave, null);
    return salvo && Array.isArray(salvo.resolvidos) ? salvo.resolvidos.length : 0;
  }
}
