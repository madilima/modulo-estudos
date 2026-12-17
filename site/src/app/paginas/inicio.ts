import { Component, computed, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { DadosService } from '../nucleo/dados.service';
import { EstudoService } from '../nucleo/estudo.service';
import { Pergunta, Topico } from '../nucleo/tipos';
import { dataBr, diaDoAno, duracao, plural, rolarPara } from '../nucleo/util';
import { Gato, Icone } from '../componentes/icone';
import { Janela } from '../componentes/janela';
import { Link } from '../componentes/link';
import { CartaoDemo, CartaoTopico, LinhaLeitura, Progresso } from '../componentes/pecas';
import { PostIts } from '../componentes/postits';

// Quantas trilhas aparecem antes do botão "mostrar todas".
const TRILHAS_VISIVEIS = 6;
const LETRAS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * Tópicos de Estudo — o painel de entrada: onde continuar, números do acervo,
 * as trilhas com o progresso de leitura, o trecho do dia e as animações; na
 * lateral, o perfil, o jogo, os post-its, um desafio relâmpago, a atividade
 * da semana e os últimos textos abertos.
 */
@Component({
  selector: 'main[pagina-inicio]',
  imports: [Icone, Gato, Link, Janela, Progresso, CartaoTopico, CartaoDemo, LinhaLeitura, PostIts],
  templateUrl: './inicio.html',
  host: { id: 'conteudo', class: 'envolucro conteudo colunas' },
})
export class PaginaInicio {
  protected readonly dados = inject(DadosService);
  protected readonly estudo = inject(EstudoService);

  private readonly indice = this.dados.dados;
  protected readonly perfil = this.indice.perfil;
  protected readonly letras = LETRAS;
  protected readonly duracao = duracao;

  protected readonly totalDeTextos = this.indice.topicos.reduce((soma, topico) => soma + topico.materiais.length, 0);
  private readonly totalDeMinutos = this.indice.topicos.reduce((soma, topico) => soma + topico.minutos, 0);
  protected readonly selos = {
    textos: plural(this.totalDeTextos, 'texto') + ' · ' + Math.round(this.totalDeMinutos / 60) + 'h de leitura',
    atualizado: 'Atualizado em ' + dataBr(this.indice.geradoEm),
  };

  constructor() {
    inject(Title).setTitle('Caderno Tech · Tópicos de Estudo');
  }

  // --- destaque: onde continuar --------------------------------------------------

  /** A trilha em que faz mais sentido continuar agora. */
  private readonly trilhaEmAndamento = computed<Topico>(() => {
    const recente = this.estudo
      .recentes()
      .map((apelido) => this.dados.topico(this.dados.leitura(apelido)?.topico))
      .find((topico): topico is Topico => Boolean(topico && this.estudo.proxima(topico)));
    if (recente) return recente;

    const comecadas = this.indice.topicos
      .filter((topico) => this.estudo.progresso(topico).feitas > 0 && this.estudo.proxima(topico))
      .sort((a, b) => this.estudo.progresso(b).pct - this.estudo.progresso(a).pct);

    return comecadas[0] || this.indice.topicos[0];
  });

  protected readonly destaque = computed(() => {
    const topico = this.trilhaEmAndamento();
    const andamento = this.estudo.progresso(topico);
    const proxima = this.estudo.proxima(topico);
    const restante = topico.materiais
      .filter((material) => !this.estudo.lida(material.apelido))
      .reduce((soma, material) => soma + material.minutos, 0);

    return {
      topico,
      andamento,
      proxima,
      comecou: this.estudo.totalLidas() > 0 || this.estudo.recentes().length > 0,
      restante: duracao(restante),
      link: proxima ? '/leitura/' + proxima.apelido : '/trilha/' + topico.id,
    };
  });

  // --- perfil e métricas ------------------------------------------------------------

  protected readonly lidas = computed(() => this.estudo.totalLidas());

  protected readonly iniciais = this.perfil.nome
    .split(' ')
    .map((parte) => parte[0])
    .join('')
    .slice(0, 2);

  protected readonly metricas = computed(() => {
    const projetos = this.indice.topicos.reduce((soma, topico) => soma + topico.projetos.length, 0);
    const lidas = this.lidas();
    return [
      {
        rotulo: 'Acervo',
        numero: this.totalDeTextos,
        texto: lidas > 0 ? lidas + ' de ' + this.totalDeTextos + ' já lidos' : 'Resumos, aulas e notebooks para ler',
        icone: 'livro',
        cor: '',
        caixa: '',
        link: '/#trilhas',
      },
      {
        rotulo: 'Trilhas',
        numero: this.indice.topicos.filter((topico) => topico.area !== 'idiomas').length,
        texto: 'Do HTML ao COBOL, passando por ciência de dados',
        icone: 'trilha',
        cor: 'lilas',
        caixa: 'neutro',
        link: '/#trilhas',
      },
      {
        rotulo: 'Código',
        numero: this.indice.trechos.length,
        texto: 'Trechos recortados dos arquivos reais',
        icone: 'chaves',
        cor: 'suave',
        caixa: 'roxo',
        link: '/snippets',
      },
      {
        rotulo: 'Na prática',
        numero: projetos + this.indice.demos.length,
        texto: projetos + ' projetos e ' + this.indice.demos.length + ' demos que rodam aqui',
        icone: 'play',
        cor: 'rosa',
        caixa: 'neutro',
        link: '/playground',
      },
    ];
  });

  // --- trilhas e filtro por área ---------------------------------------------------------

  protected readonly areaAtiva = signal('todas');
  protected readonly todasAbertas = signal(false);
  // Os idiomas têm página própria (Bônus: Idiomas), então ficam fora desta lista.
  private readonly trilhas = this.indice.topicos.filter((topico) => topico.area !== 'idiomas');
  protected readonly totalTrilhas = this.trilhas.length;

  protected readonly areas = [{ id: 'todas', titulo: 'Todas' }, ...this.indice.areas]
    .filter((area) => area.id !== 'idiomas')
    .map((area) => ({
      ...area,
      total:
        area.id === 'todas' ? this.trilhas.length : this.trilhas.filter((topico) => topico.area === area.id).length,
    }));

  private readonly daArea = computed(() =>
    this.trilhas.filter((topico) => this.areaAtiva() === 'todas' || topico.area === this.areaAtiva()),
  );

  /** Com uma área escolhida a lista já é curta: o corte só vale em "Todas". */
  protected readonly trilhasVisiveis = computed(() => {
    const limite = this.areaAtiva() === 'todas' && !this.todasAbertas() ? TRILHAS_VISIVEIS : Infinity;
    return this.daArea().slice(0, limite);
  });

  protected readonly contagemTrilhas = computed(
    () => 'Mostrando ' + this.trilhasVisiveis().length + ' de ' + this.totalTrilhas + ' trilhas',
  );

  protected readonly mostraBotaoTodas = computed(
    () => this.areaAtiva() === 'todas' && this.totalTrilhas > TRILHAS_VISIVEIS,
  );

  protected alternarTodas(): void {
    this.todasAbertas.update((valor) => !valor);
    if (!this.todasAbertas()) rolarPara('trilhas');
  }

  // --- trecho do dia e animações ------------------------------------------------------------

  protected readonly trechoDoDia = (() => {
    const destaques = this.indice.trechos.filter((trecho) => trecho.destaque);
    return destaques.length ? destaques[diaDoAno() % destaques.length] : null;
  })();

  /** Três animações por dia, dando a volta na lista. */
  protected readonly animacoes = (() => {
    const todas = this.indice.demos.filter((demo) => demo.categoria === 'animacao');
    return todas.map((_, i) => todas[(diaDoAno() * 3 + i) % todas.length]).slice(0, 3);
  })();

  // --- jogo -------------------------------------------------------------------------------

  protected readonly jogo = this.dados.jogo;
  protected readonly resolvidos = computed(() => this.estudo.resolvidosNoJogo(this.jogo?.progresso?.chave));

  // --- desafio relâmpago -----------------------------------------------------------------------

  private fila: number[] = [];
  protected readonly pergunta = signal<Pergunta | null>(this.proximaPergunta());
  protected readonly escolhida = signal<number | null>(null);

  /** Sorteia sem repetir até a lista de perguntas acabar. */
  private proximaPergunta(): Pergunta | null {
    const quiz = this.dados.dados.quiz;
    if (quiz.length === 0) return null;
    if (this.fila.length === 0) this.fila = quiz.map((_, indice) => indice).sort(() => Math.random() - 0.5);
    return quiz[this.fila.pop()!];
  }

  protected trilhaDaPergunta(pergunta: Pergunta): string {
    return this.dados.topico(pergunta.topico)?.titulo || '';
  }

  protected responder(indice: number): void {
    if (this.escolhida() === null) this.escolhida.set(indice);
  }

  protected outraPergunta(): void {
    this.escolhida.set(null);
    this.pergunta.set(this.proximaPergunta());
  }

  // --- atividade da semana e recentes -------------------------------------------------------------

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

  protected readonly recentes = computed(() =>
    this.estudo
      .recentes()
      .slice(0, 4)
      .map((apelido) => this.dados.leitura(apelido)!)
      .filter(Boolean),
  );
}
