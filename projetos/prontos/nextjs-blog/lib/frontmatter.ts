// Lê o cabeçalho ("frontmatter") de um arquivo Markdown:
//
//   ---
//   titulo: Meu post
//   tags: react, nextjs
//   ---
//   conteúdo...
//
// Funções puras: fáceis de testar (veja lib/posts.test.ts).

export type Frontmatter = Record<string, string>;

export function separarFrontmatter(texto: string): { dados: Frontmatter; conteudo: string } {
  const normalizado = texto.replace(/\r\n/g, "\n");
  const resultado = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(normalizado);
  if (!resultado) return { dados: {}, conteudo: normalizado };

  const dados: Frontmatter = {};
  for (const linha of resultado[1].split("\n")) {
    const posicao = linha.indexOf(":");
    if (posicao === -1) continue;
    const chave = linha.slice(0, posicao).trim();
    const valor = linha.slice(posicao + 1).trim();
    if (chave) dados[chave] = valor;
  }
  return { dados, conteudo: resultado[2].trim() };
}

/** "react, Next.js , boas-praticas" → ["react", "nextjs", "boas-praticas"] */
export function lerTags(valor: string | undefined): string[] {
  if (!valor) return [];
  return valor
    .split(",")
    .map((tag) =>
      tag
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // tira acentos
        .replace(/[^a-z0-9-]/g, ""),
    )
    .filter(Boolean);
}

/** Tempo de leitura estimado (200 palavras por minuto), no mínimo 1 */
export function minutosDeLeitura(texto: string): number {
  const palavras = texto.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palavras / 200));
}
