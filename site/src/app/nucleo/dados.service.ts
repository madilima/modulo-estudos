import { Injectable } from '@angular/core';
import { Codigos, Conteudo, Demo, ExemploLab, Indice, Leitura, Linguagem, Topico, Trecho } from './tipos';

/**
 * O acervo do Caderno Tech: o índice e o código dos trechos, carregados uma vez
 * antes do primeiro desenho (ver app.config.ts), e os textos de estudo, que só
 * são buscados quando alguém abre a leitura.
 *
 * Os arquivos vêm de site/public/dados/, gerados por `npm run dados`.
 */
@Injectable({ providedIn: 'root' })
export class DadosService {
  private indice!: Indice;
  private codigosPorId: Record<string, string> = {};
  private exemplosDoLab: ExemploLab[] = [];

  private topicosPorId = new Map<string, Topico>();
  private trechosPorId = new Map<string, Trecho>();
  private linguagensPorId = new Map<string, Linguagem>();
  private demosPorId = new Map<string, Demo>();
  private leiturasPorApelido = new Map<string, Leitura>();

  private conteudos = new Map<string, Promise<Conteudo>>();

  /** Chamado pelo inicializador do app: o resto do site parte daqui. */
  async carregar(): Promise<void> {
    const [indice, codigos] = await Promise.all([
      buscarJson<Indice>('dados/indice.json'),
      buscarJson<Codigos>('dados/codigos.json'),
    ]);

    this.indice = indice;
    this.codigosPorId = codigos.codigos;
    this.exemplosDoLab = codigos.laboratorio;

    indice.topicos.forEach((topico) => {
      this.topicosPorId.set(topico.id, topico);
      topico.materiais.forEach((material) =>
        this.leiturasPorApelido.set(material.apelido, { ...material, topico: topico.id }),
      );
    });
    indice.trechos.forEach((trecho) => this.trechosPorId.set(trecho.id, trecho));
    indice.linguagens.forEach((linguagem) => this.linguagensPorId.set(linguagem.id, linguagem));
    indice.demos.forEach((demo) => this.demosPorId.set(demo.id, demo));
  }

  get dados(): Indice {
    return this.indice;
  }

  get laboratorio(): ExemploLab[] {
    return this.exemplosDoLab;
  }

  /** O jogo em destaque no menu e na página inicial (o Flexbox Miau). */
  get jogo(): Demo | undefined {
    return this.indice.demos.find((demo) => demo.destaque);
  }

  topico(id: string | null | undefined): Topico | null {
    return (id && this.topicosPorId.get(id)) || null;
  }

  trecho(id: string | null | undefined): Trecho | null {
    return (id && this.trechosPorId.get(id)) || null;
  }

  linguagem(id: string | null | undefined): Linguagem | null {
    return (id && this.linguagensPorId.get(id)) || null;
  }

  demo(id: string | null | undefined): Demo | null {
    return (id && this.demosPorId.get(id)) || null;
  }

  leitura(apelido: string | null | undefined): Leitura | null {
    return (apelido && this.leiturasPorApelido.get(apelido)) || null;
  }

  leituras(): Leitura[] {
    return Array.from(this.leiturasPorApelido.values());
  }

  existeLeitura(apelido: string): boolean {
    return this.leiturasPorApelido.has(apelido);
  }

  codigoDe(id: string): string {
    return this.codigosPorId[id] ?? this.indice.vitrine[id] ?? '';
  }

  /** O texto inteiro de uma leitura (markdown + imagens + links). */
  conteudo(apelido: string): Promise<Conteudo> {
    let promessa = this.conteudos.get(apelido);
    if (!promessa) {
      promessa = buscarJson<Conteudo>('dados/conteudo/' + encodeURIComponent(apelido) + '.json');
      promessa.catch(() => this.conteudos.delete(apelido));
      this.conteudos.set(apelido, promessa);
    }
    return promessa;
  }

  /** Endereço de um arquivo do repositório no GitHub. */
  github(caminho: string): string {
    return this.indice.perfil.repositorio + '/blob/' + this.indice.perfil.ramo + '/' + encodeURI(caminho);
  }
}

async function buscarJson<T>(endereco: string): Promise<T> {
  const resposta = await fetch(endereco);
  if (!resposta.ok) throw new Error('Não foi possível carregar ' + endereco + ' (' + resposta.status + ')');
  return (await resposta.json()) as T;
}
