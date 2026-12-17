import { Demo } from '../nucleo/tipos';

export interface Secao {
  id: string;
  titulo: string;
  link: string;
  icone: string;
}

/** As seções do menu lateral (e os atalhos da busca vazia). */
export function SECOES(jogo: Demo | undefined): Secao[] {
  const secoes: Secao[] = [
    { id: 'topicos', titulo: 'Tópicos de Estudo', link: '/', icone: 'painel' },
    { id: 'linguagens', titulo: 'Linguagens', link: '/linguagens', icone: 'codigo' },
    { id: 'snippets', titulo: 'Snippets & Exemplos', link: '/snippets', icone: 'chaves' },
    { id: 'playground', titulo: 'Playground Interativo', link: '/playground', icone: 'brilho' },
    { id: 'laboratorio', titulo: 'Laboratório JS', link: '/laboratorio', icone: 'terminal' },
    { id: 'idiomas', titulo: 'Bônus: Idiomas', link: '/idiomas', icone: 'globo' },
  ];

  if (jogo) secoes.push({ id: 'jogo', titulo: 'Mini-jogo', link: '/jogar/' + jogo.id, icone: 'jogo' });
  secoes.push({ id: 'postits', titulo: 'Post-its', link: '/#postits', icone: 'nota' });

  return secoes;
}

/** Qual seção do menu fica acesa em cada endereço. */
export function secaoDoEndereco(url: string, jogo: Demo | undefined): string {
  const caminho = url.split(/[?#]/)[0];
  if (jogo && caminho === '/jogar/' + jogo.id) return 'jogo';
  if (caminho.startsWith('/jogar')) return 'playground';
  if (caminho.startsWith('/linguagens')) return 'linguagens';
  if (caminho.startsWith('/snippets')) return 'snippets';
  if (caminho.startsWith('/playground')) return 'playground';
  if (caminho.startsWith('/laboratorio')) return 'laboratorio';
  if (caminho.startsWith('/idiomas')) return 'idiomas';
  return 'topicos';
}
