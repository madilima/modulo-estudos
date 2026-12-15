import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { DadosService } from '../nucleo/dados.service';
import { EstudoService } from '../nucleo/estudo.service';
import { Material } from '../nucleo/tipos';
import { duracao, plural, rolarPara } from '../nucleo/util';
import { Icone } from '../componentes/icone';
import { Janela } from '../componentes/janela';
import { Link } from '../componentes/link';
import { CartaoTopico, LinhaLeitura, Progresso, Sigla } from '../componentes/pecas';

// Quantos trechos aparecem aqui antes do link para o catálogo completo.
const TRECHOS_NA_PAGINA = 3;

/**
 * Uma trilha (/trilha/javascript), na ordem de estudo: material de leitura
 * agrupado, projetos e uma amostra dos trechos de código, com o progresso de
 * quem está lendo.
 */
@Component({
  selector: 'main[pagina-trilha]',
  imports: [Icone, Link, Janela, Progresso, Sigla, LinhaLeitura, CartaoTopico],
  templateUrl: './trilha.html',
  host: { id: 'conteudo' },
})
export class PaginaTrilha {
  protected readonly dados = inject(DadosService);
  protected readonly estudo = inject(EstudoService);
  private readonly titulo = inject(Title);

  /** Vem da rota: /trilha/:trilha */
  readonly trilha = input.required<string>();

  protected readonly duracao = duracao;
  protected readonly plural = plural;
  protected readonly rolarPara = rolarPara;

  protected readonly topico = computed(() => this.dados.topico(this.trilha()));
  protected readonly area = computed(() => this.dados.dados.areas.find((item) => item.id === this.topico()?.area));
  protected readonly andamento = computed(() => {
    const topico = this.topico();
    return topico ? this.estudo.progresso(topico) : { feitas: 0, total: 0, pct: 0 };
  });
  protected readonly proxima = computed(() => {
    const topico = this.topico();
    return topico ? this.estudo.proxima(topico) : null;
  });

  protected readonly trechos = computed(() => this.dados.dados.trechos.filter((trecho) => trecho.topico === this.trilha()));

  /** Os recortes escolhidos à mão vêm antes dos arquivos inteiros. */
  protected readonly vitrine = computed(() =>
    this.trechos()
      .slice()
      .sort((a, b) => (a.tipo === 'trecho' ? 0 : 1) - (b.tipo === 'trecho' ? 0 : 1))
      .slice(0, TRECHOS_NA_PAGINA),
  );

  /** A trilha de projetos também lista o que foi publicado fora deste repositório. */
  protected readonly mostraPublicados = computed(() => this.trilha() === 'projetos' && this.dados.dados.publicados.length > 0);

  /** Os materiais já vêm ordenados por grupo; aqui só separamos os blocos. */
  protected readonly grupos = computed(() => {
    const grupos: { nome: string; itens: Material[] }[] = [];
    (this.topico()?.materiais || []).forEach((material) => {
      const ultimo = grupos[grupos.length - 1];
      if (ultimo && ultimo.nome === material.grupo) ultimo.itens.push(material);
      else grupos.push({ nome: material.grupo, itens: [material] });
    });

    return grupos.map((grupo) => {
      const lidos = grupo.itens.filter((material) => this.estudo.lida(material.apelido)).length;
      return {
        ...grupo,
        lidos,
        completo: lidos === grupo.itens.length,
        minutos: duracao(grupo.itens.reduce((soma, material) => soma + material.minutos, 0)),
      };
    });
  });

  protected readonly abas = computed(() => {
    const topico = this.topico();
    if (!topico) return [];
    const abas: { id: string; icone: string; titulo: string; total: number }[] = [];
    if (topico.materiais.length) abas.push({ id: 'material', icone: 'livro', titulo: 'Material de estudo', total: topico.materiais.length });
    if (topico.projetos.length) abas.push({ id: 'projetos', icone: 'pasta', titulo: 'Projetos', total: topico.projetos.length });
    if (this.mostraPublicados()) abas.push({ id: 'publicados', icone: 'externo', titulo: 'No ar', total: this.dados.dados.publicados.length });
    if (this.trechos().length) abas.push({ id: 'trechos', icone: 'chaves', titulo: 'Trechos de código', total: this.trechos().length });
    return abas;
  });

  constructor() {
    effect(() => {
      const topico = this.topico();
      this.titulo.setTitle(topico ? 'Caderno Tech · ' + topico.titulo : 'Caderno Tech · Trilha não encontrada');
    });
  }
}
