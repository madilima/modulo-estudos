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

// Quantas trilhas cada área mostra antes do botão "ver todas".
const TRILHAS_POR_AREA = 3;
const LETRAS = ['A', 'B', 'C', 'D', 'E', 'F'];

/**
 * Tópicos de Estudo — o painel de entrada: onde continuar, números do acervo,
 * as trilhas com o progresso de leitura, o trecho do dia e as animações; na
 * lateral, o perfil, o jogo, um desafio relâmpago e os últimos textos
 * abertos. A atividade da semana e os post-its moram em Meu estudo.
 */
@Component({
  selector: 'main[pagina-inicio]',
  imports: [Icone, Gato, Link, Janela, Progresso, CartaoTopico, CartaoDemo, LinhaLeitura],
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

  // --- trilhas agrupadas por área ---------------------------------------------------------

  protected readonly areaAtiva = signal('todas');
  protected readonly gruposAbertos = signal<ReadonlySet<string>>(new Set());
  // Os idiomas têm página própria (Bônus: Idiomas), então ficam fora desta lista.
  private readonly trilhas = this.indice.topicos.filter((topico) => topico.area !== 'idiomas');
  protected readonly totalTrilhas = this.trilhas.length;

  /** Cada área com as suas trilhas, na ordem do índice; áreas vazias somem. */
  private readonly grupos = this.indice.areas
    .filter((area) => area.id !== 'idiomas')
    .map((area) => ({ ...area, trilhas: this.trilhas.filter((topico) => topico.area === area.id) }))
    .filter((grupo) => grupo.trilhas.length > 0);

  protected readonly areas = [
    { id: 'todas', titulo: 'Todas', total: this.totalTrilhas },
    ...this.grupos.map((grupo) => ({ id: grupo.id, titulo: grupo.titulo, total: grupo.trilhas.length })),
  ];

  /** Em "Todas", cada área mostra só as primeiras trilhas até ser aberta. */
  protected readonly gruposVisiveis = computed(() => {
    const ativa = this.areaAtiva();
    const abertos = this.gruposAbertos();
    return this.grupos
      .filter((grupo) => ativa === 'todas' || grupo.id === ativa)
      .map((grupo) => {
        const aberto = ativa !== 'todas' || abertos.has(grupo.id);
        return {
          ...grupo,
          aberto,
          visiveis: aberto ? grupo.trilhas : grupo.trilhas.slice(0, TRILHAS_POR_AREA),
          sobra: grupo.trilhas.length > TRILHAS_POR_AREA,
        };
      });
  });

  protected readonly contagemTrilhas = computed(() => {
    const grupos = this.gruposVisiveis();
    const trilhas = grupos.reduce((soma, grupo) => soma + grupo.trilhas.length, 0);
    return this.areaAtiva() === 'todas'
      ? this.totalTrilhas + ' trilhas em ' + grupos.length + ' áreas'
      : plural(trilhas, 'trilha') + ' de ' + this.totalTrilhas;
  });

  protected alternarGrupo(id: string): void {
    const abertos = new Set(this.gruposAbertos());
    const fechar = abertos.has(id);
    if (fechar) abertos.delete(id);
    else abertos.add(id);
    this.gruposAbertos.set(abertos);
    if (fechar) rolarPara('area-' + id);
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

  // --- recentes -------------------------------------------------------------

  protected readonly recentes = computed(() =>
    this.estudo
      .recentes()
      .slice(0, 4)
      .map((apelido) => this.dados.leitura(apelido)!)
      .filter(Boolean),
  );
}
