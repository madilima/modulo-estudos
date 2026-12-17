export interface Secao {
  id: string;
  titulo: string;
  link: string;
  icone: string;
}

/** As seções do menu lateral (e os atalhos da busca vazia). */
export function SECOES(): Secao[] {
  return [
    { id: 'topicos', titulo: 'Tópicos de Estudo', link: '/', icone: 'painel' },
    { id: 'meu-estudo', titulo: 'Meu estudo', link: '/meu-estudo', icone: 'grafico' },
    { id: 'linguagens', titulo: 'Linguagens', link: '/linguagens', icone: 'codigo' },
    { id: 'snippets', titulo: 'Snippets & Exemplos', link: '/snippets', icone: 'chaves' },
    { id: 'playground', titulo: 'Playground Interativo', link: '/playground', icone: 'brilho' },
    { id: 'laboratorio', titulo: 'Laboratório JS', link: '/laboratorio', icone: 'terminal' },
    { id: 'idiomas', titulo: 'Bônus: Idiomas', link: '/idiomas', icone: 'globo' },
  ];
}

/** Qual seção do menu fica acesa em cada endereço. */
export function secaoDoEndereco(url: string): string {
  const caminho = url.split(/[?#]/)[0];
  if (caminho.startsWith('/jogar')) return 'playground';
  if (caminho.startsWith('/linguagens')) return 'linguagens';
  if (caminho.startsWith('/snippets')) return 'snippets';
  if (caminho.startsWith('/playground')) return 'playground';
  if (caminho.startsWith('/laboratorio')) return 'laboratorio';
  if (caminho.startsWith('/idiomas')) return 'idiomas';
  if (caminho.startsWith('/meu-estudo')) return 'meu-estudo';
  return 'topicos';
}
