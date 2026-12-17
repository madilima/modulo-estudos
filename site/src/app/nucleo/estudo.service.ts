import { Injectable, inject, signal } from '@angular/core';
import { DadosService } from './dados.service';
import { Guarda } from './guarda';
import { Material, Nota, Salvo, TipoSalvo, Topico } from './tipos';
import * as Realce from './realce';

const CHAVE_LIDOS = 'estudos:lidos';
const CHAVE_SALVOS = 'estudos:salvos';
const CHAVE_RECENTES = 'estudos:recentes';
const CHAVE_NOTAS = 'estudos:notas';
const CHAVE_META = 'estudos:meta';
const CHAVE_REVISOES = 'estudos:revisoes';
const CHAVE_FOCOS = 'estudos:focos';
const CHAVE_AGENDA = 'estudos:agenda';
const CHAVE_TAREFAS = 'estudos:tarefas';
const UM_DIA = 24 * 60 * 60 * 1000;

export interface DiaDaSemana {
  inicio: number;
  rotulo: string;
  hoje: boolean;
  total: number;
}

export interface DiaDoCalendario {
  inicio: number;
  total: number;
  hoje: boolean;
  futuro: boolean;
}

export interface Tarefa {
  id: string;
  texto: string;
  feita: boolean;
}

/** Depois de quantos dias da leitura um texto volta para revisão. */
export const INTERVALOS_DE_REVISAO = [1, 3, 7, 14, 30];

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

  /** Os dias (meia-noite, em ms) em que houve pelo menos uma leitura concluída. */
  private diasComLeitura(): Map<number, number> {
    const lidos = this.lidos();
    const dias = new Map<number, number>();
    Object.keys(lidos)
      .filter((apelido) => this.dados.existeLeitura(apelido))
      .forEach((apelido) => {
        const dia = meiaNoite(lidos[apelido]);
        dias.set(dia, (dias.get(dia) || 0) + 1);
      });
    return dias;
  }

  /** A maior sequência de dias seguidos com leitura, em todo o histórico. */
  recordeDeSequencia(): number {
    const dias = [...this.diasComLeitura().keys()].sort((a, b) => a - b);
    let recorde = 0;
    let atual = 0;
    let anterior = 0;
    for (const dia of dias) {
      // Comparar datas, e não ms, evita erro de uma hora nos dias de horário de verão.
      atual = anterior && new Date(anterior + UM_DIA * 1.5).toDateString() === new Date(dia).toDateString() ? atual + 1 : 1;
      recorde = Math.max(recorde, atual);
      anterior = dia;
    }
    return recorde;
  }

  /**
   * As últimas `semanas` semanas, de segunda a domingo, terminando na semana
   * de hoje. Os dias depois de hoje vêm marcados como futuro.
   */
  calendario(semanas: number): DiaDoCalendario[] {
    const contagem = this.diasComLeitura();
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const desdeSegunda = (hoje.getDay() + 6) % 7;
    const inicio = new Date(hoje);
    inicio.setDate(hoje.getDate() - desdeSegunda - (semanas - 1) * 7);

    const dias: DiaDoCalendario[] = [];
    const dia = new Date(inicio);
    for (let i = 0; i < semanas * 7; i++) {
      const ms = dia.getTime();
      dias.push({ inicio: ms, total: contagem.get(ms) || 0, hoje: ms === hoje.getTime(), futuro: ms > hoje.getTime() });
      dia.setDate(dia.getDate() + 1);
    }
    return dias;
  }

  /** Minutos de leitura dos textos já lidos (pela estimativa de cada texto). */
  minutosLidos(): number {
    const lidos = this.lidos();
    return this.dados.leituras().reduce((soma, leitura) => soma + (lidos[leitura.apelido] ? leitura.minutos : 0), 0);
  }

  // --- meta da semana --------------------------------------------------------------

  /** Quantos textos por semana a pessoa quer ler (padrão: 5). */
  meta(): number {
    this.versao();
    const meta = Guarda.ler<number>(CHAVE_META, 5);
    return Number.isInteger(meta) && meta > 0 && meta <= 99 ? meta : 5;
  }

  definirMeta(meta: number): void {
    Guarda.gravar(CHAVE_META, Math.min(99, Math.max(1, Math.round(meta))));
    this.avisar();
  }

  // --- revisão espaçada ------------------------------------------------------------

  /**
   * Textos lidos há 1, 3, 7, 14 ou 30 dias: rever nesses intervalos fixa o
   * conteúdo. Some da lista o que já foi revisado hoje.
   */
  paraRevisar(): { apelido: string; dias: number }[] {
    const lidos = this.lidos();
    const revisoes = Guarda.ler<Record<string, number>>(CHAVE_REVISOES, {}) || {};
    const hoje = meiaNoite(Date.now());
    return Object.keys(lidos)
      .filter((apelido) => this.dados.existeLeitura(apelido))
      .map((apelido) => ({ apelido, dias: Math.round((hoje - meiaNoite(lidos[apelido])) / UM_DIA) }))
      .filter((item) => INTERVALOS_DE_REVISAO.includes(item.dias))
      .filter((item) => !revisoes[item.apelido] || meiaNoite(revisoes[item.apelido]) !== hoje)
      .sort((a, b) => b.dias - a.dias);
  }

  marcarRevisado(apelido: string): void {
    const revisoes = Guarda.ler<Record<string, number>>(CHAVE_REVISOES, {}) || {};
    revisoes[apelido] = Date.now();
    Guarda.gravar(CHAVE_REVISOES, revisoes);
    this.avisar();
  }

  // --- blocos de foco (cronômetro) --------------------------------------------------

  /** Blocos de foco concluídos hoje. */
  focosDeHoje(): number {
    this.versao();
    const focos = Guarda.ler<Record<string, number>>(CHAVE_FOCOS, {}) || {};
    return focos[new Date().toDateString()] || 0;
  }

  registrarFoco(): void {
    const focos = Guarda.ler<Record<string, number>>(CHAVE_FOCOS, {}) || {};
    const hoje = new Date().toDateString();
    focos[hoje] = (focos[hoje] || 0) + 1;
    // Só os últimos 60 dias: o registro não cresce para sempre.
    const limite = Date.now() - 60 * UM_DIA;
    Object.keys(focos).forEach((dia) => {
      if (new Date(dia).getTime() < limite) delete focos[dia];
    });
    Guarda.gravar(CHAVE_FOCOS, focos);
    this.avisar();
  }

  // --- agenda: um plano escrito para cada dia ------------------------------------------

  /** { 'AAAA-MM-DD': texto } */
  agenda(): Record<string, string> {
    this.versao();
    const agenda = Guarda.ler<Record<string, string>>(CHAVE_AGENDA, {});
    return agenda && typeof agenda === 'object' && !Array.isArray(agenda) ? agenda : {};
  }

  anotarDia(dia: string, texto: string): void {
    const agenda = this.agenda();
    if (texto.trim()) agenda[dia] = texto.slice(0, 1000);
    else delete agenda[dia];
    Guarda.gravar(CHAVE_AGENDA, agenda);
    this.avisar();
  }

  // --- lista de tarefas ---------------------------------------------------------------

  tarefas(): Tarefa[] {
    this.versao();
    const lista = Guarda.ler<Tarefa[]>(CHAVE_TAREFAS, []);
    return (Array.isArray(lista) ? lista : []).filter((item) => item && typeof item.texto === 'string');
  }

  private gravarTarefas(lista: Tarefa[]): void {
    Guarda.gravar(CHAVE_TAREFAS, lista);
    this.avisar();
  }

  criarTarefa(texto: string): void {
    const limpo = texto.trim().slice(0, 200);
    if (!limpo) return;
    this.gravarTarefas([{ id: Date.now().toString(36), texto: limpo, feita: false }, ...this.tarefas()]);
  }

  alternarTarefa(id: string): void {
    this.gravarTarefas(this.tarefas().map((item) => (item.id === id ? { ...item, feita: !item.feita } : item)));
  }

  apagarTarefa(id: string): void {
    this.gravarTarefas(this.tarefas().filter((item) => item.id !== id));
  }

  limparFeitas(): void {
    this.gravarTarefas(this.tarefas().filter((item) => !item.feita));
  }

  // --- cópia de segurança ------------------------------------------------------------

  /** As chaves do navegador que guardam progresso: as do site e as dos jogos. */
  private chavesDeProgresso(): string[] {
    const dosJogos = this.dados.dados.demos.map((demo) => demo.progresso?.chave).filter((chave): chave is string => !!chave);
    const chaves: string[] = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const chave = localStorage.key(i)!;
        if (chave.startsWith('estudos:') || dosJogos.includes(chave)) chaves.push(chave);
      }
    } catch {
      /* sem armazenamento não há o que copiar */
    }
    return chaves.sort();
  }

  exportar(): string {
    const valores: Record<string, unknown> = {};
    this.chavesDeProgresso().forEach((chave) => (valores[chave] = Guarda.ler(chave, null)));
    return JSON.stringify({ app: 'caderno-tech', versao: 1, exportadoEm: new Date().toISOString(), valores }, null, 2);
  }

  /** Devolve quantas chaves foram restauradas; lança erro se o arquivo não for uma cópia válida. */
  importar(texto: string): number {
    const copia = JSON.parse(texto);
    if (!copia || copia.app !== 'caderno-tech' || typeof copia.valores !== 'object' || !copia.valores) {
      throw new Error('Este arquivo não é uma cópia do progresso do Caderno Tech.');
    }
    const dosJogos = this.dados.dados.demos.map((demo) => demo.progresso?.chave);
    let total = 0;
    Object.entries(copia.valores as Record<string, unknown>).forEach(([chave, valor]) => {
      if (!chave.startsWith('estudos:') && !dosJogos.includes(chave)) return;
      Guarda.gravar(chave, valor);
      total += 1;
    });
    this.avisar();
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

function meiaNoite(momento: number): number {
  const dia = new Date(momento);
  dia.setHours(0, 0, 0, 0);
  return dia.getTime();
}
