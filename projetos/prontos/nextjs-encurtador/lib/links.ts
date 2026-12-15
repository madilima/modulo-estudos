// Camada de acesso a dados (DAL): o ÚNICO lugar que conversa com o banco.
// Páginas, Server Actions e Route Handlers chamam estas funções.
//
// ⚠️ Com Cache Components, leituras SÍNCRONAS (como as do node:sqlite) são
// tratadas como "previsíveis" e podem ser executadas só uma vez, no build.
// Quem precisa de dados atualizados a cada acesso chama connection() (ou
// cookies()) antes de usar estas funções. Veja app/painel/page.tsx.
import "server-only";
import { db } from "./db";
import { gerarCodigo } from "./validacao";

export type Link = {
  id: number;
  codigo: string;
  url: string;
  criadoEm: string;
  cliques: number;
  ultimoClique: string | null;
};

type Linha = {
  id: number;
  codigo: string;
  url: string;
  criado_em: string;
  cliques: number;
  ultimo_clique: string | null;
};

const paraLink = (linha: Linha): Link => ({
  id: linha.id,
  codigo: linha.codigo,
  url: linha.url,
  criadoEm: linha.criado_em,
  cliques: linha.cliques,
  ultimoClique: linha.ultimo_clique,
});

export class CodigoEmUsoError extends Error {}

export function buscarLink(codigo: string): Link | undefined {
  // "?" = parâmetro: o valor nunca é colado no SQL (evita SQL injection)
  const linha = db.prepare("SELECT * FROM links WHERE codigo = ?").get(codigo) as Linha | undefined;
  return linha && paraLink(linha);
}

export function criarLink(url: string, codigoDesejado?: string): Link {
  if (codigoDesejado && buscarLink(codigoDesejado)) {
    throw new CodigoEmUsoError(`O apelido "${codigoDesejado}" já está em uso`);
  }

  let codigo = codigoDesejado;
  while (!codigo || buscarLink(codigo)) codigo = gerarCodigo();

  const linha = db
    .prepare("INSERT INTO links (codigo, url) VALUES (?, ?) RETURNING *")
    .get(codigo, url) as Linha;
  return paraLink(linha);
}

/** Soma um clique e devolve o destino (ou undefined se o código não existe) */
export function registrarClique(codigo: string): string | undefined {
  const linha = db
    .prepare(
      `UPDATE links
          SET cliques = cliques + 1,
              ultimo_clique = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
        WHERE codigo = ?
    RETURNING url`,
    )
    .get(codigo) as { url: string } | undefined;
  return linha?.url;
}

export function listarLinks(): Link[] {
  const linhas = db.prepare("SELECT * FROM links ORDER BY id DESC").all() as Linha[];
  return linhas.map(paraLink);
}

export function removerLink(id: number): boolean {
  const resultado = db.prepare("DELETE FROM links WHERE id = ?").run(id);
  return resultado.changes > 0;
}

export function estatisticas(): { links: number; cliques: number } {
  const linha = db
    .prepare("SELECT COUNT(*) AS links, COALESCE(SUM(cliques), 0) AS cliques FROM links")
    .get() as { links: number; cliques: number };
  return { links: Number(linha.links), cliques: Number(linha.cliques) };
}
