import { Component, computed, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { DadosService } from '../nucleo/dados.service';
import { normalizar, plural } from '../nucleo/util';
import { Icone } from '../componentes/icone';
import { Janela } from '../componentes/janela';
import { Link } from '../componentes/link';
import { Sigla } from '../componentes/pecas';

// Quantas linhas da amostra cabem no cartão sem ele ficar comprido demais.
const LINHAS_DA_AMOSTRA = 9;

/**
 * Linguagens — um cartão por linguagem, com uma amostra de código real, os
 * assuntos praticados e as trilhas em que ela aparece. O campo e os chips
 * filtram os cartões sem recarregar a página.
 */
@Component({
  selector: 'main[pagina-linguagens]',
  imports: [Icone, Link, Janela, Sigla],
  templateUrl: './linguagens.html',
  host: { id: 'conteudo' },
})
export class PaginaLinguagens {
  protected readonly dados = inject(DadosService);

  protected readonly linhasDaAmostra = LINHAS_DA_AMOSTRA;
  protected readonly categoria = signal('todas');
  protected readonly consulta = signal('');

  private readonly linguagens = this.dados.dados.linguagens;

  protected readonly placar = {
    numero: plural(this.linguagens.length, 'linguagem', 'linguagens'),
    trechos: this.dados.dados.trechos.length + ' trechos de código',
  };

  protected readonly categorias = [{ id: 'todas', titulo: 'Todas' }, ...this.dados.dados.categoriasDeLinguagem].map(
    (opcao) => ({
      ...opcao,
      total:
        opcao.id === 'todas'
          ? this.linguagens.length
          : this.linguagens.filter((linguagem) => linguagem.categoria === opcao.id).length,
    }),
  );

  /** O cartão de cada linguagem, já com a amostra e as trilhas resolvidas. */
  private readonly cartoes = this.linguagens.map((linguagem) => {
    const trilhas = linguagem.topicos.map((id) => this.dados.topico(id)!);
    const amostra = this.dados.trecho(linguagem.amostra)!;
    return {
      linguagem,
      amostra,
      trilhas,
      tituloDaAmostra: amostra.titulo.length > 34 ? amostra.titulo.slice(0, 33) + '…' : amostra.titulo,
      total: plural(linguagem.total, 'trecho'),
      // O texto em que o filtro procura, montado uma vez por linguagem.
      palheiro: normalizar(
        [linguagem.nome, linguagem.etiqueta, linguagem.contexto]
          .concat(linguagem.destaques)
          .concat(trilhas.map((topico) => topico.titulo))
          .concat(trilhas.map((topico) => topico.destaques.join(' ')))
          .join(' '),
      ),
    };
  });

  protected readonly visiveis = computed(() => {
    const termos = normalizar(this.consulta()).split(/\s+/).filter(Boolean);
    return this.cartoes.filter(
      (cartao) =>
        (this.categoria() === 'todas' || cartao.linguagem.categoria === this.categoria()) &&
        termos.every((termo) => cartao.palheiro.includes(termo)),
    );
  });

  protected readonly contagem = computed(() => this.visiveis().length + ' de ' + this.linguagens.length);

  constructor() {
    inject(Title).setTitle('Caderno Tech · Linguagens');
  }

  protected limparComEsc(evento: Event, campo: HTMLInputElement): void {
    if (!campo.value) return;
    evento.stopPropagation();
    campo.value = '';
    this.consulta.set('');
  }
}
