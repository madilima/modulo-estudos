import { Component, computed, inject, input, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { DadosService } from '../nucleo/dados.service';
import { EstudoService } from '../nucleo/estudo.service';
import { FocoService, RITMOS } from '../nucleo/foco.service';
import { plural } from '../nucleo/util';
import { Icone } from '../componentes/icone';
import { Link } from '../componentes/link';
import { Progresso, Sigla } from '../componentes/pecas';
import { PostIts } from '../componentes/postits';

type Aba = 'progresso' | 'foco' | 'anotacoes';

const ABAS: { id: Aba; titulo: string; icone: string }[] = [
  { id: 'progresso', titulo: 'Progresso', icone: 'grafico' },
  { id: 'foco', titulo: 'Foco e revisão', icone: 'relogio' },
  { id: 'anotacoes', titulo: 'Anotações', icone: 'nota' },
];

const DIAS_DA_SEMANA = ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'];
const UM_DIA = 24 * 60 * 60 * 1000;

/** 'AAAA-MM-DD' no fuso de quem está usando (não em UTC). */
function chaveDoDia(data: Date): string {
  return (
    data.getFullYear() + '-' + String(data.getMonth() + 1).padStart(2, '0') + '-' + String(data.getDate()).padStart(2, '0')
  );
}

/**
 * Meu estudo — o painel pessoal de quem estuda, em três abas:
 *   Progresso   meta da semana, atividade, trilhas em andamento, jogos e cópia de segurança
 *   Foco        cronômetro de foco e textos para revisar hoje
 *   Anotações   agenda com um plano para cada dia, lista de tarefas e post-its
 * Tudo fica no navegador, como o resto do progresso.
 */
@Component({
  selector: 'main[pagina-meu-estudo]',
  imports: [Icone, Link, Progresso, Sigla, PostIts],
  templateUrl: './meu-estudo.html',
  host: { id: 'conteudo' },
})
export class PaginaMeuEstudo {
  protected readonly dados = inject(DadosService);
  protected readonly estudo = inject(EstudoService);
  protected readonly foco = inject(FocoService);
  private readonly router = inject(Router);

  /** ?aba=… no endereço, para dar para mandar o link de uma aba. */
  readonly aba = input<string>();

  protected readonly abas = ABAS;
  protected readonly abaAtual = computed<Aba>(() => ABAS.find((item) => item.id === this.aba())?.id || 'progresso');
  protected readonly ritmos = RITMOS;
  protected readonly diasDaSemana = DIAS_DA_SEMANA;

  constructor() {
    inject(Title).setTitle('Caderno Tech · Meu estudo');
  }

  protected escolherAba(aba: Aba): void {
    this.router.navigate([], { queryParams: { aba: aba === 'progresso' ? null : aba }, replaceUrl: true });
  }

  // --- placar ----------------------------------------------------------------------

  private readonly totalDeTextos = this.dados.leituras().length;

  protected readonly placar = computed(() => {
    const lidas = this.estudo.totalLidas();
    const minutos = this.estudo.minutosLidos();
    return [
      { rotulo: 'Textos lidos', valor: String(lidas), detalhe: 'de ' + this.totalDeTextos },
      { rotulo: 'Sequência', valor: plural(this.estudo.sequencia(), 'dia'), detalhe: 'seguidos com leitura' },
      { rotulo: 'Recorde', valor: plural(this.estudo.recordeDeSequencia(), 'dia'), detalhe: 'maior sequência' },
      {
        rotulo: 'Tempo de leitura',
        valor: minutos >= 60 ? Math.floor(minutos / 60) + 'h' + String(minutos % 60).padStart(2, '0') : minutos + ' min',
        detalhe: 'pela estimativa dos textos',
      },
    ];
  });

  // --- progresso -------------------------------------------------------------------

  protected readonly semana = computed(() => {
    const dias = this.estudo.semana();
    const total = dias.reduce((soma, dia) => soma + dia.total, 0);
    const maior = Math.max(1, ...dias.map((dia) => dia.total));
    return {
      dias: dias.map((dia) => ({ ...dia, altura: dia.total ? Math.max(12, (dia.total / maior) * 100) : 0 })),
      total,
      leituras: plural(total, 'leitura'),
      descricao: plural(total, 'leitura concluída', 'leituras concluídas') + ' nos últimos 7 dias',
      media: (total / 7).toFixed(1).replace('.', ','),
    };
  });

  protected readonly meta = computed(() => {
    const alvo = this.estudo.meta();
    const feitas = this.semana().total;
    return {
      alvo,
      feitas,
      andamento: { feitas: Math.min(feitas, alvo), total: alvo },
      rotulo: feitas + ' de ' + plural(alvo, 'texto') + ' nos últimos 7 dias',
      batida: feitas >= alvo,
    };
  });

  protected mudarMeta(passo: number): void {
    this.estudo.definirMeta(this.estudo.meta() + passo);
  }

  /** Trilhas começadas e ainda não terminadas, das mais adiantadas para as menos. */
  protected readonly emAndamento = computed(() =>
    this.dados.dados.topicos
      .map((topico) => ({ topico, andamento: this.estudo.progresso(topico), proxima: this.estudo.proxima(topico) }))
      .filter((item) => item.andamento.feitas > 0)
      .sort((a, b) => b.andamento.pct - a.andamento.pct),
  );

  protected readonly naoComecadas = computed(() => this.dados.dados.topicos.length - this.emAndamento().length);

  protected readonly jogos = computed(() =>
    this.dados.dados.demos
      .filter((demo) => demo.progresso)
      .map((demo) => ({ demo, feitos: Math.min(this.estudo.resolvidosNoJogo(demo.progresso!.chave), demo.progresso!.total) })),
  );

  // --- cópia de segurança ----------------------------------------------------------

  protected readonly avisoDaCopia = signal('');

  protected exportar(): void {
    const arquivo = new Blob([this.estudo.exportar()], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(arquivo);
    link.download = 'caderno-tech-progresso-' + chaveDoDia(new Date()) + '.json';
    link.click();
    URL.revokeObjectURL(link.href);
    this.avisoDaCopia.set('Cópia baixada. Guarde o arquivo para restaurar em outro navegador.');
  }

  protected async importar(evento: Event): Promise<void> {
    const campo = evento.target as HTMLInputElement;
    const arquivo = campo.files?.[0];
    campo.value = '';
    if (!arquivo) return;
    if (!confirm('Restaurar esta cópia? O progresso atual será trocado pelo do arquivo.')) return;
    try {
      const total = this.estudo.importar(await arquivo.text());
      this.avisoDaCopia.set('Cópia restaurada: ' + plural(total, 'item', 'itens') + '.');
    } catch (erro) {
      this.avisoDaCopia.set(erro instanceof SyntaxError ? 'O arquivo não é um JSON válido.' : String((erro as Error).message));
    }
  }

  // --- foco e revisão --------------------------------------------------------------

  protected readonly paraRevisar = computed(() =>
    this.estudo
      .paraRevisar()
      .map((item) => {
        const leitura = this.dados.leitura(item.apelido);
        return leitura
          ? { leitura, topico: this.dados.topico(leitura.topico), quando: item.dias === 1 ? 'lido ontem' : 'lido há ' + item.dias + ' dias' }
          : null;
      })
      .filter((item) => item !== null),
  );

  // --- agenda ----------------------------------------------------------------------

  private readonly hoje = chaveDoDia(new Date());
  /** O primeiro dia do mês que o calendário mostra. */
  protected readonly mes = signal(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  protected readonly diaEscolhido = signal(this.hoje);

  protected readonly tituloDoMes = computed(() => {
    const texto = this.mes().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  });

  protected readonly calendario = computed(() => {
    const agenda = this.estudo.agenda();
    const lidos = this.estudo.lidos();
    const leituras = new Map<string, number>();
    Object.keys(lidos).forEach((apelido) => {
      if (!this.dados.existeLeitura(apelido)) return;
      const dia = chaveDoDia(new Date(lidos[apelido]));
      leituras.set(dia, (leituras.get(dia) || 0) + 1);
    });

    const primeiro = this.mes();
    const vazios = (primeiro.getDay() + 6) % 7; // a semana começa na segunda
    const diasNoMes = new Date(primeiro.getFullYear(), primeiro.getMonth() + 1, 0).getDate();
    const celulas: ({ chave: string; numero: number; plano: string; leituras: number; hoje: boolean } | null)[] = [];
    for (let i = 0; i < vazios; i++) celulas.push(null);
    for (let numero = 1; numero <= diasNoMes; numero++) {
      const chave = chaveDoDia(new Date(primeiro.getFullYear(), primeiro.getMonth(), numero));
      celulas.push({ chave, numero, plano: agenda[chave] || '', leituras: leituras.get(chave) || 0, hoje: chave === this.hoje });
    }
    return celulas;
  });

  protected readonly dia = computed(() => {
    const chave = this.diaEscolhido();
    const [ano, mes, numero] = chave.split('-').map(Number);
    const data = new Date(ano, mes - 1, numero);
    const texto = data.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
    const lidos = this.estudo.lidos();
    const lidasNoDia = this.dados
      .leituras()
      .filter((leitura) => lidos[leitura.apelido] && chaveDoDia(new Date(lidos[leitura.apelido])) === chave);
    return {
      chave,
      titulo: (chave === this.hoje ? 'Hoje, ' : '') + texto,
      plano: this.estudo.agenda()[chave] || '',
      lidas: lidasNoDia,
    };
  });

  /** Os próximos dias (a partir de hoje) que já têm um plano escrito. */
  protected readonly proximosPlanos = computed(() =>
    Object.entries(this.estudo.agenda())
      .filter(([chave]) => chave >= this.hoje)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(0, 5)
      .map(([chave, texto]) => {
        const [ano, mes, numero] = chave.split('-').map(Number);
        const data = new Date(ano, mes - 1, numero);
        const rotulo =
          chave === this.hoje
            ? 'Hoje'
            : chave === chaveDoDia(new Date(Date.now() + UM_DIA))
              ? 'Amanhã'
              : data.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' });
        return { chave, rotulo, texto };
      }),
  );

  protected mudarMes(passo: number): void {
    const atual = this.mes();
    this.mes.set(new Date(atual.getFullYear(), atual.getMonth() + passo, 1));
  }

  protected voltarParaHoje(): void {
    this.mes.set(new Date(new Date().getFullYear(), new Date().getMonth(), 1));
    this.diaEscolhido.set(this.hoje);
  }

  protected abrirDia(chave: string): void {
    const [ano, mes] = chave.split('-').map(Number);
    this.mes.set(new Date(ano, mes - 1, 1));
    this.diaEscolhido.set(chave);
  }

  protected readonly salvoAgora = signal(false);

  protected salvarPlano(texto: string): void {
    this.estudo.anotarDia(this.diaEscolhido(), texto);
    this.salvoAgora.set(true);
    setTimeout(() => this.salvoAgora.set(false), 1500);
  }

  // --- tarefas ---------------------------------------------------------------------

  protected readonly tarefas = computed(() => this.estudo.tarefas());
  protected readonly feitas = computed(() => this.tarefas().filter((item) => item.feita).length);

  protected criarTarefa(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();
    this.estudo.criarTarefa(campo.value);
    campo.value = '';
    campo.focus();
  }
}
